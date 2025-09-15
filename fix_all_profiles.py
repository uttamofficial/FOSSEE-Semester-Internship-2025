from django.contrib.auth.models import User
from workshop_app.models import Profile

# Update both users' profiles
users_to_update = ['tuflinuxbeast', 'uttamofficial005']

for username in users_to_update:
    try:
        user = User.objects.get(username=username)
        print(f'\nUser: {user.username}')
        print(f'Is superuser: {user.is_superuser}')
        
        # Check if profile exists
        if hasattr(user, 'profile'):
            profile = user.profile
            profile.is_email_verified = True
            profile.save()
            print(f'Updated existing profile: email_verified = {profile.is_email_verified}')
        else:
            # Create profile if it doesn't exist
            profile = Profile.objects.create(
                user=user,
                title='Mr',
                institute='FOSSEE Institute',
                department='computer engineering',
                phone_number='9999999999',
                position='coordinator',
                location='Mumbai',
                state='IN-MH',
                is_email_verified=True
            )
            print(f'Created new profile: email_verified = {profile.is_email_verified}')
            
    except User.DoesNotExist:
        print(f'User {username} not found')
    except Exception as e:
        print(f'Error updating {username}: {e}')