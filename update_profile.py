from django.contrib.auth.models import User
from workshop_app.models import Profile

# Update the superuser profile to be verified
try:
    user = User.objects.get(username='tuflinuxbeast')
    profile = user.profile
    profile.is_email_verified = True
    profile.save()
    print(f'Updated profile for {user.username}: email_verified = {profile.is_email_verified}')
except Exception as e:
    print(f'Error: {e}')