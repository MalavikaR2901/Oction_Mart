"use client";

import React, { useState } from "react";
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";


      // Active Listing Card
      function ListingCard({ img, title, desc, currentBid, reversed }: any) {
        return (
          <Card className={`flex bg-[#232323] rounded-2xl overflow-hidden mb-6 ${reversed ? "flex-row-reverse" : ""}`}>
            <CardMedia
              component="img"
              image={img}
              alt={title}
              className="w-56 h-36 object-cover"
            />
            <CardContent className="flex flex-col justify-center flex-1">
              <Typography variant="h6" className="font-bold mb-1">
                {title}
              </Typography>
              <Typography variant="body2" className="text-gray-400 mb-3">
                {desc}
              </Typography>
              <div className="flex gap-3 items-center">
                <Button variant="contained" color="primary">Manage</Button>
                <Button variant="outlined" color="secondary">View Bids</Button>
              </div>
              <span className="text-yellow-300 font-semibold text-sm mt-2">
                Current Bid: {currentBid}
              </span>
            </CardContent>
          </Card>
        );
      }
      
      // Quick Stats Card
      function StatCard({ title, value, subtitle }: any) {
        return (
          <Card className="flex-1 bg-[#232323] rounded-2xl">
            <CardContent>
              <Typography className="font-bold text-purple-600 mb-1">{title}</Typography>
              <Typography className="text-2xl font-bold text-white">{value}</Typography>
              <Typography className="text-gray-400 text-sm mt-2">{subtitle}</Typography>
            </CardContent>
          </Card>
        );
      }
      
      // Recent Sale Card
      function SaleCard({ img, title, price, time }: any) {
        return (
          <Card className="flex-1 bg-[#232323] rounded-2xl overflow-hidden">
            <CardMedia
              component="img"
              image={img}
              alt={title}
              className="w-full h-32 object-cover"
            />
            <CardContent>
              <Typography className="font-bold text-base mb-1">{title}</Typography>
              <Typography className="text-gray-400 text-sm mb-2">Sold for {price}</Typography>
              <Typography className="text-purple-600 font-semibold text-sm">Completed {time}</Typography>
            </CardContent>
          </Card>
        );
      }









// Testimonial data
const testimonials = [
  {
    id: '1',
    quote: 'Oction Mart made selling my antique collection incredibly easy and profitable. Highly recommend!',
    name: 'Jane Doe',
    role: 'Antique Dealer'
  },
  {
    id: '2',
    quote: 'The platform is intuitive, and I love the reach it gives my small business. Excellent support too!',
    name: 'John Smith',
    role: 'Local Artisan'
  },
  {
    id: '3',
    quote: 'Listing was a breeze, and my items sold faster than I expected. A great experience overall!',
    name: 'Emily White',
    role: 'Collector'
  }
];

// Features data
const features = [
  {
    id: '1',
    title: 'Global Audience',
    description: 'Connect with thousands of buyers worldwide, expanding your market reach.'
  },
  {
    id: '2',
    title: 'Simple Listing Process',
    description: 'Our user-friendly interface makes listing your items quick and effortless.'
  },
  {
    id: '3',
    title: 'Secure & Transparent',
    description: 'Enjoy peace of mind with our secure payment processing and clear auction rules.'
  },
  {
    id: '4',
    title: 'Maximize Your Profit',
    description: 'Competitive bidding ensures you get the best possible price for your items.'
  }
];

export default function SellerLaunchPage() {
  const [profileOpen, setProfileOpen] = useState(false);
  const router = useRouter();
  
  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Navbar */}
      
      {/* Hero Section */}
      <section style={{ 
        padding: '6rem 1rem 4rem',
        backgroundColor: '#1a1a2e',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ 
            fontSize: '3.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1.5rem',
            lineHeight: '1.2'
          }}>
            Sell Your Items with Ease
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#d1d5db',
            marginBottom: '3rem',
            lineHeight: '1.6'
          }}>
            Reach a global audience of eager buyers and maximize your profits through our dynamic auction platform.
          </p>
          
          {/* Video/Image Placeholder */}
          <div style={{
            width: '100%',
            height: '300px',
            backgroundColor: '#374151',
            borderRadius: '0.75rem',
            marginBottom: '4rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9ca3af',
            fontSize: '1.125rem'
          }}>
            <img src="/wallpaper/sellerhero.jpg" alt="fruit" style={{ width: 700, height: 300, objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#2c2c4a'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            Why Choose Oction Mart to Sell?
          </h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            textAlign: 'center',
            marginBottom: '3rem',
            lineHeight: '1.6'
          }}>
            Our platform is designed to make selling simple, secure, and profitable. Benefit from our extensive buyer network and intuitive tools.
          </p>
          
          {/* Features Grid */}
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            {features.map((feature) => (
              <div key={feature.id} style={{
                backgroundColor: '#374151',
                borderRadius: '0.75rem',
                padding: '2rem',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.backgroundColor = '#4b5563';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = '#374151';
              }}
              >
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: 'white',
                  marginBottom: '1rem'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: '#d1d5db',
                  fontSize: '0.875rem',
                  lineHeight: '1.5'
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <div style={{ textAlign: 'center' }}>
            <Link 
              href="/seller-listing"
              style={{
                backgroundColor: '#8A2BE2',
                color: 'white',
                fontWeight: 'bold',
                padding: '1.25rem 3rem',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                display: 'inline-block',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#6A1EB2';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#8A2BE2';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Start Selling Now
            </Link>
          </div>
        </div>
      </section>







     {/* Main Content */}
     <main style={{ background: "#181818", color: "#fff", padding: 0, margin: 0, minHeight: 900 }}>
        {/* Active Listings */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1rem 0 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Active Listings</h2>
          {/* Card 1 */}
          <div style={{ display: "flex", background: "#232323", borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
            <img src="/products/product2.jpg" alt="car" style={{ width: 220, height: 140, objectFit: "cover" }} />
            <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Vintage Watch Collection</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Rare collection of vintage timepieces from the 1960s. Excellent condition.</div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button style={manageBtnStyle}>Manage</button>
                <button style={viewBtnStyle}>View Bids</button>
              </div>
              <span style={{ color: "#ffe066", fontWeight: 600, fontSize: 15, marginTop: 8 }}>Current Bid: $1,250</span>
            </div>
          </div>
          {/* Card 2 */}
          <div style={{ display: "flex", background: "#232323", borderRadius: 16, overflow: "hidden", marginBottom: 24 }}>
            <div style={{ flex: 1, padding: 20, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>Antique Furniture Set</div>
              <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Complete Victorian era furniture set. Mahogany wood, hand-carved details.</div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <button style={manageBtnStyle}>Manage</button>
                <button style={viewBtnStyle}>View Bids</button>
              </div>
              <span style={{ color: "#ffe066", fontWeight: 600, fontSize: 15, marginTop: 8 }}>Current Bid: $3,400</span>
            </div>
            <img src="/products/product3.webp" alt="furniture" style={{ width: 220, height: 140, objectFit: "cover" }} />
          </div>
        </section>

        {/* Quick Stats */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "1rem 1rem 0 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Quick Stats</h2>
          <div style={{ display: "flex", gap: 24, marginBottom: 32 }}>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4, color: "#8A2BE2" }}>Total Earnings</div>
              <div style={{ color: "#fff", fontSize: 24, fontWeight: 700 }}>$12,450</div>
              <div style={{ color: "#bbb", fontSize: 14, marginTop: 8 }}>This month</div>
            </div>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4, color: "#8A2BE2" }}>Active Listings</div>
              <div style={{ color: "#fff", fontSize: 24, fontWeight: 700 }}>8</div>
              <div style={{ color: "#bbb", fontSize: 14, marginTop: 8 }}>Currently running</div>
            </div>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 4, color: "#8A2BE2" }}>Total Bids</div>
              <div style={{ color: "#fff", fontSize: 24, fontWeight: 700 }}>156</div>
              <div style={{ color: "#bbb", fontSize: 14, marginTop: 8 }}>Across all listings</div>
            </div>
          </div>
        </section>

        {/* Recent Sales */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "1rem 1rem 2rem 1rem" }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 24 }}>Recent Sales</h2>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 0 }}>
              <img src="/products/III.png" alt="sold item" style={{ width: "100%", height: 120, objectFit: "cover" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Art Print Collection</div>
                <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Sold for $850</div>
                <div style={{ color: "#8A2BE2", fontWeight: 600 }}>Completed 2 days ago</div>
              </div>
            </div>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 0 }}>
              <img src="/products/wallp.jpg" alt="sold item" style={{ width: "100%", height: 120, objectFit: "cover" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Vintage Camera</div>
                <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Sold for $1,200</div>
                <div style={{ color: "#8A2BE2", fontWeight: 600 }}>Completed 5 days ago</div>
              </div>
            </div>
            <div style={{ flex: 1, background: "#232323", borderRadius: 16, overflow: "hidden", padding: 0 }}>
              <img src="/products/product1.jpg" alt="sold item" style={{ width: "100%", height: 120, objectFit: "cover" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Electronics Bundle</div>
                <div style={{ color: "#bbb", fontSize: 14, marginBottom: 10 }}>Sold for $650</div>
                <div style={{ color: "#8A2BE2", fontWeight: 600 }}>Completed 1 week ago</div>
              </div>
            </div>
          </div>
        </section>
      </main>





    
  


      {/* Testimonials Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#1a1a2e'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1rem',
            textAlign: 'center'
          }}>
            What Our Sellers Say
          </h2>
          
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} style={{
                backgroundColor: '#374151',
                borderRadius: '0.75rem',
                padding: '2rem',
                textAlign: 'center',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <p style={{
                  color: 'white',
                  fontSize: '1rem',
                  marginBottom: '1.5rem',
                  fontStyle: 'italic',
                  lineHeight: '1.6'
                }}>
                  "{testimonial.quote}"
                </p>
                <div>
                  <p style={{ 
                    color: 'white', 
                    fontWeight: 'bold', 
                    margin: '0 0 0.25rem 0',
                    fontSize: '1.125rem'
                  }}>
                    {testimonial.name}
                  </p>
                  <p style={{ 
                    color: '#d1d5db', 
                    fontSize: '0.875rem', 
                    margin: 0 
                  }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section style={{ 
        padding: '4rem 1rem',
        backgroundColor: '#2c2c4a',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '1.5rem'
          }}>
            Ready to Start Selling?
          </h2>
          <p style={{
            color: '#d1d5db',
            fontSize: '1.125rem',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Join thousands of successful sellers who trust Oction Mart to maximize their profits.
          </p>
          <Link 
            href="/sell"
            style={{
              backgroundColor: '#8A2BE2',
              color: 'white',
              fontWeight: 'bold',
              padding: '1.25rem 3rem',
              borderRadius: '0.5rem',
              fontSize: '1.125rem',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              display: 'inline-block',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#6A1EB2';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#8A2BE2';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            Start Selling Now
          </Link>
        </div>
      </section>
    </div>
  );
}
const navBtnStyle = {
  background: "none",
  border: "none",
  color: "white",
  fontSize: 16,
  cursor: "pointer",
  padding: "0.5rem 0.75rem",
  borderRadius: 6,
  transition: "background 0.2s",
  outline: "none",
};

const contactBtnStyle = {
  background: "#222",
  color: "#fff",
  border: "none",
  fontSize: 16,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.5rem 1.1rem",
  cursor: "pointer",
  marginLeft: 8,
};

const iconBtnStyle = {
  background: "none",
  border: "none",
  color: "inherit",
  fontSize: 22,
  cursor: "pointer",
  padding: 8,
  borderRadius: 6,
  transition: "background 0.2s",
  outline: "none",
};

const dropdownBtnStyle = {
  width: "100%",
  background: "transparent",
  border: "none",
  color: "#1976d2",
  fontSize: 16,
  transition: 'color 0.3s',
  padding: "0.75rem 1rem",
  textAlign: "center" as const,
  cursor: "pointer",
  outline: "none",
  textDecoration: "none",
  fontWeight: 500,
}; 

const startSellingBtnStyle = {
  background: "#8A2BE2",
  color: "#fff",
  border: "none",
  fontSize: 18,
  fontWeight: 600,
  borderRadius: 8,
  padding: "0.7rem 2.2rem",
  cursor: "pointer",
  marginTop: 8,
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
};

const manageBtnStyle = {
  background: "#8A2BE2",
  color: "#fff",
  border: "none",
  fontSize: 14,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.4rem 1.2rem",
  cursor: "pointer",
  marginTop: 4,
};

const viewBtnStyle = {
  background: "#fff",
  color: "#222",
  border: "none",
  fontSize: 14,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.4rem 1.2rem",
  cursor: "pointer",
  marginTop: 4,
};

const dashboardBtnStyle = {
  background: "#8A2BE2",
  color: "#fff",
  border: "none",
  fontSize: 16,
  fontWeight: 600,
  borderRadius: 6,
  padding: "0.5rem 1.5rem",
  cursor: "pointer",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
}; 


  