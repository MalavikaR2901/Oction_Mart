// auctionItemService.ts
import api from '../index';

export interface Auctioneer {
  id: string;
  name: string;
}

export interface AuctionItem {
  id: string;
  title: string;
  description: string;
  // Removed category field to align with the frontend component
  images: string[]; // Corrected to an array of strings to match typical backend response
  seller: {
    id: string;
    name: string;
  };
  approval_status: 'pending' | 'approved' | 'rejected';
  submittedDate: string;
  start_price: number;
  
  assignedAuctioneer?: string;
}

export interface CreateAuctionItemRequest {
  title: string;
  description: string;
  // Removed category field to align with the frontend component
  start_price: number;
  
  images?: File[];
  assignedAuctioneer?: string;
}

export const auctionItemService = {
  // Get all auction items
  async getAuctionItems(params?: {
    category?: string;
    approval_status?: 'pending' | 'approved' | 'rejected';
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ items: AuctionItem[]; total: number; page: number; limit: number }> {
    const response = await api.get('/seller/items/', { params });
    return response.data;
  },

  // Get auction item by ID
  async getAuctionItem(id: string): Promise<AuctionItem> {
    const response = await api.get(`/seller/items/${id}/`);
    return response.data;
  },

  // Get a list of approved auctioneers
  async getApprovedAuctioneers(): Promise<Auctioneer[]> {
    const response = await api.get('/api/auctioneers/approved/');
    return response.data;
  },

  // Create new auction item
  async createAuctionItem(itemData: CreateAuctionItemRequest): Promise<AuctionItem> {
    const formData = new FormData();
    formData.append('title', itemData.title);
    formData.append('description', itemData.description);
    
    if (itemData.start_price) formData.append('start_price', itemData.start_price.toString());
    
    if (itemData.assignedAuctioneer) {
      formData.append('assignedAuctioneer', itemData.assignedAuctioneer);
    }
    
    if (itemData.images) {
      itemData.images.forEach((image) => {
        formData.append('images', image);
      });
    }

    const response = await api.post('/seller/items/add', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update auction item
  async updateAuctionItem(id: string, itemData: Partial<CreateAuctionItemRequest>): Promise<AuctionItem> {
    const response = await api.put(`/seller/items/${id}/`, itemData);
    return response.data;
  },

  // Delete auction item
  async deleteAuctionItem(id: string): Promise<void> {
    await api.delete(`/seller/items/${id}/`);
  },

  // Get auction items by seller
  async getSellerAuctionItems(sellerId: string): Promise<AuctionItem[]> {
    const response = await api.get(`/seller/items/${sellerId}/`);
    return response.data;
  },

  // Approve/reject auction item (admin/auctioneer only)
  async updateAuctionItemStatus(id: string, approval_status: 'approved' | 'rejected', reason?: string): Promise<AuctionItem> {
    const response = await api.patch(`/seller/items/${id}/status/`, { status, reason });
    return response.data;
  },
};