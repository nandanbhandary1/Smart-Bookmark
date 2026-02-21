from django.db import models

# Create your models here.

from django.db import models


class Bookmark(models.Model):
    title = models.CharField(max_length=255)
    url = models.URLField()

    def __str__(self):
        return self.title
