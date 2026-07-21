from django.db import models
from django.conf import settings
from plans.models import Plan

class Customer(models.Model):
    STATUS_CHOICES = (
        ('active', 'Active'),
        ('suspended', 'Suspended'),
        ('inactive', 'Inactive'),
    )

    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    address = models.TextField()
    phone_number = models.CharField(max_length=20)
    active_plan = models.ForeignKey(Plan, on_delete=models.SET_NULL, null=True, blank=True)
    connection_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='inactive')
    installed_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.get_full_name() or self.user.username} - {self.connection_status}"
