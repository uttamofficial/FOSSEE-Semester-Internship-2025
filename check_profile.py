from django.contrib.auth.models import User
from workshop_app.models import Profile

# Check the superuser profile
try:
    user = User.objects.get(username='tuflinuxbeast')
    print(f'User: {user.username}')
    print(f'Is superuser: {user.is_superuser}')
    print(f'Has profile: {hasattr(user, "profile")}')
    if hasattr(user, 'profile'):
        profile = user.profile
        print(f'Email verified: {profile.is_email_verified}')
        print(f'Profile details: {profile}')
    else:
        print('No profile found')
except User.DoesNotExist:
    print('User not found')