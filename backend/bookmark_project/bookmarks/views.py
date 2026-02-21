from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from .models import Bookmark
from .serializers import BookmarkSerializer


# Add & View All
class BookmarkListCreateView(generics.ListCreateAPIView):
    queryset = Bookmark.objects.all()
    serializer_class = BookmarkSerializer


# Update & Delete
class BookmarkDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Bookmark.objects.all()
    serializer_class = BookmarkSerializer
