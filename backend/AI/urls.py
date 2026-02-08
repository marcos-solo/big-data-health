from django.urls import path
from .views import PatientDataView, PatientDetailView, DiagnoseView, BigDataAnalyticsView, BigDataDemographicsView, AnalyticsSummaryView, RecentActivityView

urlpatterns = [
    path("patients/", PatientDataView.as_view(), name="patient-list"),
    path("patients/<int:pk>/", PatientDetailView.as_view(), name="patient-detail"),
    path("diagnose/", DiagnoseView.as_view(), name="diagnose"),
    path("analytics/summary/", AnalyticsSummaryView.as_view(), name="analytics-summary"),
    path("analytics/recent-activity/", RecentActivityView.as_view(), name="recent-activity"),
    path("analytics/trends/", BigDataAnalyticsView.as_view(), name="big-data-trends"),
    path("analytics/demographics/", BigDataDemographicsView.as_view(), name="big-data-demographics"),
]
