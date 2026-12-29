from django.contrib import admin
from .models import Register


@admin.register(Register)
class RegisterAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'full_name',
        'email',
        'created_at'
    )

    search_fields = ('full_name', 'email')

    list_per_page = 10