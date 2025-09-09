// Authentication service functions
import api from '../index';
import { User } from './user';

export interface LoginRequest {
  username: string; // Changed from loginId to match backend
  password: string;
  user_type: 'buyer' | 'seller' | 'auctioneer' | 'admin'; // Made optional as backend doesn't require it
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string; // Changed from loginId to match backend
    user_type: 'buyer' | 'seller' | 'auctioneer' | 'admin'; // Will be mapped from user_type
    name?: string; // Will be mapped from username
    email?: string;
    approval_status?: string; // Backend provides this
  };
}

export interface RegisterRequest {
  user_type: 'buyer' | 'seller' | 'auctioneer';
  username: string; // Added username field
  email: string;
  password: string;
  // Buyer specific fields
  firstName?: string;
  lastName?: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  streetAddress?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  // Seller specific fields
  companyName?: string;
  businessType?: string;
  bankAccount?: string;
  taxId?: string;
  // Auctioneer specific fields
  fullName?: string;
  contactNumber: string;
  licenseNumber?: string;
  licenseIssueDate?: string;
  licenseDocument?: File;
}



export const authService = {
  // Login user
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await api.post('/auth/login/', credentials);
    
    // Map backend response to frontend format
    const backendData = response.data;
    return {
      token: backendData.token,
      user: {
        id: backendData.user.id.toString(),
        username: backendData.user.username,
        user_type: backendData.user.user_type as 'buyer' | 'seller' | 'auctioneer' | 'admin',
        name: backendData.user.username, // Use username as name
        email: backendData.user.email,
        approval_status: backendData.user.approval_status
      }
    };
  },

  

  // Register user
  async register(userData: RegisterRequest): Promise<{ message: string; user: unknown }> {
    const formData = new FormData();
    // Common fields
    formData.append('username', userData.username);
    formData.append('email', userData.email);
    formData.append('password', userData.password);
    formData.append('password_confirm', userData.password);
    formData.append('phone_number', userData.contactNumber);
    

    // Buyer required fields
    if (userData.user_type === 'buyer') {
      formData.append('first_name', userData.firstName || '');
      formData.append('last_name', userData.lastName || '');
      formData.append('date_of_birth', userData.dateOfBirth || '');
      formData.append('residence_address', userData.address || '');
      formData.append('street_address', userData.streetAddress || '');
      formData.append('city', userData.city || '');
      formData.append('state_province', userData.state || '');
      formData.append('zip_code', userData.zipCode || '');
      // formData.append('preferred_categories', '');
      // formData.append('budget_range', '');
    }

    // Seller required fields
    if (userData.user_type === 'seller') {
      formData.append('company_name', userData.companyName || '');
      formData.append('residence_address', userData.address || '');
      formData.append('street_address', userData.streetAddress || '');
      formData.append('city', userData.city || '');
      formData.append('state_province', userData.state || '');
      formData.append('zip_code', userData.zipCode || '');
      
      formData.append('business_type', userData.businessType || '');
      formData.append('tax_id', userData.taxId || ''); 
      formData.append('bank_account_number', userData.bankAccount || '');
    }

    // Auctioneer required fields
    if (userData.user_type === 'auctioneer') {
      formData.append('business_name', userData.fullName || '');
      formData.append('residence_address', userData.address || '');
      formData.append('street_address', userData.streetAddress || '');
      formData.append('city', userData.city || '');
      formData.append('state_province', userData.state || '');
      formData.append('zip_code', userData.zipCode || '');
      formData.append('bank_account_number', userData.bankAccount || '');
      formData.append('license_number', userData.licenseNumber || '');
      formData.append('license_issue_date', userData.licenseIssueDate || '');
      //formData.append('license_document', userData.licenseDocument || '');
      
      if (userData.licenseDocument instanceof File) {
        formData.append('license_document', userData.licenseDocument);
      }
      
      
      
    }

    // Use correct endpoint
    let endpoint = '/auth/register/buyer/';
    if (userData.user_type === 'seller') endpoint = '/auth/register/seller/';
    if (userData.user_type === 'auctioneer') endpoint = '/auth/register/auctioneer/';

    const response = await api.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Logout user
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout/');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local storage regardless of API call success
      if (typeof window !== 'undefined') {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
      }
    }
  },

  

  // Get current user profile
  async getProfile(): Promise<unknown> {
    const response = await api.get('/auth/profile/');
    return response.data;
  },

  // Refresh token
  async refreshToken(): Promise<{ token: string }> {
    const response = await api.post('/auth/refresh/');
    return response.data;
  },
};
