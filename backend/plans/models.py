from django.db import models

class Plan(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    speed_mbps = models.IntegerField(help_text="Speed in Mbps")
    data_cap_gb = models.IntegerField(help_text="Data cap in GB (null for unlimited)", null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.speed_mbps} Mbps)"
