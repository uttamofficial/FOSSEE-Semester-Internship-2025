#!/usr/bin/env python3
import os
import sys
import django

# Add the project directory to the Python path
sys.path.append('/home/tuflinuxbeast/Downloads/workshop_booking-master')

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'workshop_portal.settings')
django.setup()

from django.contrib.auth.models import User
from workshop_app.models import Profile

def create_admin_profile():
    try:
        # Get the superuser
        admin_user = User.objects.get(username='admin')
        
        # Check if profile already exists
        if hasattr(admin_user, 'profile'):
            print(f'Profile already exists for admin user: {admin_user.profile}')
        else:
            # Create a profile for the admin user
            profile = Profile.objects.create(
                user=admin_user,
                title='Mr',
                institute='FOSSEE Admin Institute',
                department='computer engineering',
                phone_number='9999999999',
                position='coordinator',
                location='Mumbai',
                state='IN-MH',
                is_email_verified=True  # Admin user is automatically verified
            )
            print(f'Successfully created profile for admin user: {profile}')
            
    except User.DoesNotExist:
        print('Admin user not found. Please create a superuser first.')
    except Exception as e:
        print(f'Error creating profile: {e}')

if __name__ == '__main__':
    create_admin_profile()