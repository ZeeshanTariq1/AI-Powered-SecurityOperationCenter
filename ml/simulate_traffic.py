import pandas as pd
import requests
import time
import numpy as np

# Clear old alerts first
try:
    requests.delete("http://localhost:8000/alerts/clear")
    print("Cleared old alerts")
except:
    pass

df = pd.read_csv('input.csv')
df.columns = df.columns.str.strip()
df.replace([np.inf, -np.inf], 0, inplace=True)
df.fillna(0, inplace=True)

# SHUFFLE so DDoS rows appear immediately, not at the end
df = df.sample(frac=1, random_state=42).reset_index(drop=True)

feature_cols = [c for c in df.columns if c != 'Label']

print(f"Sending {len(df)} flows to SOC API...")
threat_count = 0

for i, row in df.iterrows():
    flow = row[feature_cols].to_dict()
    flow = {k.strip(): v for k, v in flow.items()}

    try:
        res = requests.post("http://localhost:8000/predict", json=flow, timeout=5)
        data = res.json()

        if data['is_threat']:
            threat_count += 1
            print(f"[{i}] [{data['severity']}] {data['attack_type']} — {data['confidence']}% | Total threats: {threat_count}")

    except Exception as e:
        print(f"[{i}] Error: {e}")

    time.sleep(0.001)

print(f"Done! Total threats detected: {threat_count}")