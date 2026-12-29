from django.db import models


class ProductDetails(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=255)
    image = models.ImageField(upload_to='products/')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'product_details'
        ordering = ['id']

    def __str__(self):
        return self.name