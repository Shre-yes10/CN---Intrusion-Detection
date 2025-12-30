import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout

def train():
    print("Loading dataset...")
    try:
        df = pd.read_csv("dataset.csv")
    except FileNotFoundError:
        print("Dataset not found. Please run generate_data.py first.")
        return

    # Features and Label
    X = df.drop('label', axis=1)
    y = df['label']

    # Define features
    numeric_features = ['packetSize', 'ttl', 'flowDuration', 'packetRate', 'byteRate']
    categorical_features = ['protocol']

    preprocessor = ColumnTransformer(
        transformers=[
            ('num', StandardScaler(), numeric_features),
            ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), categorical_features)
        ])

    print("Preprocessing data...")
    X_processed = preprocessor.fit_transform(X)
    
    # Train/Test Split (80/20)
    X_train, X_test, y_train, y_test = train_test_split(X_processed, y, test_size=0.2, random_state=42)

    metrics = {}

    # Random Forest Implementation
    print("\nTraining Random Forest...")
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
    rf_model.fit(X_train, y_train)
    y_pred_rf = rf_model.predict(X_test)
    
    metrics['Random Forest'] = {
        'accuracy': accuracy_score(y_test, y_pred_rf),
        'precision': precision_score(y_test, y_pred_rf),
        'recall': recall_score(y_test, y_pred_rf),
        'f1': f1_score(y_test, y_pred_rf)
    }
    print(metrics['Random Forest'])

    # SVM Implementation
    print("\nTraining SVM...")
    svm_model = SVC(probability=True, random_state=42)
    svm_model.fit(X_train, y_train)
    y_pred_svm = svm_model.predict(X_test)
    
    metrics['SVM'] = {
        'accuracy': accuracy_score(y_test, y_pred_svm),
        'precision': precision_score(y_test, y_pred_svm),
        'recall': recall_score(y_test, y_pred_svm),
        'f1': f1_score(y_test, y_pred_svm)
    }
    print(metrics['SVM'])

    # LSTM Implementation (Deep Learning)
    print("\nTraining LSTM...")
    X_train_lstm = X_train.reshape((X_train.shape[0], 1, X_train.shape[1]))
    X_test_lstm = X_test.reshape((X_test.shape[0], 1, X_test.shape[1]))
    
    lstm_model = Sequential([
        LSTM(64, input_shape=(1, X_train.shape[1]), activation='relu'),
        Dropout(0.2),
        Dense(32, activation='relu'),
        Dense(1, activation='sigmoid')
    ])
    
    lstm_model.compile(optimizer='adam', loss='binary_crossentropy', metrics=['accuracy'])
    lstm_model.fit(X_train_lstm, y_train, epochs=5, batch_size=32, verbose=1)
    
    y_pred_lstm_prob = lstm_model.predict(X_test_lstm)
    y_pred_lstm = (y_pred_lstm_prob > 0.5).astype(int).flatten()
    
    metrics['LSTM'] = {
        'accuracy': accuracy_score(y_test, y_pred_lstm),
        'precision': precision_score(y_test, y_pred_lstm),
        'recall': recall_score(y_test, y_pred_lstm),
        'f1': f1_score(y_test, y_pred_lstm)
    }
    print(metrics['LSTM'])

    # Save everything
    print("\nSaving models and artifacts...")
    joblib.dump(preprocessor, 'preprocessor.joblib')
    joblib.dump(rf_model, 'rf_model.joblib')
    joblib.dump(svm_model, 'svm_model.joblib')
    lstm_model.save('lstm_model.h5')
    joblib.dump(metrics, 'metrics.joblib')
    
    print("Training complete. Artifacts saved.")

if __name__ == "__main__":
    train()
