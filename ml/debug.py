# save as debug2.py in ml folder
import pandas as pd
import joblib
import numpy as np

df = pd.read_csv('input.csv')
df.columns = df.columns.str.strip()
df.replace([np.inf, -np.inf], 0, inplace=True)
df.fillna(0, inplace=True)

artifact = joblib.load('model.joblib')
model = artifact['model']
label_encoder = artifact['label_encoder']
feature_names = artifact['feature_names']

print("=== LABEL ENCODER CLASSES ===")
print(label_encoder.classes_)

print("\n=== TESTING FIRST 10 ROWS ===")
for i in range(10):
    row = df.iloc[i]
    label_actual = row['Label']
    X = pd.DataFrame([row.drop('Label')])[feature_names]
    pred = model.predict(X)[0]
    pred_label = label_encoder.inverse_transform([pred])[0]
    print(f"Row {i}: Actual={label_actual}, Predicted={pred_label}")

print("\n=== LABEL DISTRIBUTION IN CSV ===")
print(df['Label'].value_counts())

print("\n=== CHECKING DDoS ROWS PREDICTION ===")
ddos_rows = df[df['Label'] == 'DDoS'].head(5)
for i, (idx, row) in enumerate(ddos_rows.iterrows()):
    X = pd.DataFrame([row.drop('Label')])[feature_names]
    pred = model.predict(X)[0]
    pred_label = label_encoder.inverse_transform([pred])[0]
    print(f"DDoS row {i}: Predicted={pred_label}")