from django.contrib import admin
from django.urls import path
from map_app import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', views.home, name='home'),
    path('api/safety-data/', views.get_safety_data, name='safety_data'), 
]