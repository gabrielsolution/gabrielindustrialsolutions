from django.db.models import Q
from rest_framework import generics, status
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import ProductCategory, Product
from .serializers import (
    ProductCategorySerializer,
    ProductSerializer
)


class ProductPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'size'
    max_page_size = 100


class ProductCategoryListView(generics.ListAPIView):
    """
    GET /api/products/product-categories/
    Active categories with nested products (no pagination).
    """
    serializer_class = ProductCategorySerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def get_queryset(self):
        qs = (
            ProductCategory.objects
            .filter(is_active=True)
            .prefetch_related('products')
        )
        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(Q(name__icontains=search))
        return qs


class ProductListView(generics.ListAPIView):
    """
    GET /api/products/
        ?category=<category name or slug>
        &search=<term>
        &ordering=<name|-name|display_order|-display_order>
        &page=1
        &size=10
    """
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    pagination_class = ProductPagination

    def get_queryset(self):
        qs = Product.objects.filter(is_active=True).select_related('category')

        category = self.request.query_params.get('category')
        if category:
            slug = (
                category.lower()
                .replace(' & ', '-')
                .replace(' ', '-')
                .replace('/', '-')
            )
            qs = qs.filter(
                Q(category__slug=slug) |
                Q(category__name__iexact=category)
            )

        search = self.request.query_params.get('search')
        if search:
            qs = qs.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )

        ordering = self.request.query_params.get('ordering', 'display_order')
        allowed = [
            'name', '-name',
            'display_order', '-display_order',
            'id', '-id'
        ]
        if ordering in allowed:
            qs = qs.order_by(ordering)

        return qs


class ProductDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    GET / PUT / PATCH / DELETE /api/products/<id>/
    """
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    lookup_field = 'id'


class ProductUploadTxtView(APIView):
    """
    POST /api/products/upload-txt/
    multipart/form-data:
      - category_name : <category name>  (auto-created if missing)
      - file          : <text file>
      - description   : <optional default description>
    """
    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request, *args, **kwargs):
        category_name = (
            request.data.get('category_name') or
            request.data.get('category')
        )
        uploaded_file = request.FILES.get('file')
        default_description = request.data.get('description', '')

        if not category_name:
            return Response(
                {'category_name': ['Category is required.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not uploaded_file:
            return Response(
                {'file': ['A .txt file is required.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not uploaded_file.name.lower().endswith('.txt'):
            return Response(
                {'file': ['Only .txt files are allowed.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            raw = uploaded_file.read().decode('utf-8')
        except UnicodeDecodeError:
            return Response(
                {'file': ['File must be UTF-8 encoded.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        lines = [ln.strip() for ln in raw.splitlines() if ln.strip()]
        if not lines:
            return Response(
                {'file': ['File is empty.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        slug = (
            category_name.lower()
            .replace(' & ', '-')
            .replace(' ', '-')
            .replace('/', '-')
        )
        category, _ = ProductCategory.objects.get_or_create(
            slug=slug,
            defaults={'name': category_name, 'is_active': True}
        )
        if category.name != category_name:
            category.name = category_name
            category.save(update_fields=['name'])

        start_order = (
            Product.objects
            .filter(category=category)
            .order_by('-display_order')
            .values_list('display_order', flat=True)
            .first()
        )
        start_order = (start_order or 0) + 1

        created = [
            Product(
                category=category,
                name=line,
                description=default_description,
                display_order=start_order + idx
            )
            for idx, line in enumerate(lines)
        ]
        Product.objects.bulk_create(created)

        return Response(
            {
                'message': (
                    f'{len(created)} products uploaded successfully '
                    f'to "{category.name}".'
                ),
                'count': len(created)
            },
            status=status.HTTP_201_CREATED
        )