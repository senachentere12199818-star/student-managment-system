from django.db import migrations


def add_departments(apps, schema_editor):
    Department = apps.get_model('students', 'Department')

    departments = [
        'Computer Science',
        'Software Engineering',
        'Electrical Engineering',
        'Mechanical Engineering',
    ]

    for name in departments:
        Department.objects.get_or_create(name=name)


class Migration(migrations.Migration):

    dependencies = [
        ('students', '0002_department_remove_student_course_and_more'),
    ]

    operations = [
        migrations.RunPython(add_departments),
    ]