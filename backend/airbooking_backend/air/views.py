from django.shortcuts import render

# Create your views here.
from air.models import User,Flight,Booking

from air.serializers import RegisterSerializer,FlightSerializer,BookingSerializer

from rest_framework.generics import CreateAPIView,ListCreateAPIView,RetrieveAPIView,UpdateAPIView,DestroyAPIView,ListAPIView

from rest_framework_simplejwt.authentication import JWTAuthentication

from rest_framework import permissions

from air.permissions import AdminOnly,OwnerOnly

from rest_framework.response import Response


class RegisterView(CreateAPIView):

    serializer_class=RegisterSerializer

# FLIGHT

class FlightListCreateView(ListCreateAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=FlightSerializer

    def get_queryset(self):
        return Flight.objects.filter(created_by=self.request.user)

    def perform_create(self, serializer):
        return serializer.save(created_by=self.request.user)


class FlightRetrieveView(RetrieveAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=FlightSerializer

    queryset=Flight.objects.all()

class FlightUpdateDeleteView(UpdateAPIView,DestroyAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[AdminOnly]

    serializer_class=FlightSerializer

    queryset=Flight.objects.all()


# BOOKING

class BookingListCreateView(ListCreateAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]
    
    serializer_class=BookingSerializer
    
    def get_queryset(self):
        return Booking.objects.filter(owner=self.request.user)
    
    def perform_create(self, serializer):
        return serializer.save(owner=self.request.user)

class BookingRetrieveView(RetrieveAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[permissions.IsAuthenticated]

    serializer_class=BookingSerializer

    queryset=Booking.objects.all()

class BookingUpdateDeleteView(UpdateAPIView,DestroyAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[OwnerOnly]

    serializer_class=BookingSerializer

    queryset=Booking.objects.all()


# ADMIN

class PendingUsersView(ListAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[AdminOnly]

    serializer_class=RegisterSerializer

    def get_queryset(self):
        return User.objects.filter(approval_status="pending")


class ApproveUsersView(CreateAPIView):

    authentication_classes=[JWTAuthentication]
    permission_classes=[AdminOnly]

    def post(self, request, pk):
        try:

            user=User.objects.get(id=pk)

            if user.approval_status  != "pending":
                return Response(
                    {"message":"User is not pending approval"},
                
                )

            user.approval_status = "approved"
            user.save()

        except User.DoesNotExist:

            return Response(
                {"message": "User approved successfully"},
                status=404
            )


class AdminFlightListView(ListAPIView):

    authentication_classes = [JWTAuthentication]
    permission_classes = [AdminOnly]

    queryset = Flight.objects.all()
    serializer_class = FlightSerializer   

        
    