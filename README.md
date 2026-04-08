# Unical-GradePredict 🎓

A Deep Learning-powered classifier for student academic performance at the University of Calabar. 

## 🚀 How to Run

### 1. Start the AI Backend
The backend serves the trained neural network predictions.
```bash
# Navigate to the project root
cd /Users/mac/Desktop/work/school_projects/unical-gradepredict

# Activate the virtual environment
source venv/bin/activate

# Run the FastAPI server
python3 api/main.py
```
*The backend will be live at `http://localhost:8000`*

### 2. Start the Predictor Dashboard
The frontend provides the user interface for metrics input and results visualization.
```bash
# In a NEW terminal tab, navigate to the app folder
cd /Users/mac/Desktop/work/school_projects/unical-gradepredict/app

# Start the Vite development server
npm run dev
```
*The dashboard will be live at the URL shown (usually `http://localhost:5173`)*

---

## 🧠 Project Architecture
- **Model**: Multi-Layer Perceptron (Neural Network) built with Scikit-Learn.
- **Backend**: FastAPI with asynchronous prediction endpoints.
- **Frontend**: React 19 + Framer Motion + Bootstrap.
- **Data**: Synthetic dataset modeled after UNICAL's 5.0 CGPA standards.

## 📊 Feature Metrics
- **Previous GPA**: Foundation for academic trajectory.
- **C.A. Score**: Current semester performance (30% weight).
- **Study Hours**: Behavioral input for success prediction.
- **Attendance**: Engagement metric (40-100% scale).
- **Home Support**: Socioeconomic factor influencing focus.
- **Internet Access**: Connectivity metric for modern learning.

---

> [!TIP]
> Try entering a **Previous GPA of 4.5**, **CA Score of 25**, and **Study Hours of 10** to see the **First Class** classification!
