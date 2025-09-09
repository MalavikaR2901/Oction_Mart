from rest_framework import serializers
from django.contrib.auth import authenticate
from .models import User, AuctionItem, Bid, Watchlist


# ============================
# Registration Serializers
# ============================
class BuyerRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username', 'first_name', 'last_name', 'date_of_birth', 'phone_number',
            'residence_address', 'street_address', 'city', 'state_province', 'zip_code',
            'email', 'password', 'password_confirm'
        ]

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Passwords do not match"})
        return data

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        email = validated_data.get('email')
        validated_data['username'] = email.split('@')[0] if email else None

        user = User.objects.create_user(
            user_type='buyer',
            is_active=False,  # Pending admin approval
            **validated_data
        )
        user.set_password(password)
        user.save()
        return user


class SellerRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username', 'company_name', 'business_type',
            'bank_account_number', 'tax_id',
            'residence_address', 'street_address', 'city', 'state_province', 'zip_code',
            'phone_number', 'email', 'password', 'password_confirm',
        ]

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return data

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            user_type='seller',
            is_active=False,  # Pending approval
            **validated_data
        )
        user.set_password(password)
        user.save()
        return user


class AuctioneerRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            'username', 'business_name', 'phone_number',
            'bank_account_number', 'business_address',
            'street_address', 'residence_address',
            'company_name', 'email', 'password', 'password_confirm',
            'license_number', 'license_issue_date', 'license_document'
        ]

    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({"password_confirm": "Passwords do not match"})
        return data

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        password = validated_data.pop('password')
        email = validated_data.get('email')
        validated_data['username'] = email.split('@')[0] if email else None

        user = User.objects.create_user(
            user_type='auctioneer',
            is_active=False,  # Pending approval
            **validated_data
        )
        user.set_password(password)
        user.save()
        return user




class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField()
    
    def validate(self, data):
        username = data.get('username')
        password = data.get('password')
        
        if username and password:
            user = authenticate(username=username, password=password)
            
            if not user:
                raise serializers.ValidationError('Invalid credentials')
            
            if not user.is_active:
                if user.approval_status == 'pending':
                    raise serializers.ValidationError('Your account is pending approval')
                elif user.approval_status == 'rejected':
                    raise serializers.ValidationError('Your account has been rejected')
                else:
                    raise serializers.ValidationError('Account is inactive')
            
            data['user'] = user
        else:
            raise serializers.ValidationError('Must include username and password')
        
        return data

class UserProfileSerializer(serializers.ModelSerializer):
    approved_by_name = serializers.CharField(source='approved_by.username', read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'user_type', 'phone_number', 'address', 'approval_status',
            'approved_by_name', 'approved_at', 'rejection_reason',
            'preferred_categories', 'budget_range',  # Buyer fields
            'business_name', 'business_type', 'tax_id',  # Seller fields
            'license_number', 'license_issue_date', 'license_document','company_name',
            'created_at'
        ]
        read_only_fields = [
            'approval_status', 'approved_by_name', 'approved_at', 
            'rejection_reason', 'created_at'
        ]

class PendingUserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'user_type', 'phone_number', 'address', 'approval_status',
            'preferred_categories', 'budget_range',  # Buyer fields
            'business_name', 'business_type', 'tax_id',  # Seller fields
            'license_number','license_issue_date', 'license_document',  # Auctioneer fields
            'created_at'
        ]
        read_only_fields = ['approval_status', 'created_at']




class AuctionItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuctionItem
        fields = ['id', 'title', 'description', 'start_price', 'images', 'approval_status','featured', 'created_at']

class WatchlistSerializer(serializers.ModelSerializer):
    item = AuctionItemSerializer()
    
    class Meta:
        model = Watchlist
        fields = ['id', 'item', 'added_at']

class CreateWatchlistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Watchlist
        fields = ['item']

class BidSerializer(serializers.ModelSerializer):
    item_title = serializers.CharField(source='item.title', read_only=True)

    class Meta:
        model = Bid
        fields = ['id', 'item', 'item_title', 'amount', 'timestamp', 'is_winner']

class CreateBidSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bid
        fields = ['item', 'amount']

# ..serializers.py
# ..serializers.py

# In myapp/serializers.py
# myapp/serializers.py

from rest_framework import serializers
from .models import AuctionItem, User

class SellerAuctionItemSerializer(serializers.ModelSerializer):
    # This field correctly handles setting the assigned_auctioneer
    assigned_auctioneer = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(user_type='auctioneer', approval_status='approved'),
        required=True
    )

    # Add a SerializerMethodField to get the seller's username
    seller_username = serializers.SerializerMethodField()

    class Meta:
        model = AuctionItem
        fields = [
            'id', 'title', 'description', 'start_price', 'is_active',
            'assigned_auctioneer', 'created_at', 'seller_username' # Add the new field
        ]
        read_only_fields = ['id', 'created_at', 'is_active', 'seller_username']

    def get_seller_username(self, obj):
        # The 'obj' is the AuctionItem instance
        # Return the username from the related seller object
        if obj.seller:
            return obj.seller.username
        return None
#auctioneer
class AuctionItemApprovalSerializer(serializers.ModelSerializer):
    assigned_auctioneer_name = serializers.CharField(source='assigned_auctioneer.username', read_only=True)

    class Meta:
        model = AuctionItem
        fields = ['id', 'title', 'description', 'start_price', 'approval_status', 'rejection_reason', 'assigned_auctioneer_name']

class AuctionItemReviewSerializer(serializers.ModelSerializer):
    assigned_auctioneer_name = serializers.CharField(source='assigned_auctioneer.username', read_only=True)

    class Meta:
        model = AuctionItem
        fields = [
            'id', 'title', 'description', 'start_price',
            'approval_status', 'rejection_reason',
            'auction_start', 'auction_end',
            'assigned_auctioneer_name'
        ]
        read_only_fields = ['id', 'title', 'description', 'start_price', 'assigned_auctioneer_name']



class AuctionScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuctionItem
        fields = ['auction_start', 'auction_end']






class AuctioneerListSerializer(serializers.ModelSerializer):
    # Nice display label for your dropdown (business name > full name > username)
    display_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ("id", "username", "business_name", "first_name", "last_name", "display_name")

    def get_display_name(self, obj):
        full_name = (obj.get_full_name() or "").strip()
        return obj.business_name or (full_name if full_name else obj.username)