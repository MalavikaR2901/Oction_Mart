// Auction service functions
import api from '../index';

export interface Auction {
  id: string;
  title: string;
  description: string;
  start_price: string;          // matches Django's start_price
  currentBid?: string;
  timeLeft?: string;
  image?: string;               // Django ImageField returns URL
  status?: 'live' | 'upcoming' | 'ended';
  category?: string;
  endTime?: string;
  participants?: number;
  bids?: number;
  approval_status: 'pending' | 'approved' | 'rejected';

  seller?: {
    id: string;
    username: string;
  };

  assigned_auctioneer?: {       // ✅ matches backend field
    id: string;
    username: string;
  };
}

export interface CreateAuctionRequest {
  title: string;
  description: string;
  start_price: number;          // ✅ backend expects this
  endTime?: string;             // optional
  category?: string;
  assigned_auctioneer: string;  // ✅ must send auctioneer id
  image?: File;                 // single image upload
}

export interface BidRequest {
  auctionId: string;
  amount: number;
}

export const auctionService = {
  // Get all auctions
  async getAuctions(params?: {
    status?: 'live' | 'upcoming' | 'ended';
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }): Promise<{ auctions: Auction[]; total: number; page: number; limit: number }> {
    const response = await api.get('/auctions/', { params });
    return response.data;
  },

  // Get auction by ID
  async getAuction(id: string): Promise<Auction> {
    const response = await api.get(`/auctions/${id}/`);
    return response.data;
  },

  // Create new auction item
  async createAuction(auctionData: CreateAuctionRequest): Promise<Auction> {
    const formData = new FormData();
    formData.append('title', auctionData.title);
    formData.append('description', auctionData.description);
    formData.append('start_price', auctionData.start_price.toString());
    if (auctionData.category) formData.append('category', auctionData.category);
    if (auctionData.endTime) formData.append('auction_end_time', auctionData.endTime);
    formData.append('assigned_auctioneer', auctionData.assigned_auctioneer);

    if (auctionData.image) {
      formData.append('image', auctionData.image);
    }

    const response = await api.post('/auctions/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Place a bid
  async placeBid(bidData: BidRequest): Promise<{ message: string; bid: any }> {
    const response = await api.post('/auctions/bid/', bidData);
    return response.data;
  },

  // Get auction bids
  async getAuctionBids(auctionId: string): Promise<any[]> {
    const response = await api.get(`/auctions/${auctionId}/bids/`);
    return response.data;
  },

  // Update auction
  async updateAuction(id: string, auctionData: Partial<CreateAuctionRequest>): Promise<Auction> {
    const formData = new FormData();
    if (auctionData.title) formData.append('title', auctionData.title);
    if (auctionData.description) formData.append('description', auctionData.description);
    if (auctionData.start_price) formData.append('start_price', auctionData.start_price.toString());
    if (auctionData.category) formData.append('category', auctionData.category);
    if (auctionData.endTime) formData.append('auction_end_time', auctionData.endTime);
    if (auctionData.assigned_auctioneer) formData.append('assigned_auctioneer', auctionData.assigned_auctioneer);
    if (auctionData.image) formData.append('image', auctionData.image);

    const response = await api.put(`/auctions/${id}/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Delete auction
  async deleteAuction(id: string): Promise<void> {
    await api.delete(`/auctions/${id}/`);
  },

  // Get featured auctions
  async getFeaturedAuctions(): Promise<Auction[]> {
    const response = await api.get('/auctions/featured/');
    return response.data;
  },

  // Get auctions by category
  async getAuctionsByCategory(category: string): Promise<Auction[]> {
    const response = await api.get(`/auctions/category/${category}/`);
    return response.data;
  },

  // ✅ Get approved auctioneers (for dropdown)
  async getApprovedAuctioneers(): Promise<{ id: string; username: string }[]> {
    const response = await api.get('/api/auctioneers/approved/');
    return response.data;
  },
};
