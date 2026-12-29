from django.urls import path

from .views import (
    RegisterListCreateView,
    RegisterDetailView
)

urlpatterns = [
    path(
        '',
        RegisterListCreateView.as_view(),
        name='register-list-create'
    ),

    path(
        '<int:id>/',
        RegisterDetailView.as_view(),
        name='register-detail'
    ),
]