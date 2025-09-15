from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from workshop_app.models import Profile


class Command(BaseCommand):
    help = 'Create profile for admin user'

    def handle(self, *args, **options):
        # List all users
        self.stdout.write("All users in database:")
        for user in User.objects.all():
            self.stdout.write(f"  - {user.username} (id: {user.id}, superuser: {user.is_superuser})")
            
        # Try to find admin user by different methods
        admin_users = User.objects.filter(is_superuser=True)
        if admin_users.exists():
            for admin_user in admin_users:
                self.stdout.write(f"\nProcessing superuser: {admin_user.username}")
                
                # Check if profile already exists
                if hasattr(admin_user, 'profile'):
                    self.stdout.write(f'  Profile already exists for {admin_user.username}')
                else:
                    # Create a profile for the admin user
                    try:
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
                        self.stdout.write(
                            self.style.SUCCESS(f'Successfully created profile for {admin_user.username}')
                        )
                    except Exception as e:
                        self.stdout.write(
                            self.style.ERROR(f'Error creating profile for {admin_user.username}: {e}')
                        )
        else:
            self.stdout.write("No superuser found in database.")