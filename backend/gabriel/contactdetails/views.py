from django.db import models
from rest_framework import generics
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny

from .models import Contact
from .serializers import ContactSerializer


class ContactPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'size'
    max_page_size = 100


class ContactListCreateView(generics.ListCreateAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    pagination_class = ContactPagination
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Contact.objects.all()

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                models.Q(first_name__icontains=search) |
                models.Q(last_name__icontains=search) |
                models.Q(email__icontains=search) |
                models.Q(company__icontains=search) |
                models.Q(product_interest__icontains=search)
            )

        ordering = self.request.query_params.get('ordering', '-id')
        allowed = [
            'first_name', '-first_name',
            'last_name', '-last_name',
            'email', '-email',
            'product_interest', '-product_interest',
            'id', '-id',
        ]
        if ordering in allowed:
            queryset = queryset.order_by(ordering)

        return queryset


class ContactDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Contact.objects.all()
    serializer_class = ContactSerializer
    permission_classes = [AllowAny]
    lookup_field = 'id'