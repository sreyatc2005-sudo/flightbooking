from django.db import models

# Create your models here.
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):

    phone=models.CharField(max_length=15,unique=True)

    APPROVAL_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    approval_status = models.CharField(
        max_length=20,
        choices=APPROVAL_CHOICES,
        default='pending'
    )

    def __str__(self):
        return self.username
    
    


class Flight(models.Model):
    STATUS_CHOICES = [
        ("on_time", "On time"),
        ("delayed", "Delayed"),
        ("cancelled", "Cancelled"),
    ]
    flight_number = models.CharField(max_length=12, unique=True)

    airline = models.CharField(max_length=80)

    origin = models.CharField(max_length=100)

    destination = models.CharField(max_length=100)

    departure_time = models.TextField()

    arrival_time = models.TextField()

    price = models.DecimalField(max_digits=10, decimal_places=2)

    total_seats = models.PositiveIntegerField(default=60)

    available_seats = models.PositiveIntegerField(default=60)

    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="on_time")

    created_by=models.ForeignKey(User, on_delete=models.CASCADE, related_name="flights")

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["departure_time"]   # means Django automatically displays records in ascending order based on departure_time.

    def __str__(self):
        return f"{self.flight_number}: {self.origin} → {self.destination}"

    


class Booking(models.Model):
    PAYMENT_CHOICES = [("pending", "Pending"), ("paid", "Paid"), ("failed", "Failed")]

    BOOKING_CHOICES = [("confirmed", "Confirmed"), ("cancelled", "Cancelled")]

    booking_reference = models.CharField(max_length=12, unique=True, blank=True)

    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name="bookings")

    flight = models.ForeignKey(Flight, on_delete=models.PROTECT, related_name="bookings")

    seats = models.PositiveIntegerField(default=1)

    total_price = models.DecimalField(max_digits=10, decimal_places=2)

    payment_status = models.CharField(max_length=10, choices=PAYMENT_CHOICES, default="pending")

    booking_status = models.CharField(max_length=12, choices=BOOKING_CHOICES, default="confirmed")

    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.booking_reference:
            import uuid
            self.booking_reference = uuid.uuid4().hex[:10].upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.booking_reference
