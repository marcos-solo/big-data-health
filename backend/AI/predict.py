import joblib
import numpy as np
from sklearn.preprocessing import MultiLabelBinarizer

# ✅ Load trained model & encoders
model = joblib.load("C:/Users/Glory/Desktop/project/backend/AI/dataset/disease_model.pkl")
mlb = joblib.load("C:/Users/Glory/Desktop/project/backend/AI/dataset/symptom_encoder.pkl")
label_encoder = joblib.load("C:/Users/Glory/Desktop/project/backend/AI/dataset/label_encoder.pkl")

# ✅ Function to predict disease based on symptoms
def predict_disease(symptoms):
    # Convert input symptoms into the format the model understands
    symptoms_encoded = mlb.transform([symptoms])

    # Make prediction
    prediction = model.predict(symptoms_encoded)
    
    # Convert prediction back to disease name
    predicted_disease = label_encoder.inverse_transform(prediction)[0]

    return predicted_disease

# ✅ Test Prediction (Remove this after testing)
if __name__ == "__main__":
    test_symptoms = ["fever", "cough", "fatigue"]
    predicted_disease = predict_disease(test_symptoms)
    print(f"Predicted Disease: {predicted_disease}")
