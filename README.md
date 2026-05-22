# 🛡️ NEURAL-SOC — AI Security Operations Center

An AI-powered real-time Network Intrusion Detection System (NIDS) built as a Security Operations Center (SOC) dashboard. Uses XGBoost machine learning to classify network traffic into 7 attack categories with 99.91% accuracy.

---

## 📸 Features

- **Real-time threat detection** — Live dashboard updates every 5 seconds
- **XGBoost ML model** — Trained on CICIDS2017 dataset with 99.91% accuracy
- **7 attack type detection** — DDoS, DoS, Port Scanning, Brute Force, Web Attacks, Bots, Normal Traffic
- **Live Traffic Monitor** — Real-time chart showing packets, threats, and benign traffic
- **Attack Distribution** — Pie chart showing breakdown of detected attack types
- **Suspicious IP Tracker** — Flags and scores suspicious source IPs
- **AI Classify Tab** — Manually submit any network flow for instant classification
- **Logs & History** — Full log of all flows processed
- **MongoDB storage** — All alerts and logs persisted to database

---

## 🗂️ Project Structure

```
soc-project/
├── frontend/                  # React + Vite dashboard
│   ├── src/
│   │   ├── components/
│   │   │   ├── AlertFeed.jsx
│   │   │   ├── AttackDistribution.jsx
│   │   │   ├── LogsTable.jsx
│   │   │   ├── MetricCards.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── PredictForm.jsx
│   │   │   ├── SuspiciousIPs.jsx
│   │   │   └── TrafficChart.jsx
│   │   ├── api.js
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
├── backend/                   # FastAPI REST API
│   ├── main.py
│   ├── alert_engine.py
│   ├── database.py
│   ├── models.py
│   ├── requirements.txt
│   └── .env
│
└── ml/                        # Machine Learning
    ├── train_model.py
    ├── simulate_traffic.py
    ├── input.csv              # ⚠️ Not included in repo (700MB) — see below
    └── model.joblib           # ⚠️ Not included in repo — must train locally
```

---

## ⚙️ Prerequisites

Make sure you have these installed before starting:

| Tool | Version | Download |
|------|---------|----------|
| Python | 3.13 | https://python.org |
| Node.js | 18+ | https://nodejs.org |
| MongoDB | 7+ | https://www.mongodb.com/try/download/community |
| Git | Any | https://git-scm.com |

---

## 🚀 Setup & Installation

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/soc-project.git
cd soc-project
```

---

### Step 2 — Download the Dataset

The dataset is too large for GitHub (700MB). Download it from Kaggle:

1. Go to: https://www.kaggle.com/datasets/dhoogla/cicids2017 (search "CICIDS2017 Cleaned Preprocessed" on Kaggle)
2. Download and extract the CSV file
3. Rename it to `input.csv`
4. Place it inside the `ml/` folder

```
soc-project/
└── ml/
    └── input.csv   ← place here
```

---

### Step 3 — Train the ML Model

```bash
cd ml
pip install pandas scikit-learn xgboost joblib
python train_model.py
```

This will generate `model.joblib` inside the `ml/` folder.
Training takes about **5-10 minutes** on the full dataset.

Expected output:
```
Accuracy: 0.9991748503920452
Model saved!
```

---

### Step 4 — Set Up the Backend

```bash
cd ../backend
```

Install Python dependencies:

```bash
pip install fastapi uvicorn motor python-dotenv pandas numpy scikit-learn xgboost joblib
```

Create the `.env` file inside `backend/`:

```bash
# backend/.env
MONGO_URL=mongodb://localhost:27017
DB_NAME=soc_db
```

> ⚠️ Make sure MongoDB is running on your machine before starting the backend.

**Start MongoDB** (if not already running):

```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Start the backend:**

```bash
uvicorn main:app --reload
```

Backend will run at: http://localhost:8000

Verify it works by opening: http://localhost:8000 in your browser.
You should see: `{"status":"SOC API running","version":"1.0.0"}`

---

### Step 5 — Set Up the Frontend

```bash
cd ../frontend
npm install
npm run dev
```

Frontend will run at: http://localhost:5173

Open it in your browser — you should see the NEURAL-SOC dashboard.

---

### Step 6 — Simulate Network Traffic

Open a **new terminal** and run:

```bash
cd ml
python simulate_traffic.py
```

This sends the dataset flows to the backend API one by one.
The dashboard will start showing real detections within seconds.

> ⏱️ The simulation processes ~2.5 million rows. You will see threat detections appearing in the terminal and dashboard in real time.

---

## 🖥️ Running the Full Project

You need **3 terminals open simultaneously**:

| Terminal | Location | Command |
|----------|----------|---------|
| 1 — Backend | `soc-project/backend/` | `uvicorn main:app --reload` |
| 2 — Frontend | `soc-project/frontend/` | `npm run dev` |
| 3 — Simulate | `soc-project/ml/` | `python simulate_traffic.py` |

Then open **http://localhost:5173** in your browser.

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/predict` | Classify a network flow |
| GET | `/alerts` | Get all alerts |
| GET | `/alerts/stats` | Get threat statistics |
| GET | `/logs` | Get all traffic logs |
| DELETE | `/alerts/clear` | Clear all alerts and logs |

---

## 🧠 ML Model Details

| Property | Value |
|----------|-------|
| Algorithm | XGBoost Classifier |
| Dataset | CICIDS2017 (Cleaned & Preprocessed) |
| Training samples | ~2 million flows |
| Accuracy | 99.91% |
| Features | 52 network flow features |
| Classes | 7 (Normal, DDoS, DoS, Port Scanning, Brute Force, Web Attacks, Bots) |

---

## 🐛 Troubleshooting

**Backend says "model.joblib not found"**
→ You need to run `python train_model.py` inside the `ml/` folder first

**Dashboard shows all zeros**
→ Make sure `simulate_traffic.py` is running in Terminal 3

**MongoDB connection error**
→ Make sure MongoDB service is running on your machine

**Frontend can't connect to backend**
→ Make sure backend is running on port 8000 and there are no firewall issues

**`pip install` fails on Python 3.13**
→ Use: `pip install PACKAGE_NAME --break-system-packages`

---

## 📁 .gitignore

Make sure your `.gitignore` includes:

```
# Frontend
frontend/node_modules/

# ML files (too large for GitHub)
ml/input.csv
ml/model.joblib
ml/__pycache__/

# Backend
backend/__pycache__/
backend/.env

# Python
*.pyc
__pycache__/
.env
```

---

## 👥 Team

Built for Information Security Lab — Semester 6

---

## 📄 License

This project is for educational purposes only.