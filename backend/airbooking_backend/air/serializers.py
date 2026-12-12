from rest_framework import serializers

from air.models import User,Flight,Booking

from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from rest_framework.exceptions import AuthenticationFailed

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model=User
        fields=["id","username","email","phone","password","approval_status"]
        read_only_fields=["id","approval_status"]
        
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class FlightSerializer(serializers.ModelSerializer):
    class Meta:
        model=Flight
        fields="__all__"
        read_only_fields=["id","created_at","created_by"]

class BookingSerializer(serializers.ModelSerializer):
    class Meta:
        model=Booking
        fields="__all__"
        read_only_fields=["id","owner","created_at","booking_reference"]







class ApprovedTokenSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        if self.user.approval_status != "approved" and not self.user.is_staff:
            raise AuthenticationFailed(f"Your account is {self.user.approval_status}. Please wait for admin approval.")
        data["user"] = {
            "id": self.user.id, "username": self.user.username,
            "email": self.user.email, "is_staff": self.user.is_staff,
            "approval_status": self.user.approval_status,
        }
        return data