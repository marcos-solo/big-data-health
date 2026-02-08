from django.db import models

class PatientData(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    symptoms = models.TextField()
    diagnosis = models.CharField(max_length=100, blank=True, null=True)
    is_admitted = models.BooleanField(default=False)
    ward = models.CharField(max_length=50, blank=True, null=True) # General, ICU, Emergency, etc.
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
