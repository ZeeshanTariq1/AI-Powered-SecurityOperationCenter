# save as get_samples2.py in ml folder
import pandas as pd
import numpy as np

df = pd.read_csv('input.csv')
df.columns = df.columns.str.strip()
df.rename(columns={'Attack Type': 'Label'}, inplace=True)
df.replace([np.inf, -np.inf], 0, inplace=True)
df.fillna(0, inplace=True)

feature_cols = [c for c in df.columns if c != 'Label']

for attack in ['Normal Traffic', 'DDoS', 'DoS', 'Port Scanning', 'Brute Force']:
    row = df[df['Label'] == attack].iloc[0]
    print(f"\n=== {attack} ===")
    print(row[feature_cols].to_dict())