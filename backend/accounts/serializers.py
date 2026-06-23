from django.contrib.auth import get_user_model  
from rest_framework import serializers  
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer  # type: ignore[reportMissingImports]

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    
    def validate(self, attrs):
        email = attrs.get('email')
        password = attrs.get('password')
        user = User.objects.filter(email=email).first()
        if user and user.check_password(password):
            return super().validate({'username': user.username, 'password': password})
        
        raise serializers.ValidationError('No account found with these credentials.')