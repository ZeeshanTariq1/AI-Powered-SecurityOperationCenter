from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import joblib
import numpy as np
import pandas as pd
import uuid
from database import alerts_collection, logs_collection
from alert_engine import classify_severity, get_attack_label

app = FastAPI(title="SOC API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

artifact = joblib.load("../ml/model.joblib")
model = artifact["model"]
label_encoder = artifact["label_encoder"]
feature_names = artifact["feature_names"]

print(f"Model loaded. Features: {len(feature_names)}")
print(f"Classes: {label_encoder.classes_}")

@app.get("/")
async def root():
    return {"status": "SOC API running", "version": "1.0.0"}

@app.post("/predict")
async def predict(flow: dict):
    try:
        df = pd.DataFrame([flow])
        df = df.reindex(columns=feature_names, fill_value=0)
        df.replace([np.inf, -np.inf], 0, inplace=True)
        df.fillna(0, inplace=True)

        prediction = model.predict(df)[0]
        proba = model.predict_proba(df)[0]
        confidence = float(np.max(proba))
        label = label_encoder.inverse_transform([prediction])[0]
        attack_type = get_attack_label(label)
        is_threat = label != "Normal Traffic"

        result = {
            "alert_id": str(uuid.uuid4()),
            "attack_type": attack_type,
            "label": label,
            "is_threat": is_threat,
            "confidence": round(confidence * 100, 2),
            "severity": classify_severity(attack_type, confidence) if is_threat else "NONE",
            "timestamp": datetime.utcnow().isoformat()
        }

        if is_threat:
            try:
                alert_doc = {**result, "flow_data": flow}
                await alerts_collection.insert_one(alert_doc)
                print(f"ALERT SAVED: {attack_type} | {result['severity']} | {result['confidence']}%")
            except Exception as db_err:
                print(f"DB INSERT ERROR: {db_err}")  # this was failing silently before!

        try:
            await logs_collection.insert_one({
                "flow_data": flow,
                "prediction": label,
                "timestamp": datetime.utcnow()
            })
        except Exception as log_err:
            print(f"LOG INSERT ERROR: {log_err}")

        return result

    except Exception as e:
        print(f"PREDICT ERROR: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/alerts")
async def get_alerts(limit: int = 50, severity: str = None):
    query = {}
    if severity:
        query["severity"] = severity.upper()
    cursor = alerts_collection.find(query, {"_id": 0}).sort("timestamp", -1).limit(limit)
    alerts = await cursor.to_list(length=limit)
    return {"alerts": alerts, "count": len(alerts)}

@app.get("/alerts/stats")
async def alert_stats():
    total = await alerts_collection.count_documents({})
    high = await alerts_collection.count_documents({"severity": "HIGH"})
    medium = await alerts_collection.count_documents({"severity": "MEDIUM"})
    low = await alerts_collection.count_documents({"severity": "LOW"})

    pipeline = [{"$group": {"_id": "$attack_type", "count": {"$sum": 1}}}]
    attack_dist = await alerts_collection.aggregate(pipeline).to_list(length=20)

    return {
        "total_threats": total,
        "high": high,
        "medium": medium,
        "low": low,
        "attack_distribution": attack_dist
    }

@app.get("/logs")
async def get_logs(limit: int = 100):
    cursor = logs_collection.find({}, {"_id": 0}).sort("timestamp", -1).limit(limit)
    logs = await cursor.to_list(length=limit)
    return {"logs": logs, "count": len(logs)}

@app.delete("/alerts/clear")
async def clear_alerts():
    result = await alerts_collection.delete_many({})
    await logs_collection.delete_many({})
    return {"deleted": result.deleted_count}