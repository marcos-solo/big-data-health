import csv
import random
import os

# Disease classes from views.py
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

# Common symptoms based on typical healthcare datasets
common_symptoms = [
    "itching", "skin_rash", "nodal_skin_eruptions", "continuous_sneezing", "shivering",
    "chills", "joint_pain", "stomach_pain", "acidity", "ulcers_on_tongue",
    "muscle_wasting", "vomiting", "burning_micturition", "spotting_ urination",
    "fatigue", "weight_gain", "anxiety", "cold_hands_and_feets", "mood_swings",
    "weight_loss", "restlessness", "lethargy", "patches_in_throat", "irregular_sugar_level",
    "cough", "high_fever", "sunken_eyes", "breathlessness", "sweating", "dehydration",
    "indigestion", "headache", "yellowish_skin", "dark_urine", "nausea", "loss_of_appetite",
    "pain_behind_the_eyes", "back_pain", "constipation", "abdominal_pain", "diarrhoea",
    "mild_fever", "yellow_urine"
]

def generate_data(num_records=100000, filename="big_data_health.csv"):
    filepath = os.path.join(os.path.dirname(__file__), filename)
    print(f"Generating {num_records} records to {filepath}...")
    
    with open(filepath, mode="w", newline="") as file:
        writer = csv.writer(file)
        # Header: patient_id, age, gender, disease, symptom_1, symptom_2, symptom_3, timestamp
        writer.writerow(["patient_id", "age", "gender", "disease", "symptom_1", "symptom_2", "symptom_3", "timestamp"])
        
        for i in range(1, num_records + 1):
            age = random.randint(1, 90)
            gender = random.choice(["Male", "Female", "Other"])
            disease = random.choice(disease_classes)
            symptoms = random.sample(common_symptoms, 3)
            # Random date within the last 5 years
            year = random.randint(2020, 2025)
            month = random.randint(1, 12)
            day = random.randint(1, 28)
            timestamp = f"{year}-{month:02d}-{day:02d}"
            
            writer.writerow([f"P{i:07d}", age, gender, disease, symptoms[0], symptoms[1], symptoms[2], timestamp])
            
            if i % 10000 == 0:
                print(f"Progress: {i}/{num_records} records generated.")

if __name__ == "__main__":
    generate_data(100000)  # Start with 100k for demonstration, can scale to 1M+
