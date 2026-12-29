from rest_framework import serializers
from django.contrib.auth.hashers import make_password
from .models import Register


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        required=True,
        min_length=8
    )

    password_set = serializers.SerializerMethodField()

    class Meta:
        model = Register
        fields = [
            'id',
            'full_name',
            'email',
            'password',
            'password_set',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'password_set']

    def get_password_set(self, obj):
        return bool(obj.password)

    def create(self, validated_data):
        validated_data['password'] = make_password(
            validated_data['password']
        )
        return Register.objects.create(**validated_data)

    def update(self, instance, validated_data):
        instance.full_name = validated_data.get(
            'full_name', instance.full_name
        )
        instance.email = validated_data.get(
            'email', instance.email
        )

        if 'password' in validated_data:
            instance.password = make_password(
                validated_data['password']
            )

        instance.save()
        return instance