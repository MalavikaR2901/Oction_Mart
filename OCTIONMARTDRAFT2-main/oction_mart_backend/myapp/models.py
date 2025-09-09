from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone
from django.conf import settings

class User(AbstractUser):
    USER_TYPE_CHOICES = [
        ('admin', 'Admin'),
        ('buyer', 'Buyer'),
        ('seller', 'Seller'),
        ('auctioneer', 'Auctioneer'),
    ]
    
    APPROVAL_STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]

    BUSINESS_TYPE_CHOICES = [
        ('retail', 'Retail'),
        ('wholesale', 'Wholesale'),
        ('manufacturing', 'Manufacturing'),
        ('services', 'Services'),
        ('other', 'Other'),
    ]
    
    # Basic info
   
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES)
    phone_number = models.CharField(max_length=15, blank=True)
    bank_account_number = models.CharField(max_length=30, blank=True)
    residence_address = models.CharField(max_length=255, blank=True)  
    street_address = models.CharField(max_length=255, blank=True)
    city = models.CharField(max_length=100, blank=True)
    state_province = models.CharField(max_length=100, blank=True)
    zip_code = models.CharField(max_length=20, blank=True)

    
    # Approval system
    approval_status = models.CharField(
        max_length=20, 
        choices=APPROVAL_STATUS_CHOICES, 
        default='pending'
    )
    approved_by = models.ForeignKey(
        'self', 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='approved_users'
    )
    approved_at = models.DateTimeField(null=True, blank=True)
    rejection_reason = models.TextField(blank=True)
    
    # Buyer specific fields
    date_of_birth = models.DateField(null=True, blank=True)
    # budget_range = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    preferred_categories = models.CharField(max_length=255, blank=True)  
    
    
    
    # Seller specific fields
    company_name = models.CharField(max_length=100, blank=True)
    tax_id = models.CharField(max_length=50, blank=True)
    
    business_type = models.CharField(max_length=50,choices=BUSINESS_TYPE_CHOICES, blank=True)  # e.g., 'Retail', 'Wholesale'
    
    # Auctioneer specific fields

    business_name = models.CharField(max_length=255, blank=True)  # Full Name/Business Name
    business_address = models.CharField(max_length=255, blank=True)
    license_number = models.CharField(max_length=50, blank=True)
    license_issue_date = models.DateField(null=True, blank=True)
    license_document = models.FileField(upload_to='license_docs/', null=True, blank=True)

    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    def _str_(self):
        return f"{self.username} ({self.get_user_type_display()}) - {self.get_approval_status_display()}"
    
    def approve(self, admin_user):
        """Approve the user"""
        self.approval_status = 'approved'
        self.approved_by = admin_user
        self.approved_at = timezone.now()
        self.is_active = True
        self.save()
    
    def reject(self, admin_user, reason=""):
        """Reject the user"""
        self.approval_status = 'rejected'
        self.approved_by = admin_user
        self.rejection_reason = reason
        self.is_active = False
        self.save()

    def save(self, *args, **kwargs):
    # If this is a superuser, force them to be admin and approved
        if self.is_superuser:
            self.user_type = 'admin'
            self.approval_status = 'approved'
        super().save(*args, **kwargs)









class AuctionItem(models.Model):
    seller = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'user_type': 'seller'})
    title = models.CharField(max_length=255)
    description = models.TextField()
    start_price = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    featured = models.BooleanField(default=False)
    approval_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('approved', 'Approved'),
            ('rejected', 'Rejected')
        ],
        default='pending'
    )
    assigned_auctioneer = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        limit_choices_to={'user_type': 'auctioneer', 'approval_status': 'approved'},
        related_name='assigned_items'
    )
    final_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    auction_end_time = models.DateTimeField(null=True, blank=True)
    is_auction_completed = models.BooleanField(default=False)

    def __str__(self):
        return self.title
# Example of a separate ItemImage model
class AuctionItemImage(models.Model):
    item = models.ForeignKey(AuctionItem, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='auction_item_images/')

    def __str__(self):
        return f"Image for {self.item.title}"










class Bid(models.Model):
    item = models.ForeignKey(AuctionItem, on_delete=models.CASCADE)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'user_type': 'buyer'})
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    timestamp = models.DateTimeField(auto_now_add=True)
    is_winner = models.BooleanField(default=False)

    approval_status = models.CharField(
        max_length=20,
        choices=[
            ('pending', 'Pending'),
            ('approved', 'Approved'),
            ('rejected', 'Rejected')
        ],
        default='pending'
    )

    approved_by = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_items'
    )
    approved_at = models.DateTimeField(null=True, blank=True)
    rejection_reason = models.TextField(null=True, blank=True)

    auction_start = models.DateTimeField(null=True, blank=True)
    auction_end = models.DateTimeField(null=True, blank=True)

    def _str_(self):
        return f"Bid {self.amount} on {self.item.title}"
class AuctionReport(models.Model):
    auction_item = models.ForeignKey(AuctionItem, on_delete=models.CASCADE)
    created_at = models.DateTimeField(default=timezone.now)
    winner = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='won_auctions')
    winning_bid = models.DecimalField(max_digits=10, decimal_places=2)
    seller = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='sold_auctions')
    auctioneer = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='auctioned_auctions')
    commission_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=10.00)
    commission_amount = models.DecimalField(max_digits=10, decimal_places=2)
    generated_at = models.DateTimeField(auto_now_add=True)

    def _str_(self):
        return f"Report for {self.auction_item.title}"
    


class Watchlist(models.Model):
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'user_type': 'buyer'})
    item = models.ForeignKey(AuctionItem, on_delete=models.CASCADE)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('buyer', 'item')


class Buyer(User):
    class Meta:
        proxy = True
        verbose_name = "Buyer"
        verbose_name_plural = "Buyers"

class Seller(User):
    class Meta:
        proxy = True
        verbose_name = "Seller"
        verbose_name_plural = "Sellers"

class Auctioneer(User):
    class Meta:
        proxy = True
        verbose_name = "Auctioneer"
        verbose_name_plural = "Auctioneers"
       