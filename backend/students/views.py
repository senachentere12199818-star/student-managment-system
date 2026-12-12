from django.contrib.auth.models import User
from django.db import transaction

from rest_framework import status, viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.generics import ListAPIView
from rest_framework.authtoken.models import Token
from rest_framework.authtoken.views import ObtainAuthToken

from .models import Student, Department
from .serializers import (
    StudentSerializer,
    RegisterSerializer,
    DepartmentSerializer
)


class StudentViewSet(viewsets.ModelViewSet):
    serializer_class = StudentSerializer

    def get_queryset(self):
        queryset = Student.objects.select_related(
            'user', 'department'
        )

        if self.request.user.is_staff:
            return queryset.all()

        return queryset.filter(user=self.request.user)

    def get_permissions(self):
        if self.action in [
            'create', 'update', 'partial_update', 'destroy'
        ]:
            return [IsAdminUser()]

        return [IsAuthenticated()]

    @transaction.atomic
    def create(self, request, *args, **kwargs):
        name = request.data.get('name', '').strip()
        email = request.data.get('email', '').strip().lower()
        password = request.data.get('password', '')
        department_id = request.data.get('department')

        if not name or not email or not password or not department_id:
            return Response(
                {'detail': 'All fields are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if (
            User.objects.filter(username__iexact=email).exists()
            or User.objects.filter(email__iexact=email).exists()
        ):
            return Response(
                {'email': ['This email is already registered.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            department = Department.objects.get(pk=department_id)
        except (Department.DoesNotExist, ValueError, TypeError):
            return Response(
                {'department': ['Invalid department.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        student = Student.objects.create(
            user=user,
            department=department
        )

        return Response(
            StudentSerializer(student).data,
            status=status.HTTP_201_CREATED
        )

    @transaction.atomic
    def update(self, request, *args, **kwargs):
        student = self.get_object()

        name = request.data.get('name', '').strip()
        email = request.data.get('email', '').strip().lower()
        department_id = request.data.get('department')

        if not name or not email or not department_id:
            return Response(
                {'detail': 'Name, email and department are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not student.user:
            return Response(
                {'detail': 'Student has no linked user account.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if (
            User.objects.filter(email__iexact=email).exclude(
                pk=student.user.pk
            ).exists()
            or User.objects.filter(username__iexact=email).exclude(
                pk=student.user.pk
            ).exists()
        ):
            return Response(
                {'email': ['This email is already registered.']},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            department = Department.objects.get(pk=department_id)
        except (Department.DoesNotExist, ValueError, TypeError):
            return Response(
                {'department': ['Invalid department.']},
                status=status.HTTP_400_BAD_REQUEST
            )
        student.user.first_name = name
        student.user.email = email
        student.user.username = email
        student.user.save()

        student.department = department
        student.save()

        return Response(StudentSerializer(student).data)


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                'token': token.key,
                'message': 'Account created successfully'
            }, status=status.HTTP_201_CREATED)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class LoginView(ObtainAuthToken):
    permission_classes = [AllowAny]


class DepartmentListView(ListAPIView):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer
    permission_classes = [AllowAny]