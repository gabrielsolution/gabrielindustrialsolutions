from django.db import models


class Contact(models.Model):
    id = models.AutoField(primary_key=True)
    first_name = models.CharField(max_length=150)
    last_name = models.CharField(max_length=150)
    email = models.EmailField(max_length=255)
    phone = models.CharField(max_length=20, blank=True, null=True)
    company = models.CharField(max_length=255, blank=True, null=True)
    product_interest = models.CharField(max_length=255, blank=True, null=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'contacts'
        ordering = ['-id']

    def __str__(self):
        return f"{self.first_name} {self.last_name} - {self.product_interest or 'General'}"

    @property
    def full_name(self):
        return f"{self.first_name} {self.last_name}".strip()