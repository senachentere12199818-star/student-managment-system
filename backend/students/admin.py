from django.contrib import admin
from .models import Student, Department

admin.site.unregister(Student) if Student in admin.site._registry else None

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('id', 'user', 'department', 'created_at')
    actions = ['delete_selected']

admin.site.register(Department)