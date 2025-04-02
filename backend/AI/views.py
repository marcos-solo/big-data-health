from django.shortcuts import get_object_or_404
from .models import PatientData
from .serializers import PatientDataSerializer

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import pandas as pd
import numpy as np  # ✅ Import NumPy
import logging
import os
import pickle

# Initialize logger
logger = logging.getLogger(__name__)

# Define model path dynamically
MODEL_PATH = os.path.join(os.path.dirname(__file__), "trained_model.pkl")

# Load trained model with verification
try:
    with open(MODEL_PATH, "rb") as model_file:
        model = pickle.load(model_file)

    if not hasattr(model, "predict"):
        raise ValueError("Loaded object is not a valid ML model.")

    logger.info(f"✅ Model loaded successfully: {type(model)}")

except Exception as e:
    model = None
    logger.error(f"❌ Error loading model: {e}")

# Symptom dictionary with synonyms
symptom_aliases = {
    "coughing": "cough",
    "stomachache": "stomach_pain",
    "swollen lymph glands": "swelling",
    "homa": "fever",
    "diarrhea": "nausea"
}

# List of disease names (ensure indexing matches the model output)
disease_classes = [
    "(vertigo) Paroymsal  Positional Vertigo", "AIDS", "Acne", "Alcoholic hepatitis",
    "Allergy", "Arthritis", "Bronchial Asthma", "Cervical spondylosis", "Chicken pox",
    "Chronic cholestasis", "Common Cold", "Dengue", "Diabetes",
    "Dimorphic hemmorhoids(piles)", "Drug Reaction", "Fungal infection", "GERD",
    "Gastroenteritis", "Heart attack", "Hepatitis B", "Hepatitis C", "Hepatitis D",
    "Hepatitis E", "Hypertension", "Hyperthyroidism", "Hypoglycemia", "Hypothyroidism",
    "Impetigo", "Jaundice", "Malaria", "Migraine", "Osteoarthritis",
    "Paralysis (brain hemorrhage)", "Peptic ulcer disease", "Pneumonia", "Psoriasis",
    "Tuberculosis", "Typhoid", "Urinary tract infection", "Varicose veins", "Hepatitis A"
]

# class DiagnoseView(APIView):
#     """Receives symptoms, processes them, and returns a diagnosis prediction."""
    
#     def post(self, request):
#         try:
#             logger.info("📩 Received diagnosis request")

#             if model is None:
#                 return Response({"error": "Model not loaded"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#             symptoms = request.data.get("symptoms")
#             if not symptoms:
#                 return Response({"error": "No symptoms provided"}, status=status.HTTP_400_BAD_REQUEST)

#             logger.info(f"🔎 Symptoms received: {symptoms}")

#             # Normalize symptoms input
#             if isinstance(symptoms, list):
#                 symptoms_list = [s.strip().lower() for s in symptoms if s.strip()]
#             elif isinstance(symptoms, str):
#                 symptoms_list = [s.strip().lower() for s in symptoms.split(",") if s.strip()]
#             else:
#                 return Response({"error": "Invalid symptoms format."}, status=status.HTTP_400_BAD_REQUEST)

#             logger.info(f"✅ Processed symptoms: {symptoms_list}")

#             # Ensure model feature names match training data
#             try:
#                 expected_features = {feature.lower(): feature for feature in model.feature_names_in_}
#             except AttributeError:
#                 return Response({"error": "Model does not have feature names."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#             input_features = pd.DataFrame(0, index=[0], columns=expected_features.values())
#             unknown_symptoms = []

#             # Match symptoms to model features
#             for symptom in symptoms_list:
#                 symptom = symptom_aliases.get(symptom, symptom)  # Apply synonym mapping

#                 # Find the correct feature name
#                 matched_feature = next((f for f in expected_features if symptom in f), None)
#                 if matched_feature:
#                     input_features.at[0, expected_features[matched_feature]] = 1
#                 else:
#                     unknown_symptoms.append(symptom)
#                     logger.warning(f"⚠️ Symptom '{symptom}' not found in model features.")

#             logger.info(f"✅ Final input features:\n{input_features}")

#             # Make prediction
#             try:
#                 prediction = model.predict(input_features)

#                 # Handle different prediction formats
#                 if isinstance(prediction, (list, tuple, pd.Series, np.ndarray)):
#                     prediction = prediction[0]

#                 if isinstance(prediction, (int, float)):  
#                     diagnosis = disease_classes[int(prediction)]
#                 elif isinstance(prediction, str):  
#                     diagnosis = prediction
#                 else:
#                     raise ValueError(f"Unexpected prediction type: {type(prediction)}")

