from django.urls import path
from .views import PatientDataView, PatientDetailView, DiagnoseView

urlpatterns = [
    path("patients/", PatientDataView.as_view(), name="patient-list"),  # Retrieve all patients or create a new one
    path("patients/<int:pk>/", PatientDetailView.as_view(), name="patient-detail"),  # Retrieve or delete a single patient
    path("diagnose/", DiagnoseView.as_view(), name="diagnose"),  # Process symptoms and return diagnosis
]
