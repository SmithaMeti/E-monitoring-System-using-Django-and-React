from django.urls import path
from .import views


urlpatterns = [
    path("social/",views.SocialListCreate.as_view(), name="social-list"),
    path("social/delete/<int:pk>/",views.SocialDelete.as_view(), name="delete-social"),
    path("social/admin/", views.AdminSocialListView.as_view(),name="admin-social-list"),
    path("social/update-status/<int:pk>/",views.UpdateSocialStatus.as_view(),name="update-status"),
]