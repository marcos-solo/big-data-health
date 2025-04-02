from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),
    path("patients/", include("AI.urls")),  # ✅ This must match frontend API calls
]
