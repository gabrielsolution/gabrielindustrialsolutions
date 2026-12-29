from django.contrib.auth.hashers import check_password
from rest_framework import generics, status
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Login
from .serializers import LoginSerializer

ADMIN_EMAIL = 'gabrielindustrialsolutions@gmail.com'
ADMIN_PASSWORD = 'gabrielindustria@123'


class LoginPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'size'
    max_page_size = 100


class LoginListCreateView(generics.ListCreateAPIView):
    queryset = Login.objects.all()
    serializer_class = LoginSerializer
    pagination_class = LoginPagination
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Login.objects.all()
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(email__icontains=search)
        ordering = self.request.query_params.get('ordering', '-id')
        if ordering in ['email', '-email', 'id', '-id']:
            queryset = queryset.order_by(ordering)
        return queryset


class LoginDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Login.objects.all()
    serializer_class = LoginSerializer
    permission_classes = [AllowAny]
    lookup_field = 'id'


class LoginVerifyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')

        if not email or not password:
            return Response(
                {'detail': 'Email and password are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # ✅ Admin check FIRST — only this email goes to /logindetails
        if email == ADMIN_EMAIL.lower() and password == ADMIN_PASSWORD:
            return Response({
                'is_admin': True,
                'email': email,
                'redirect': '/logindetails'
            })

        # Normal user check
        try:
            user = Login.objects.filter(email__iexact=email).latest('id')
        except Login.DoesNotExist:
            return Response(
                {'detail': 'No account found. Please register first.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        if not check_password(password, user.password):
            return Response(
                {'detail': 'Invalid email or password.'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        # ✅ Every other valid user goes to Home
        return Response({
            'is_admin': False,
            'email': user.email,
            'redirect': '/'
        })


class LoginCheckView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', '').strip().lower()

        if not email:
            return Response({'exists': False})

        is_admin = email == ADMIN_EMAIL.lower()
        exists = Login.objects.filter(email__iexact=email).exists()

        return Response({
            'exists': exists or is_admin,
            'is_admin': is_admin
        })