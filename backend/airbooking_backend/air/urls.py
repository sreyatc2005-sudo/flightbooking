from django.urls import path

from air.views import RegisterView

from air.views import FlightListCreateView,FlightRetrieveView,FlightUpdateDeleteView

from air.views import BookingListCreateView,BookingRetrieveView,BookingUpdateDeleteView

from air.views import PendingUsersView,ApproveUsersView,AdminFlightListView

from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView

urlpatterns=[

    path("register/",RegisterView.as_view()),

    path("token/",TokenObtainPairView.as_view()),

    path("token/refresh/",TokenRefreshView.as_view()),

# FLIGHT

    path("flights/search/",FlightListCreateView.as_view()),

    path("flights/detail/<int:pk>/",FlightRetrieveView.as_view()),

    path("flights/<int:pk>/",FlightUpdateDeleteView.as_view()),

# BOOKING 

    path("booking/",BookingListCreateView.as_view()),
    
    path("booking/detail/<int:pk>/",BookingRetrieveView.as_view()),
    
    path("booking/<int:pk>/",BookingUpdateDeleteView.as_view()),


# ADMIN

    path("admin/users/pending/",PendingUsersView.as_view()),

    path("admin/users/<int:pk>/approve/",ApproveUsersView.as_view()),

    path("admin/flights/",AdminFlightListView.as_view()),


]