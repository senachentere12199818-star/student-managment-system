from django.contrib.auth.models import User
from django.db import transaction
from rest_framework import serializers

from .models import Student, Department


class StudentSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='user.first_name', read_only=True, default='N/A')
    email = serializers.EmailField(source='user.email', read_only=True, default='N/A')
    department_name = serializers.CharField(source='department.name', read_only=True, default='N/A')

    class Meta:
        model = Student
        fields = [
            'id',
            'name',
            'email',
            'department',
            'department_name',
            'created_at'
        ]

    def validate(self, attrs):
        if self.instance is None:
            return attrs

        return attrs

    @transaction.atomic
    def create(self, validated_data):
        raise serializers.ValidationError(
            "Use the administrator student creation endpoint."
        )

    @transaction.atomic
    def update(self, instance, validated_data):
        raise serializers.ValidationError(
            "Use the administrator student update endpoint."
        )


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    department = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.all(),
        write_only=True
    )

    class Meta:
        model = User
        fields = ['first_name', 'email', 'password', 'department']

    def validate_email(self, value):
        value = value.strip().lower()

        if User.objects.filter(username__iexact=value).exists() or User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered. Please log in."
            )

        return value

    def create(self, validated_data):
        department = validated_data.pop('department')

        user = User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data['first_name']
        )

        Student.objects.create(
            user=user,
            department=department
        )

        return user


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'