from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import os

# Initialize FastAPI
app = FastAPI(title="GradeWise AI Backend")

# Enable CORS for React frontend (Production & Development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Deployment Path Resolution (Works on Local & Render)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, '../model/unical_model.joblib')

if not os.path.exists(MODEL_PATH):
    print(f"CRITICAL: Intelligence package not found at {MODEL_PATH}")
    model_package = None
else:
    model_package = joblib.load(MODEL_PATH)
    print("GradeWise Intelligence Hub loaded successfully.")

# Input Schema
class StudentMetrics(BaseModel):
    study_hours: float
    attendance: float
    previous_cgpa: float
    parental_support: int
    ca_score: float
    internet_access: int

@app.get("/")
async def root():
    return {
        "status": "online", 
        "platform": "GradeWise AI",
        "version": "2.0.0 (Intelligence Upgrade)"
    }

@app.post("/predict")
async def predict_performance(metrics: StudentMetrics):
    if model_package is None:
        raise HTTPException(status_code=500, detail="Intelligence Layer not initialized.")
    
    try:
        # 1. Extract and format features
        features = np.array([[
            metrics.study_hours,
            metrics.attendance,
            metrics.previous_cgpa,
            metrics.parental_support,
            metrics.ca_score,
            metrics.internet_access
        ]])
        
        # 2. Scale features
        scaled_features = model_package['scaler'].transform(features)
        
        # 3. Predict Class
        prediction_idx = int(model_package['model'].predict(scaled_features)[0])
        probabilities = model_package['model'].predict_proba(scaled_features)[0]
        
        # 4. Format response
        result_class = model_package['target_names'][prediction_idx]
        confidence = float(np.max(probabilities))
        
        return {
            "prediction": result_class,
            "confidence": f"{confidence:.2%}",
            "is_success": True,
            "all_probabilities": {
                name: f"{prob:.2%}" for name, prob in zip(model_package['target_names'], probabilities)
            }
        }
        
    except Exception as e:
        print(f"AI Processing Error: {str(e)}")
        raise HTTPException(status_code=500, detail="Neural Processing Error.")

if __name__ == "__main__":
    import uvicorn
    # Dynamic Port assignment for Cloud Deploys
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
