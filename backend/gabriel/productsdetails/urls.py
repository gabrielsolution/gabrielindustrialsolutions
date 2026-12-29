from django.urls import path
from .views import (
    ProductDetailsListCreateView,
    ProductDetailsDetailView
)

urlpatterns = [
    path(
        '',
        ProductDetailsListCreateView.as_view(),
        name='product-details-list-create'
    ),
    path(
        '<int:id>/',
        ProductDetailsDetailView.as_view(),
        name='product-details-detail'
    ),
]