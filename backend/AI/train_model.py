import pandas as pd
import numpy as np
import pickle
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from imblearn.over_sampling import SMOTE
from sklearn.metrics import classification_report

# ✅ Load the dataset
dataset_path = "dataset.csv"  # Update with your actual dataset path
df = pd.read_csv(dataset_path)

# ✅ Extracting the disease (target label) and symptoms (features)
# Assuming 'Disease' column contains the disease labels, and the rest are symptom columns
X = df.drop(columns=["Disease"])  # Features (symptoms)
y = df["Disease"]  # Target variable (Disease)

# ✅ One-hot encode the symptoms (convert categorical variables into binary form)
X_encoded = pd.get_dummies(X, columns=[col for col in X.columns if col.startswith('Symptom_')], dtype=int)

# ✅ Handle class imbalance using SMOTE
print("Disease distribution before SMOTE:\n", y.value_counts())
smote = SMOTE(random_state=42)
X_resampled, y_resampled = smote.fit_resample(X_encoded, y)
print("Disease distribution after SMOTE:\n", pd.Series(y_resampled).value_counts())

# ✅ Train-test split (80% training, 20% testing)
X_train, X_test, y_train, y_test = train_test_split(X_resampled, y_resampled, test_size=0.2, random_state=42)

# ✅ Train RandomForest model
model = RandomForestClassifier(n_estimators=200, random_state=42, class_weight='balanced')
model.fit(X_train, y_train)

# ✅ Model evaluation
y_pred = model.predict(X_test)
print("Model Evaluation:\n", classification_report(y_test, y_pred))

# ✅ Save the trained model
model_path = "trained_model.pkl"
with open(model_path, "wb") as model_file:
    pickle.dump(model, model_file, protocol=pickle.HIGHEST_PROTOCOL)

print("✅ Model training completed and saved successfully!")
