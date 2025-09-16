# Django Imports
from django.shortcuts import redirect
from django.urls import reverse
from django.conf import settings
from django.http import HttpResponseRedirect

# Local Imports
from cms.models import Page


def index(request):
    page = Page.objects.filter(title=settings.HOME_PAGE_TITLE)
    if page.exists():
        redirect_url = reverse("cms:home", args=[page.first().permalink])
    else:
        redirect_url = reverse("workshop_app:index")
    return redirect(redirect_url)


def admin_login_redirect(request):
    """Redirect admin login to main workshop login page"""
    next_url = request.GET.get('next', '/admin/')
    login_url = reverse('workshop_app:login')
    return HttpResponseRedirect(f"{login_url}?next={next_url}")
