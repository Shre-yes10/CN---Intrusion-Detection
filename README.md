# IoT Intrusion Detection System (IDMS)

An advanced Machine Learning & Deep Learning based Intrusion Detection System designed for IoT networks to mitigate Man-in-the-Middle (MitM) attacks.

## Overview

This project implements the methodology described in recent research for detecting anomalies in IoT network traffic. It leverages an ensemble of three powerful models:
1.  **Random Forest** (Ensemble Learning)
2.  **Support Vector Machine (SVM)** (Supervised Learning)
3.  **Long Short-Term Memory (LSTM)** (Deep Learning)

The system captures network features (Packet Size, TTL, Flow Duration, etc.) and processes them in real-time to classify traffic as either **Normal** or **Attack**.

## System Architecture

### Frontend
- **Framework**: React + TypeScript (Vite)
- **Styling**: Tailwind CSS + Shadcn UI
- **Visualization**: Recharts for metrics, Framer Motion for animations.

### Backend
- **Server**: Python (FastAPI)
- **ML Libraries**: Scikit-learn, TensorFlow/Keras, Pandas, NumPy.
- **API**: RESTful endpoints for real-time prediction.

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (3.9+)

### 1. Backend Setup
Navigate to the `backend` directory (or staying in root is fine if running directly):

```bash
# Install dependencies
pip install -r backend/requirements.txt

# Generate Dataset (Synthetic)
python backend/generate_data.py

# Train Models
python backend/train_models.py

# Start API Server
python -m uvicorn backend.main:app --reload
```

### 2. Frontend Setup
In a new terminal:

```bash
# Install dependencies
npm install

# Start Development Server
npm run dev
```

## Features for Mitigation
The system analyzes the following features to detect MitM characteristics:
- **TTL (Time To Live)**: Detection of hop count anomalies common in spoofing.
- **Packet Rate**: Identification of flooding or DoS attempts.
- **Flow Duration**: Analysis of session length anomalies.

## Performance
- **Random Forest**: ~97% Accuracy (Best Performer)
- **LSTM**: ~92% Accuracy (Sequential Pattern Detection)
- **SVM**: ~85% Accuracy
