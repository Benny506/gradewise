import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import classification_report, accuracy_score
import joblib
import os

# Set paths
DATA_PATH = '/Users/mac/Desktop/work/school_projects/unical-gradepredict/model/unical_students.csv'
MODEL_SAVE_PATH = '/Users/mac/Desktop/work/school_projects/unical-gradepredict/model/unical_model.joblib'

def train_unical_model():
    # 1. Load Data
    if not os.path.exists(DATA_PATH):
        print(f"Error: Dataset not found at {DATA_PATH}. Run data_gen.py first.")
        return
        
    df = pd.read_csv(DATA_PATH)
    X = df.drop('Class', axis=1)
    y = df['Class']

    # 2. Preprocessing (Scaling is crucial for Deep Learning/MLP)
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    # 3. Split data (80% Training, 20% Testing)
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

    # 4. Define and Train Model (Multi-Layer Perceptron - Deep Learning)
    # Architecture Upgrade: Input (6) -> Hidden 1 (64) -> Hidden 2 (32) -> Hidden 3 (16) -> Output (6 classes)
    model = MLPClassifier(
        hidden_layer_sizes=(64, 32, 16), 
        activation='relu', 
        solver='adam', 
        alpha=0.001,  # Added regularization for better generalization
        max_iter=2000, 
        random_state=42,
        early_stopping=True,
        validation_fraction=0.1,
        verbose=False
    )

    print("--- Initiating Deep Learning Training Protocol ---")
    model.fit(X_train, y_train)

    # 5. Evaluate results
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\nTraining Complete. Accuracy Achieved: {accuracy:.2%}")
    print("\nDetailed Performance Metrics:")
    print(classification_report(y_test, y_pred))

    # 6. Save Model, Scaler, and Metadata together
    save_package = {
        'model': model,
        'scaler': scaler,
        'features': X.columns.tolist(),
        'target_names': ['Fail', 'Pass', 'Third Class', '2.2', '2.1', 'First Class']
    }
    
    joblib.dump(save_package, MODEL_SAVE_PATH)
    print(f"\nSuccess: Model package deployed to {MODEL_SAVE_PATH}")

if __name__ == "__main__":
    train_unical_model()
