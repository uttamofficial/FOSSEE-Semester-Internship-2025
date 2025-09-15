from django.urls import path, re_path
from django.contrib.auth.views import PasswordResetView, PasswordResetConfirmView,\
        PasswordResetDoneView, PasswordResetCompleteView, PasswordChangeView,\
        PasswordChangeDoneView

urlpatterns = [
    path('forgotpassword/', PasswordResetView.as_view(),
        name="password_reset"),
    re_path(r'^password_reset/(?P<uidb64>[0-9A-Za-z]+)-(?P<token>.+)/$',
        PasswordResetConfirmView.as_view(),
        name='password_reset_confirm'),
    path('password_reset/mail_sent/', PasswordResetDoneView.as_view(),
        name='password_reset_done'),
    path('password_reset/complete/', PasswordResetCompleteView.as_view(),
        name='password_reset_complete'),
    path('changepassword/', PasswordChangeView.as_view(),
        name='password_change'),
    path('password_change/done/', PasswordChangeDoneView.as_view(),
        name='password_change_done'),
]
