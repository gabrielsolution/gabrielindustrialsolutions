from django.contrib import admin
from .models import Login


@admin.register(Login)
class LoginAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'email',
        'created_at'
    )

    search_fields = ('email',)

    list_per_page = 10
