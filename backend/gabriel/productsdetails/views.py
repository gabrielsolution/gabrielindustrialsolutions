from rest_framework import generics
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny
from django.db.models import Q

from .models import ProductDetails
from .serializers import ProductDetailsSerializer


class ProductDetailsPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'size'
    max_page_size = 100


class ProductDetailsListCreateView(generics.ListCreateAPIView):
    queryset = ProductDetails.objects.all()
    serializer_class = ProductDetailsSerializer
    pagination_class = ProductDetailsPagination
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = ProductDetails.objects.all()

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(Q(name__icontains=search))

        ordering = self.request.query_params.get('ordering', 'id')
        if ordering in ['name', '-name', 'id', '-id', 'created_at', '-created_at']:
            queryset = queryset.order_by(ordering)

        return queryset


class ProductDetailsDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = ProductDetails.objects.all()
    serializer_class = ProductDetailsSerializer
    permission_classes = [AllowAny]
    lookup_field = 'id'