from django.urls import path

from .views import (
    LoginListCreateView,
    LoginDetailView,
    LoginVerifyView,
    LoginCheckView,
)

urlpatterns = [
    path('', LoginListCreateView.as_view(), name='login-list-create'),

    # Put these BEFORE <int:id>/ to avoid any ambiguity
    path('verify/', LoginVerifyView.as_view(), name='login-verify'),
    path('check/', LoginCheckView.as_view(), name='login-check'),

    path('<int:id>/', LoginDetailView.as_view(), name='login-detail'),
]