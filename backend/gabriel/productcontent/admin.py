from django.contrib import admin
from .models import ProductCategory, Product


class ProductInline(admin.TabularInline):
    model = Product
    extra = 1
    fields = ('name', 'description', 'is_active', 'display_order')


@admin.register(ProductCategory)
class ProductCategoryAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'slug',
        'is_active',
        'display_order',
        'created_at'
    )
    list_filter = ('is_active',)
    search_fields = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}
    list_per_page = 10
    inlines = [ProductInline]


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'name',
        'category',
        'is_active',
        'display_order',
        'created_at'
    )
    list_filter = ('is_active', 'category')
    search_fields = ('name',)
    list_per_page = 20