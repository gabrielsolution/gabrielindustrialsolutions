from django.urls import path

from .views import (
    ProductCategoryListView,
    ProductListView,
    ProductDetailView,
    ProductUploadTxtView
)

urlpatterns = [
    path(
        '',
        ProductListView.as_view(),
        name='product-list'
    ),
    path(
        'upload-txt/',
        ProductUploadTxtView.as_view(),
        name='product-upload-txt'
    ),
    path(
        '<int:id>/',
        ProductDetailView.as_view(),
        name='product-detail'
    ),
    path(
        'product-categories/',
        ProductCategoryListView.as_view(),
        name='product-category-list'
    ),
]