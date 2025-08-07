from django.shortcuts import render
from rest_framework import generics, status
from django.contrib.auth.models import User
from rest_framework.response import Response
from .serializers import UserSerializers, Socialserializer
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from .models import Social
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


# Create your views here.


class CreateUserView(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializers
    permission_classes = [AllowAny]

    def perform_create(self,seriliazer):
        user = seriliazer.save()
        



class SocialListCreate(generics.ListCreateAPIView):
    serializer_class = Socialserializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Social.objects.all().order_by('-created_at')
        return Social.objects.filter(author=user).order_by('-created_at')
    
    def perform_create(self, serializer):
        if serializer.is_valid():
            serializer.save(author = self.request.user)
        else:
            print(serializer.errors)


class SocialDelete(generics.DestroyAPIView):
    serializer_class = Socialserializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        return Social.objects.filter(author=user).order_by('-created_at')
    

class UpdateSocialStatus(generics.UpdateAPIView):
    serializer_class = Socialserializer
    permission_classes = [IsAuthenticated, IsAdminUser]
    queryset = Social.objects.all().order_by('-created_at')

    def patch(self,request,*args,**kwargs):
        instance = self.get_object()
        new_status = request.data.get("status")

        
        if new_status not in dict(Social.Status.choices).keys():
            return Response(
                {"error": "INvalid status"},
                status = status.HTTP_400_BAD_REQUEST
            )
        instance.status = new_status
        instance.save()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)



class AdminSocialListView(generics.ListAPIView):
    serializer_class = Socialserializer
    permission_classes = [IsAuthenticated, IsAdminUser]
    queryset = Social.objects.all().order_by('-created_at')




class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls,user):
        token = super().get_token(user)
        token["is_staff"] = user.is_staff
        return token
    

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer