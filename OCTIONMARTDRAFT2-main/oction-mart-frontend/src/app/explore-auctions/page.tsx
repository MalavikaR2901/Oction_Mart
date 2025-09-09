'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auctionService, Auction } from '@/api/services/auctions';



// Fallback mock data for when backend is not available

const fallbackAuctions: Auction[] = [
  {
    id: '1',
    title: 'Android TV',
    description: 'Modern Android TV with smart features and high resolution display.',
    timeLeft: '4h 13m 24s',
    currentBid: '$450',
    imageUrl: '/products/product1.jpg',
    status: 'live',
    category: 'Electronics',
    endTime: '2024-02-15T18:00:00Z',
    participants: 12,
    bids: 8
  },
  {
    id: '2',
    title: 'Premium Sneakers',
    description: 'Premium quality sneakers with comfortable design and stylish look.',
    timeLeft: '2h 45m 12s',
    currentBid: '$120',
    imageUrl: '/products/product2.jpg',
    status: 'live',
    category: 'Fashion',
    endTime: '2024-02-16T20:00:00Z',
    participants: 8,
    bids: 5
  },
  {
    id: '3',
    title: 'Designer Handbag',
    description: 'Elegant quilted handbag with chain strap and premium materials.',
    timeLeft: '1d 3h 22m',
    currentBid: '$280',
    imageUrl: '/products/product3.webp',
    status: 'live',
    category: 'Fashion',
    endTime: '2024-02-15T16:00:00Z',
    participants: 15,
    bids: 12
  },
  {
    id: '4',
    title: 'Vintage Watch',
    description: 'Classic vintage watch in excellent condition.',
    timeLeft: '6h 8m 45s',
    currentBid: '$850',
    imageUrl: '/products/product1.jpg',
    status: 'live',
    category: 'Vintage',
    endTime: '2024-02-17T12:00:00Z',
    participants: 20,
    bids: 15
  },
  {
    id: '5',
    title: 'Gaming Console',
    description: 'Latest gaming console with controllers and games.',
    timeLeft: '12h 30m 15s',
    currentBid: '$320',
    imageUrl: '/products/product2.jpg',
    status: 'live',
    category: 'Electronics',
    endTime: '2024-02-18T10:00:00Z',
    participants: 25,
    bids: 18
  },
  {
    id: '6',
    title: 'Antique Vase',
    description: 'Beautiful antique vase from the 18th century.',
    timeLeft: '3h 55m 8s',
    currentBid: '$1,200',
    imageUrl: '/products/product3.webp',
    status: 'live',
    category: 'Vintage',
    endTime: '2024-02-16T14:00:00Z',
    participants: 10,
    bids: 7
  }
];