#                 logger.info(f"🎯 Diagnosis: {diagnosis}")

#                 response_data = {
#                     "diagnosis": diagnosis,
#                     "ignored_symptoms": unknown_symptoms
#                 }
#                 return Response(response_data, status=status.HTTP_200_OK)

#             except Exception as e:
#                 logger.error(f"🔥 Prediction error: {str(e)}")
#                 return Response({"error": "Prediction failed."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

#         except Exception as e:
#             logger.error(f"🔥 Unexpected error: {str(e)}")
#             return Response({"error": "An error occurred while processing the request."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class DiagnoseView(APIView):
    """Receives symptoms, processes them, predicts disease, and saves to DB."""

    def post(self, request):
        try:
            logger.info("📩 Received diagnosis request")

            if model is None:
                return Response({"error": "Model not loaded"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

            # Get patient ID from the request
            patient_id = request.data.get("patient_id")
            symptoms = request.data.get("symptoms")

            if not symptoms or not patient_id:
                return Response({"error": "Missing symptoms or patient ID"}, status=status.HTTP_400_BAD_REQUEST)

            logger.info(f"🔎 Symptoms received: {symptoms}")

            # Normalize symptoms input
            if isinstance(symptoms, list):
                symptoms_list = [s.strip().lower() for s in symptoms if s.strip()]
            elif isinstance(symptoms, str):
                symptoms_list = [s.strip().lower() for s in symptoms.split(",") if s.strip()]
            else:
                return Response({"error": "Invalid symptoms format."}, status=status.HTTP_400_BAD_REQUEST)

            logger.info(f"✅ Processed symptoms: {symptoms_list}")

            # Ensure model feature names match training data
            try:
                expected_features = {feature.lower(): feature for feature in model.feature_names_in_}
            except AttributeError:
                return Response({"error": "Model does not have feature names."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

            input_features = pd.DataFrame(0, index=[0], columns=expected_features.values())
            unknown_symptoms = []

            # Match symptoms to model features
            for symptom in symptoms_list:
                symptom = symptom_aliases.get(symptom, symptom)  # Apply synonym mapping

                # Find the correct feature name
                matched_feature = next((f for f in expected_features if symptom in f), None)
                if matched_feature:
                    input_features.at[0, expected_features[matched_feature]] = 1
                else:
                    unknown_symptoms.append(symptom)
                    logger.warning(f"⚠️ Symptom '{symptom}' not found in model features.")

            logger.info(f"✅ Final input features:\n{input_features}")

            # Make prediction
            try:
                prediction = model.predict(input_features)

                # Handle different prediction formats
                if isinstance(prediction, (list, tuple, pd.Series, np.ndarray)):
                    prediction = prediction[0]

                if isinstance(prediction, (int, float)):  
                    diagnosis = disease_classes[int(prediction)]
                elif isinstance(prediction, str):  
                    diagnosis = prediction
                else:
                    raise ValueError(f"Unexpected prediction type: {type(prediction)}")

                logger.info(f"🎯 Diagnosis: {diagnosis}")

                # **Save the diagnosis to the database**
                try:
                    patient = PatientData.objects.get(id=patient_id)
                    patient.diagnosis = diagnosis
                    patient.save()
                except PatientData.DoesNotExist:
                    return Response({"error": "Patient not found"}, status=status.HTTP_404_NOT_FOUND)

                response_data = {
                    "diagnosis": diagnosis,
                    "ignored_symptoms": unknown_symptoms
                }
                return Response(response_data, status=status.HTTP_200_OK)

            except Exception as e:
                logger.error(f"🔥 Prediction error: {str(e)}")
                return Response({"error": "Prediction failed."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        except Exception as e:
            logger.error(f"🔥 Unexpected error: {str(e)}")
            return Response({"error": "An error occurred while processing the request."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)




class PatientDataView(APIView):
    """Handles retrieving all patients and creating new patient data."""
    def get(self, request):
        patients = PatientData.objects.all()
        serializer = PatientDataSerializer(patients, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = PatientDataSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PatientDetailView(APIView):
    """Handles retrieving and deleting a single patient's data."""
    def get(self, request, pk):
        patient = get_object_or_404(PatientData, pk=pk)
        serializer = PatientDataSerializer(patient)
        return Response(serializer.data)

    def delete(self, request, pk):
        patient = get_object_or_404(PatientData, pk=pk)
        patient.delete()
        return Response({"message": "Patient deleted"}, status=status.HTTP_204_NO_CONTENT)


