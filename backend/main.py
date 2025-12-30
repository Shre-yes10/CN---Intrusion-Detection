from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
from fastapi.middleware.cors import CORSMiddleware
import os

app = FastAPI()

# Input Schema
class NetworkFeatures(BaseModel):
    packetSize: float
    ttl: float
    protocol: str
    flowDuration: float
    packetRate: float
    byteRate: float

# Global variables for models
models = {}
preprocessor = None
metrics = None

# Allow CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify the exact origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def load_artifacts():
    global models, preprocessor, metrics
    try:
        print("Loading artifacts...")
        # Check if files exist
        if not os.path.exists("preprocessor.joblib"):
            print("Model files not found. Please run train_models.py first.")
            return

        preprocessor = joblib.load("preprocessor.joblib")
        models['Random Forest'] = joblib.load("rf_model.joblib")
        models['SVM'] = joblib.load("svm_model.joblib")
        models['LSTM'] = load_model("lstm_model.h5")
        metrics = joblib.load("metrics.joblib")
        print("Artifacts loaded successfully.")
    except Exception as e:
        print(f"Error loading artifacts: {e}")

@app.get("/")
def read_root():
    return {"status": "online", "message": "Intrusion Detection API Ready"}

@app.get("/metrics")
def get_metrics():
    if metrics is None:
        raise HTTPException(status_code=503, detail="Metrics not loaded")
    return metrics

@app.post("/predict")
def predict(features: NetworkFeatures):
    if preprocessor is None:
        raise HTTPException(status_code=503, detail="Models not loaded")
    
    try:
        # Convert input to DataFrame
        input_data = pd.DataFrame([features.dict()])
        
        # Preprocess
        X_processed = preprocessor.transform(input_data)
        
        # Predictions
        results = []
        
        # 1. Random Forest
        rf_pred = models['Random Forest'].predict(X_processed)[0]
        rf_prob = models['Random Forest'].predict_proba(X_processed)[0]
        rf_conf = max(rf_prob) * 100
        results.append({
            "model": "Random Forest",
            "prediction": "attack" if rf_pred == 1 else "normal",
            "confidence": float(rf_conf),
            "color": "hsl(142, 76%, 45%)" # Matching frontend green
        })

        # 2. SVM
        svm_pred = models['SVM'].predict(X_processed)[0]
        svm_prob = models['SVM'].predict_proba(X_processed)[0]
        svm_conf = max(svm_prob) * 100
        results.append({
            "model": "SVM",
            "prediction": "attack" if svm_pred == 1 else "normal",
            "confidence": float(svm_conf),
            "color": "hsl(25, 95%, 55%)" # Matching frontend orange
        })

        # 3. LSTM
        X_lstm = X_processed.reshape((1, 1, X_processed.shape[1]))
        lstm_prob_val = models['LSTM'].predict(X_lstm, verbose=0)[0][0]
        lstm_pred = 1 if lstm_prob_val > 0.5 else 0
        lstm_conf = (lstm_prob_val if lstm_pred == 1 else 1 - lstm_prob_val) * 100
        results.append({
            "model": "LSTM",
            "prediction": "attack" if lstm_pred == 1 else "normal",
            "confidence": float(lstm_conf),
            "color": "hsl(174, 100%, 50%)" # Matching frontend cyan
        })
        
        return results

    except Exception as e:
        print(f"Prediction error: {e}")
        raise HTTPException(status_code=500, detail=str(e))
