from rest_framework import serializers
from .models import ProductCategory, Product


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )
    category_slug = serializers.CharField(
        source='category.slug',
        read_only=True
    )

    # Write-only: receives the category NAME from the frontend
    # (frontend sends `category_name` for writes; we remap it in
    # to_internal_value so it doesn't collide with the read-only
    # `category_name` output field).
    category_name_input = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True
    )

    class Meta:
        model = Product
        fields = [
            'id',
            'category',
            'category_name',
            'category_slug',
            'category_name_input',
            'name',
            'description',
            'is_active',
            'display_order',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'category']
        extra_kwargs = {
            'category': {'required': False},
        }

    # ---------- helpers ----------
    @staticmethod
    def _slugify(name: str) -> str:
        return (
            name.lower()
            .replace(' & ', '-')
            .replace(' ', '-')
            .replace('/', '-')
        )

    def _resolve_category(self, category_name: str) -> ProductCategory:
        slug = self._slugify(category_name)
        cat, _ = ProductCategory.objects.get_or_create(
            slug=slug,
            defaults={'name': category_name, 'is_active': True}
        )
        if cat.name != category_name:
            cat.name = category_name
            cat.save(update_fields=['name'])
        return cat

    # ---------- remap frontend key ----------
    def to_internal_value(self, data):
        # The frontend sends `category_name` (string) on PUT/POST.
        # Remap it to `category_name_input` so DRF picks it up.
        if hasattr(data, 'copy'):
            data = data.copy()
        if 'category_name' in data and 'category_name_input' not in data:
            data['category_name_input'] = data.get('category_name')
        return super().to_internal_value(data)

    # ---------- create / update ----------
    def create(self, validated_data):
        name = validated_data.pop('category_name_input', None)
        if name:
            validated_data['category'] = self._resolve_category(name)
        return super().create(validated_data)

    def update(self, instance, validated_data):
        name = validated_data.pop('category_name_input', None)
        if name:
            instance.category = self._resolve_category(name)
        return super().update(instance, validated_data)


class ProductCategorySerializer(serializers.ModelSerializer):
    products = ProductSerializer(many=True, read_only=True)

    class Meta:
        model = ProductCategory
        fields = [
            'id',
            'name',
            'slug',
            'is_active',
            'display_order',
            'products'
        ]