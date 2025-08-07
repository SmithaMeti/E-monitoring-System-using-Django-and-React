from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Social


class UserSerializers(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ["id","username","password"]
        extra_kwargs = {"password": {"write_only":True}}

    def create(self, validate_data):
        user = User.objects.create_user(**validate_data)
        return user
    


class Socialserializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField()

    class Meta:
        model = Social
        fields = ["id","title","description","category","severity","location","author","status","image"]
        extra_kwargs = {"author": {"read_only":True},
                        "status":{"read_only":False if User.is_staff else True}}