export default function ExploreAuctionsPage()  {        
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAuctionType, setSelectedAuctionType] = useState('live');
  const [showFilters, setShowFilters] = useState(false);
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const router = useRouter();

  const auctionTypes = [
    { id: 'live', label: 'LIVE AUCTION' },
    { id: 'upcoming', label: 'UPCOMING AUCTION' },
    { id: 'past', label: 'PAST AUCTION' }
  ];

  const categories = [
    'Electronics', 'Out Fit', 'Vintage', 'Vehicle', 'Others'
  ];

  useEffect(() => {
    fetchAuctions();
  }, [selectedAuctionType, searchQuery]);

  const fetchAuctions = async () => {
  try {
    setLoading(true);
    setError(null);
    setUsingFallback(false);
    
    const params: any = {
      status: selectedAuctionType as 'live' | 'upcoming' | 'ended',
      limit: 20
    };
    
    if (searchQuery) {
      params.search = searchQuery;
    }
    
    const response = await auctionService.getAuctions(params);

    // Ensure auctions is always an array
    setAuctions(Array.isArray(response.auctions) ? response.auctions : []);
  } catch (error: any) {
    console.error('Failed to fetch auctions:', error);
    
    if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
      setError('Backend server is not available. Showing demo data.');
      setUsingFallback(true);
      setAuctions(fallbackAuctions);
    } else {
      setError(error.response?.data?.message || 'Failed to load auctions');
      setAuctions([]);
    }
  } finally {
    setLoading(false);
  }
};


  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleAuctionTypeChange = (type: string) => {
    setSelectedAuctionType(type);
  };

  const handleViewAuction = (auctionId: string) => {
    router.push(`/product/${auctionId}`);
  };

  return (
    <section style={{ position: 'relative', padding: '4rem 1rem', overflow: 'hidden' }}>
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
            pointerEvents: 'none',
            opacity: 1
          }}
        >
          <source src="/wallpaper/9.mp4" type="video/mp4" />
        </video>
        {/* Overlay for readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(26,26,46,0.7)',
          zIndex: 1
        }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>

      {/* Demo Mode Message */}
      {usingFallback && (
        <div style={{
          backgroundColor: '#fef3c7',
          border: '1px solid #f59e0b',
          color: '#92400e',
          padding: '1rem',
          textAlign: 'center',
          fontSize: '0.875rem',
          marginBottom: '1rem',
          borderRadius: '0.5rem'
        }}>
          <strong>Demo Mode:</strong> Backend server is not available. Showing sample data for demonstration purposes.
        </div>
      )}

      {/* Main Content */}
      <main style={{ padding: '40px 30px' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            color: 'white',
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '15px'
          }}>
            Find Your Product
          </h1>
          <p style={{
            color: 'white',
            fontSize: '18px',
            opacity: 0.8,
            marginBottom: '30px'
          }}>
            Bid on unique items, from vintage collectibles to modern electronics, all from the comfort of your home
          </p>

          {/* Auction Type Buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '20px',
            marginBottom: '40px'
          }}>
            {auctionTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedAuctionType(type.id)}
                style={{
                  backgroundColor: selectedAuctionType === type.id ? '#4a5568' : '#2d3748',
                  color: 'white',
                  padding: '12px 24px',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  transition: 'background-color 0.3s'
                }}
              >
                {type.label}
              </button>
            ))}
          </div>

          {/* Search Section */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '15px',
            marginBottom: '50px'
          }}>
            <div style={{
              display: 'flex',
              gap: '10px',
              width: '100%',
              maxWidth: '600px'
            }}>
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={handleSearchChange}
                style={{
                  flex: 1,
                  padding: '15px 20px',
                  backgroundColor: '#e2e8f0',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  color: '#2d3748'
                }}
              />
              <button style={{
                backgroundColor: '#38a169',
                color: 'white',
                padding: '15px 30px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}>
                SEARCH
              </button>
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              style={{
                backgroundColor: '#805ad5',
                color: 'white',
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}
            >
              {showFilters ? 'HIDE FILTERS' : 'ADD FILTER'}
            </button>

            {/* Filter Options */}
            {showFilters && (
              <div style={{
                width: '100%',
                maxWidth: '800px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                padding: '25px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                marginTop: '10px'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginBottom: '20px'
                }}>
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      All Categories
                    </label>
                    <select style={{
                      width: '100%',
                      padding: '10px 15px',
                      backgroundColor: '#e2e8f0',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      color: '#2d3748'
                    }}>
                      <option value="">All Categories</option>
                      <option value="electronics">Electronics</option>
                      <option value="outfit">Out Fit</option>
                      <option value="vintage">Vintage</option>
                      <option value="vehicle">Vehicle</option>
                      <option value="others">Others</option>
                    </select>
                  </div>
                  
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      Min Price
                    </label>
                    <input
                      type="number"
                      placeholder="Min Price"
                      style={{
                        width: '100%',
                        padding: '10px 15px',
                        backgroundColor: '#e2e8f0',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#2d3748'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      Max Price
                    </label>
                    <input
                      type="number"
                      placeholder="Max Price"
                      style={{
                        width: '100%',
                        padding: '10px 15px',
                        backgroundColor: '#e2e8f0',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#2d3748'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      Location (City, State/Zip)
                    </label>
                    <input
                      type="text"
                      placeholder="Enter location"
                      style={{
                        width: '100%',
                        padding: '10px 15px',
                        backgroundColor: '#e2e8f0',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '14px',
                        color: '#2d3748'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      Avg. Rating
                    </label>
                    <select style={{
                      width: '100%',
                      padding: '10px 15px',
                      backgroundColor: '#e2e8f0',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      color: '#2d3748'
                    }}>
                      <option value="">Any Rating</option>
                      <option value="5">5 Stars</option>
                      <option value="4">4+ Stars</option>
                      <option value="3">3+ Stars</option>
                      <option value="2">2+ Stars</option>
                      <option value="1">1+ Stars</option>
                    </select>
                  </div>
                  
                  <div>
                    <label style={{ color: 'white', fontSize: '14px', marginBottom: '5px', display: 'block' }}>
                      All Time (Days)
                    </label>
                    <select style={{
                      width: '100%',
                      padding: '10px 15px',
                      backgroundColor: '#e2e8f0',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      color: '#2d3748'
                    }}>
                      <option value="">All Time</option>
                      <option value="1">Last 24 Hours</option>
                      <option value="7">Last 7 Days</option>
                      <option value="30">Last 30 Days</option>
                      <option value="90">Last 90 Days</option>
                      <option value="365">Last Year</option>
                    </select>
                  </div>
                </div>
                
                <div style={{ textAlign: 'center' }}>
                  <button style={{
                    backgroundColor: '#805ad5',
                    color: 'white',
                    padding: '12px 30px',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>
                    Apply Filter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Product Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '50px'
        }}>
          {loading ? (
            <p style={{ color: 'white', textAlign: 'center' }}>Loading auctions...</p>
          ) : error ? (
            <p style={{ color: 'white', textAlign: 'center' }}>{error}</p>
          ) : auctions.length === 0 ? (
            <p style={{ color: 'white', textAlign: 'center' }}>No auctions found matching your criteria.</p>
          ) : (
            auctions.map((auction) => (
              <div key={auction.id} style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                padding: '20px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                {/* Product Image Placeholder */}
                <div style={{
                  width: '100%',
                  height: '200px',
                  backgroundColor: '#1a1a1a',
                  borderRadius: '8px',
                  marginBottom: '15px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#666',
                  fontSize: '14px'
                }}>
                  Product Image
                </div>

                {/* Product Info */}
                <h3 style={{
                  color: 'white',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  marginBottom: '8px'
                }}>
                  {auction.title}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '14px',
                  marginBottom: '12px'
                }}>
                  {auction.description}
                </p>
                <p style={{
                  color: '#f56565',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  marginBottom: '15px'
                }}>
                  {auction.timeLeft}
                </p>

                {/* View Details Button */}
                <button
                  style={{
                    backgroundColor: '#38a169',
                    color: 'white',
                    padding: '10px 20px',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    width: '100%'
                  }}
                  onClick={() => handleViewAuction(auction.id)}
                >
                  VIEW DETAILS
                </button>
              </div>
            ))
          )}
        </div>

        {/* Category Buttons */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '15px'
        }}>
          <div style={{
            display: 'flex',
            gap: '15px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {categories.slice(0, 3).map((category) => (
              <button key={category} style={{
                backgroundColor: '#e2e8f0',
                color: '#2d3748',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {category}
              </button>
            ))}
          </div>
          <div style={{
            display: 'flex',
            gap: '15px',
            justifyContent: 'center'
          }}>
            {categories.slice(3).map((category) => (
              <button key={category} style={{
                backgroundColor: '#e2e8f0',
                color: '#2d3748',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {category}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
    </section>
  );

}
