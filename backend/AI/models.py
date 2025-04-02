from django.db import models

class PatientData(models.Model):
    name = models.CharField(max_length=100)
    age = models.IntegerField()
    symptoms = models.TextField()
    diagnosis = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.name
