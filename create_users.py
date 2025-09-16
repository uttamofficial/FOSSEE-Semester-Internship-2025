#!/usr/bin/env python3
import os
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'workshop_portal.settings')
django.setup()

from django.contrib.auth.models import User

# Create admin user
try:
    admin_user = User.objects.create_superuser(
        username='admin',
        email='admin@example.com',
        password='admin123'
    )
    print(f"✓ Admin user created successfully: {admin_user.username}")
except Exception as e:
    print(f"✗ Error creating admin user: {e}")

# Create instructor user
try:
    instructor_user = User.objects.create_user(
        username='instructor1',
        email='instructor1@example.com',
        password='testpass123'
    )
    instructor_user.is_staff = True  # Allow access to admin interface
    instructor_user.save()
    print(f"✓ Instructor user created successfully: {instructor_user.username}")
except Exception as e:
    print(f"✗ Error creating instructor user: {e}")

print("\nUsers created with the following credentials:")
print("Admin: username='admin', password='admin123'")
print("Instructor: username='instructor1', password='testpass123'")