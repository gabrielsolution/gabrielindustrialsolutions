from rest_framework import serializers
from .models import Contact


class ContactSerializer(serializers.ModelSerializer):
    full_name = serializers.ReadOnlyField()

    class Meta:
        model = Contact
        fields = [
            'id',
            'first_name',
            'last_name',
            'full_name',
            'email',
            'phone',
            'company',
            'product_interest',
            'message',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']

    def validate_first_name(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('First name is required.')
        return value.strip()

    def validate_last_name(self, value):
        if not value or not value.strip():
            raise serializers.ValidationError('Last name is required.')
        return value.strip()

    def validate_phone(self, value):
        if not value:
            return value
        digits = value.replace('+', '').replace('-', '').replace(' ', '')
        if not digits.isdigit() or len(digits) < 7:
            raise serializers.ValidationError('Enter a valid phone number.')
        return value