from django.contrib import admin
from .models import Contact


@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = (
        'id',
        'first_name',
        'last_name',
        'email',
        'phone',
        'company',
        'product_interest',
        'created_at',
    )
    search_fields = (
        'first_name',
        'last_name',
        'email',
        'phone',
        'company',
        'product_interest',
    )
    list_per_page = 10
    readonly_fields = ('created_at',)