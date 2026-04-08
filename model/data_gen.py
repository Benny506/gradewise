import pandas as pd
import numpy as np
import os

# Create directory if not exists (though it should already exist)
os.makedirs('/Users/mac/Desktop/work/school_projects/unical-gradepredict/model', exist_ok=True)

def generate_student_data(n_samples=2000):
    np.random.seed(42)
    
    # 1. Generate Individual Features
    study_hours = np.random.uniform(1, 12, n_samples)
    attendance = np.random.uniform(40, 100, n_samples)
    previous_cgpa = np.random.uniform(0.0, 5.0, n_samples)
    parental_support = np.random.randint(1, 6, n_samples)
    ca_score = np.random.uniform(0, 30, n_samples)
    internet_access = np.random.choice([0, 1], size=n_samples, p=[0.2, 0.8])
    
    # 2. Calculate a "Performance Score" with Non-Linear Weights
    # Exceptional metrics now grant disproportionate boosts
    score = (
        (study_hours / 12) * 20 +
        (attendance / 100) * 15 +
        (previous_cgpa / 5.0) * 35 +
        (ca_score / 30) * 20 +
        (parental_support / 5.0) * 5 +
        (internet_access * 5)
    )
    
    # Intelligence Upgrade: If student is "Perfect" or "Exceptional", reduce noise and boost
    for i in range(n_samples):
        if previous_cgpa[i] >= 4.5 and ca_score[i] >= 25:
            score[i] += 10 # Exceptional growth boost
    
    # Add very minimal noise to ensure distinct class boundaries for high performers
    noise = np.random.normal(0, 0.5, n_samples)
    final_score = score + noise
    
    # 3. Map final score to UNICAL Grade Classes (0 to 5)
    # 0=Fail, 1=Pass, 2=3rd, 3=2.2, 4=2.1, 5=1st
    def classify(s):
        if s >= 70: return 5  # First Class (Highly attainable for perfect metrics)
        if s >= 55: return 4  # 2.1
        if s >= 40: return 3  # 2.2
        if s >= 30: return 2  # 3rd Class
        if s >= 20: return 1  # Pass
        return 0              # Fail

    academic_class = [classify(s) for s in final_score]
    
    # 4. Create DataFrame
    df = pd.DataFrame({
        'Study_Hours': np.round(study_hours, 1),
        'Attendance': np.round(attendance, 1),
        'Previous_CGPA': np.round(previous_cgpa, 2),
        'Parental_Support': parental_support,
        'CA_Score': np.round(ca_score, 1),
        'Internet_Access': internet_access,
        'Class': academic_class
    })
    
    # 5. Save to CSV
    save_path = '/Users/mac/Desktop/work/school_projects/unical-gradepredict/model/unical_students.csv'
    df.to_csv(save_path, index=False)
    print(f"Dataset generated successfully with {n_samples} samples at {save_path}")
    print("\nClass Distribution:")
    print(df['Class'].value_counts().sort_index())

if __name__ == "__main__":
    generate_student_data()
