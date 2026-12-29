from rest_framework import generics
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny

from .models import Register
from .serializers import RegisterSerializer


class RegisterPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'size'
    max_page_size = 100


class RegisterListCreateView(generics.ListCreateAPIView):

    queryset = Register.objects.all()
    serializer_class = RegisterSerializer
    pagination_class = RegisterPagination
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Register.objects.all()

        search = self.request.query_params.get('search')

        if search:
            queryset = queryset.filter(
                models.Q(email__icontains=search) |
                models.Q(full_name__icontains=search)
            )

        ordering = self.request.query_params.get('ordering', '-id')

        if ordering in [
            'email', '-email',
            'full_name', '-full_name',
            'id', '-id'
        ]:
            queryset = queryset.order_by(ordering)

        return queryset


class RegisterDetailView(generics.RetrieveUpdateDestroyAPIView):

    queryset = Register.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

    lookup_field = 'id'