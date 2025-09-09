'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

// MUI Imports
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Modal,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  CartesianGrid
} from "recharts";

// Mock data remains the same
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'buyer', status: 'active', license: null, joinDate: '2024-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'seller', status: 'active', license: 'SL-001', joinDate: '2024-01-20' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'auctioneer', status: 'pending', license: 'AL-001', joinDate: '2024-01-25' },
  { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', role: 'buyer', status: 'suspended', license: null, joinDate: '2024-02-01' },
  { id: 5, name: 'David Brown', email: 'david@example.com', role: 'seller', status: 'active', license: 'SL-002', joinDate: '2024-02-05' },
];

const mockProducts = [
  { id: 1, name: 'Vintage Watch', seller: 'Jane Smith', auctioneer: 'Mike Johnson', status: 'pending', submittedDate: '2024-02-10' },
  { id: 2, name: 'Antique Vase', seller: 'David Brown', auctioneer: 'Mike Johnson', status: 'approved', submittedDate: '2024-02-08' },
  { id: 3, name: 'Modern Art Piece', seller: 'Jane Smith', auctioneer: null, status: 'rejected', submittedDate: '2024-02-12' },
];

const mockAuctions = [
  { id: 1, item: 'Vintage Watch', auctioneer: 'Mike Johnson', status: 'live', currentBid: '$1,200', endTime: '2024-02-15 18:00', participants: 15 },
  { id: 2, item: 'Antique Vase', auctioneer: 'Mike Johnson', status: 'upcoming', currentBid: '$800', endTime: '2024-02-16 20:00', participants: 8 },
  { id: 3, item: 'Modern Art Piece', auctioneer: 'Mike Johnson', status: 'ended', currentBid: '$2,500', endTime: '2024-02-14 16:00', participants: 22 },
];

const mockTransactions = [
  { id: 1, auction: 'Vintage Watch', buyer: 'John Doe', seller: 'Jane Smith', amount: '$1,200', status: 'completed', date: '2024-02-14' },
  { id: 2, auction: 'Modern Art Piece', buyer: 'Sarah Wilson', seller: 'Jane Smith', amount: '$2,500', status: 'pending', date: '2024-02-14' },
  { id: 3, auction: 'Antique Vase', buyer: 'John Doe', seller: 'David Brown', amount: '$800', status: 'processing', date: '2024-02-13' },
];

const mockActivityLogs = [
  { id: 1, user: 'John Doe', action: 'placed bid', details: 'Bid $1,200 on Vintage Watch', timestamp: '2024-02-14 15:30' },
  { id: 2, user: 'Mike Johnson', action: 'approved product', details: 'Approved Antique Vase for auction', timestamp: '2024-02-14 14:15' },
  { id: 3, user: 'Jane Smith', action: 'submitted product', details: 'Submitted Modern Art Piece for review', timestamp: '2024-02-14 13:45' },
  { id: 4, user: 'Admin', action: 'system update', details: 'Updated platform fees to 5%', timestamp: '2024-02-14 12:00' },
];


export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0); // Use index for MUI Tabs
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const stats = {
    totalUsers: 1250,
    activeAuctions: 8,
    totalRevenue: '$45,250',
    pendingApprovals: 12,
    completedAuctions: 156,
    totalTransactions: 234
  };

  const handleUserAction = (userId: number, action: string) => {
    console.log(`Performing ${action} on user ${userId}`);
    setShowUserModal(false);
  };

  const handleProductAction = (productId: number, action: string) => {
    console.log(`Performing ${action} on product ${productId}`);
    setShowProductModal(false);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  // Helper for inline styles (as requested, though not recommended for large scale)
  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'buyer': return { backgroundColor: '#DBEAFE', color: '#1E40AF' }; // blue-100, blue-800
      case 'seller': return { backgroundColor: '#D1FAE5', color: '#065F46' }; // green-100, green-800
      case 'auctioneer': return { backgroundColor: '#EBE0FF', color: '#6B21A8' }; // purple-100, purple-800
      default: return {};
    }
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'active': case 'approved': case 'completed': return { backgroundColor: '#D1FAE5', color: '#065F46' }; // green-100, green-800
      case 'pending': case 'processing': return { backgroundColor: '#FEF3C7', color: '#92400E' }; // yellow-100, yellow-800
      case 'suspended': case 'rejected': return { backgroundColor: '#FEE2E2', color: '#991B1B' }; // red-100, red-800
      default: return {};
    }
  };

  const userGrowth = [
  { month: "Jan", users: 200 },
  { month: "Feb", users: 400 },
  { month: "Mar", users: 650 },
  { month: "Apr", users: 900 },
  { month: "May", users: 1250 },
];

const auctionsPerMonth = [
  { month: "Jan", auctions: 20 },
  { month: "Feb", auctions: 35 },
  { month: "Mar", auctions: 50 },
  { month: "Apr", auctions: 25 },
  { month: "May", auctions: 26 },
];

const userDistribution = [
  { name: "Buyers", value: 892 },
  { name: "Sellers", value: 234 },
  { name: "Auctioneers", value: 45 },
];

const COLORS = ['#6366F1', '#22C55E', '#F59E0B'];
const renderOverview = () => (
    <Grid container spacing={3} mb={4}> {/* grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 */}
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{
          background: 'linear-gradient(to right, #3B82F6, #2563EB)', // from-blue-500 to-blue-600
          borderRadius: '0.5rem', // rounded-lg
          padding: '1.5rem', // p-6
          color: 'white', // text-white
        }}>
   <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Total Users</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.totalUsers}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>+12% from last month</Typography> {/* text-blue-100 */}
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ background: 'linear-gradient(to right, #22C55E, #16A34A)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Active Auctions</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.activeAuctions}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>Live now</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ background: 'linear-gradient(to right, #A855F7, #9333EA)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Total Revenue</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.totalRevenue}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>+8% from last month</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ background: 'linear-gradient(to right, #F59E0B, #D97706)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Pending Approvals</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.pendingApprovals}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>Requires attention</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ background: 'linear-gradient(to right, #EF4444, #DC2626)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Completed Auctions</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.completedAuctions}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>This month</Typography>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12} md={6} lg={4}>
        <Card sx={{ background: 'linear-gradient(to right, #6366F1, #4F46E5)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white' }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', marginBottom: '0.5rem' }}>Total Transactions</Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold' }}>{stats.totalTransactions}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>+15% from last month</Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderUserManagement = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}> {/* bg-white rounded-lg shadow-lg p-6 */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>User Management</Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: '#3B82F6', // bg-blue-500
            color: 'white',
            paddingX: '1rem', // px-4
            paddingY: '0.5rem', // py-2
            borderRadius: '0.5rem', // rounded-lg
            '&:hover': { backgroundColor: '#2563EB' }, // hover:bg-blue-600
            textTransform: 'none', // Prevent uppercase
          }}
        >
          Add New User
        </Button>
      </Box>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650, fontSize: '0.875rem', textAlign: 'left', color: '#6B7280' }}> {/* w-full text-sm text-left text-gray-500 */}
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}> {/* bg-gray-50 */}
            <TableRow>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>User</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Role</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Status</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>License</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Join Date</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockUsers.map((user) => (
              <TableRow
                key={user.id}
                sx={{
                  backgroundColor: 'white',
                  borderBottom: '1px solid #E5E7EB', // border-b
                  '&:hover': { backgroundColor: '#F9FAFB' }, // hover:bg-gray-50
                }}
              >
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: '#1F2937' }}>{user.name}</Typography>
                    <Typography variant="body2" sx={{ color: '#6B7280' }}>{user.email}</Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  {/* Inline CSS Example for badge (as requested for comparison) */}
                  <span style={{
                    paddingLeft: '0.5rem', // px-2
                    paddingRight: '0.5rem', // px-2
                    paddingTop: '0.25rem', // py-1
                    paddingBottom: '0.25rem', // py-1
                    borderRadius: '9999px', // rounded-full
                    fontSize: '0.75rem', // text-xs
                    fontWeight: 'medium',
                    ...getRoleBadgeStyle(user.role) // Dynamically set colors
                  }}>
                    {user.role}
                  </span>
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <span style={{
                    paddingLeft: '0.5rem',
                    paddingRight: '0.5rem',
                    paddingTop: '0.25rem',
                    paddingBottom: '0.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 'medium',
                    ...getStatusBadgeStyle(user.status)
                  }}>
                    {user.status}
                  </span>
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>
                  {user.license || '-'}
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{user.joinDate}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <Box sx={{ display: 'flex', gap: '0.5rem' }}> {/* flex space-x-2 */}
                    <Button
                      onClick={() => { setSelectedUser(user); setShowUserModal(true); }}
                      sx={{
                        color: '#2563EB', // text-blue-600
                        '&:hover': { color: '#1E40AF' }, // hover:text-blue-900
                        fontSize: '0.875rem', // text-sm
                        fontWeight: 'medium',
                        minWidth: 0, // Override MUI default minWidth
                        padding: 0, // Override default padding
                        textTransform: 'none',
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      sx={{
                        color: '#DC2626', // text-red-600
                        '&:hover': { color: '#991B1B' }, // hover:text-red-900
                        fontSize: '0.875rem', // text-sm
                        fontWeight: 'medium',
                        minWidth: 0,
                        padding: 0,
                        textTransform: 'none',
                      }}
                    >
                      Suspend
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );

  const renderProductApproval = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>Product Approval</Typography>
        <Box sx={{ display: 'flex', gap: '0.5rem' }}>
          <Button
            variant="contained"
            sx={{ backgroundColor: '#22C55E', '&:hover': { backgroundColor: '#16A34A' }, textTransform: 'none' }}
          >
            Approve All
          </Button>
          <Button
            variant="contained"
            sx={{ backgroundColor: '#EF4444', '&:hover': { backgroundColor: '#DC2626' }, textTransform: 'none' }}
          >
            Reject All
          </Button>
        </Box>
      </Box>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650, fontSize: '0.875rem', textAlign: 'left', color: '#6B7280' }}>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Product</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Seller</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Auctioneer</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Status</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Submitted</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockProducts.map((product) => (
              <TableRow
                key={product.id}
                sx={{
                  backgroundColor: 'white',
                  borderBottom: '1px solid #E5E7EB',
                  '&:hover': { backgroundColor: '#F9FAFB' },
                }}
              >
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', fontWeight: 'medium', color: '#1F2937' }}>{product.name}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{product.seller}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{product.auctioneer || '-'}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <span style={{
                    paddingLeft: '0.5rem',
                    paddingRight: '0.5rem',
                    paddingTop: '0.25rem',
                    paddingBottom: '0.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 'medium',
                    ...getStatusBadgeStyle(product.status)
                  }}>
                    {product.status}
                  </span>
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{product.submittedDate}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                    <Button
                      onClick={() => { setSelectedProduct(product); setShowProductModal(true); }}
                      sx={{ color: '#2563EB', '&:hover': { color: '#1E40AF' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}
                    >
                      Review
                    </Button>
                    <Button
                      sx={{ color: '#065F46', '&:hover': { color: '#047857' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}
                    >
                      Approve
                    </Button>
                    <Button
                      sx={{ color: '#DC2626', '&:hover': { color: '#991B1B' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}
                    >
                      Reject
                    </Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );

  const renderAuctionMonitoring = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>Auction Monitoring</Typography>
        <Button variant="contained" sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' }, textTransform: 'none' }}>
          View All Auctions
        </Button>
      </Box>

      <Grid container spacing={3}>
        {mockAuctions.map((auction) => (
          <Grid item xs={12} md={6} lg={4} key={auction.id}>
            <Card sx={{ border: '1px solid #E5E7EB', borderRadius: '0.5rem', padding: '1rem', '&:hover': { boxShadow: 6 }, transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937' }}>{auction.item}</Typography>
                <span style={{
                  paddingLeft: '0.5rem',
                  paddingRight: '0.5rem',
                  paddingTop: '0.25rem',
                  paddingBottom: '0.25rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 'medium',
                  backgroundColor:
                    auction.status === 'live' ? '#D1FAE5' :
                    auction.status === 'upcoming' ? '#DBEAFE' :
                    '#F3F4F6', // gray-100
                  color:
                    auction.status === 'live' ? '#065F46' :
                    auction.status === 'upcoming' ? '#1E40AF' :
                    '#374151', // gray-800
                }}>
                  {auction.status}
                </span>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.875rem', color: '#4B5563' }}>
                <Typography variant="body2"><span style={{ fontWeight: 'medium' }}>Auctioneer:</span> {auction.auctioneer}</Typography>
                <Typography variant="body2"><span style={{ fontWeight: 'medium' }}>Current Bid:</span> {auction.currentBid}</Typography>
                <Typography variant="body2"><span style={{ fontWeight: 'medium' }}>End Time:</span> {auction.endTime}</Typography>
                <Typography variant="body2"><span style={{ fontWeight: 'medium' }}>Participants:</span> {auction.participants}</Typography>
              </Box>
              <Box sx={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <Button sx={{ color: '#2563EB', '&:hover': { color: '#1E40AF' }, fontSize: '0.875rem', fontWeight: 'medium', textTransform: 'none' }}>Monitor</Button>
                <Button sx={{ color: '#065F46', '&:hover': { color: '#047857' }, fontSize: '0.875rem', fontWeight: 'medium', textTransform: 'none' }}>Extend</Button>
                <Button sx={{ color: '#DC2626', '&:hover': { color: '#991B1B' }, fontSize: '0.875rem', fontWeight: 'medium', textTransform: 'none' }}>Pause</Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );

  const renderTransactionValidation = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>Transaction Validation</Typography>
        <Button variant="contained" sx={{ backgroundColor: '#22C55E', '&:hover': { backgroundColor: '#16A34A' }, textTransform: 'none' }}>
          Validate All
        </Button>
      </Box>

      <TableContainer sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650, fontSize: '0.875rem', textAlign: 'left', color: '#6B7280' }}>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Transaction ID</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Auction</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Buyer</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Seller</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Amount</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Status</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Date</TableCell>
              <TableCell sx={{ paddingX: '1.5rem', paddingY: '0.75rem', fontSize: '0.75rem', color: '#374151', textTransform: 'uppercase' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockTransactions.map((transaction) => (
              <TableRow
                key={transaction.id}
                sx={{
                  backgroundColor: 'white',
                  borderBottom: '1px solid #E5E7EB',
                  '&:hover': { backgroundColor: '#F9FAFB' },
                }}
              >
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', fontWeight: 'medium', color: '#1F2937' }}>#{transaction.id}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{transaction.auction}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{transaction.buyer}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{transaction.seller}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', fontWeight: 'medium', color: '#1F2937' }}>{transaction.amount}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <span style={{
                    paddingLeft: '0.5rem',
                    paddingRight: '0.5rem',
                    paddingTop: '0.25rem',
                    paddingBottom: '0.25rem',
                    borderRadius: '9999px',
                    fontSize: '0.75rem',
                    fontWeight: 'medium',
                    ...getStatusBadgeStyle(transaction.status)
                  }}>
                    {transaction.status}
                  </span>
                </TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem', color: '#6B7280' }}>{transaction.date}</TableCell>
                <TableCell sx={{ paddingX: '1.5rem', paddingY: '1rem' }}>
                  <Box sx={{ display: 'flex', gap: '0.5rem' }}>
                    <Button sx={{ color: '#065F46', '&:hover': { color: '#047857' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}>Approve</Button>
                    <Button sx={{ color: '#DC2626', '&:hover': { color: '#991B1B' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}>Reject</Button>
                    <Button sx={{ color: '#2563EB', '&:hover': { color: '#1E40AF' }, fontSize: '0.875rem', fontWeight: 'medium', minWidth: 0, padding: 0, textTransform: 'none' }}>Details</Button>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );

  const renderActivityLogs = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>Activity Logs</Typography>
        <Box sx={{ display: 'flex', gap: '0.5rem' }}>
          <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
            <Select
              defaultValue="All Actions"
              sx={{ borderRadius: '0.5rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#D1D5DB' } }}
            >
              <MenuItem value="All Actions">All Actions</MenuItem>
              <MenuItem value="User Actions">User Actions</MenuItem>
              <MenuItem value="System Actions">System Actions</MenuItem>
              <MenuItem value="Admin Actions">Admin Actions</MenuItem>
            </Select>
          </FormControl>
          <Button variant="contained" sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' }, textTransform: 'none' }}>
            Export Logs
          </Button>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {mockActivityLogs.map((log) => (
          <Card key={log.id} sx={{ border: '1px solid #E5E7EB', borderRadius: '0.5rem', padding: '1rem', '&:hover': { backgroundColor: '#F9FAFB' }, transition: 'background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Typography variant="body1" sx={{ fontWeight: 'medium', color: '#1F2937' }}>{log.user}</Typography>
                  <Typography variant="body2" sx={{ color: '#6B7280' }}>•</Typography>
                  <Typography variant="body2" sx={{ color: '#6B7280' }}>{log.timestamp}</Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#4B5563' }}>{log.details}</Typography>
              </Box>
              <span style={{
                paddingLeft: '0.5rem',
                paddingRight: '0.5rem',
                paddingTop: '0.25rem',
                paddingBottom: '0.25rem',
                borderRadius: '9999px',
                fontSize: '0.75rem',
                fontWeight: 'medium',
                backgroundColor:
                  log.action.includes('bid') ? '#DBEAFE' :
                  log.action.includes('approve') ? '#D1FAE5' :
                  log.action.includes('submit') ? '#FEF3C7' :
                  '#EBE0FF', // purple-100
                color:
                  log.action.includes('bid') ? '#1E40AF' :
                  log.action.includes('approve') ? '#065F46' :
                  log.action.includes('submit') ? '#92400E' :
                  '#6B21A8', // purple-800
              }}>
                {log.action}
              </span>
            </Box>
          </Card>
        ))}
      </Box>
    </Paper>
  );

  const renderSystemSettings = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>System Settings</Typography>
        <Button
          onClick={() => setShowSettingsModal(true)}
          variant="contained"
          sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' }, textTransform: 'none' }}
        >
          Edit Settings
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937' }}>Platform Fees</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Buyer Fee</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>5%</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Seller Fee</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>3%</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Auctioneer Fee</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>2%</Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937' }}>License Fees</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Seller License</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>$500</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Auctioneer License</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>$1,000</Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937' }}>Auction Settings</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Minimum Bid Increment</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>$10</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Auto-Extend Time</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>5 minutes</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Maximum Auction Duration</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>7 days</Typography>
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937' }}>Security Settings</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Session Timeout</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>30 minutes</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Max Login Attempts</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>5</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', backgroundColor: '#F9FAFB', borderRadius: '0.5rem' }}>
                <Typography variant="body1" sx={{ color: '#374151' }}>Two-Factor Auth</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium', color: '#065F46' }}>Enabled</Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );

  const renderReports = () => (
    <Paper sx={{ borderRadius: '0.5rem', boxShadow: 3, padding: '1.5rem' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#1F2937' }}>Reports & Analytics</Typography>
        <Box sx={{ display: 'flex', gap: '0.5rem' }}>
          <FormControl variant="outlined" size="small" sx={{ minWidth: 120 }}>
            <Select
              defaultValue="Last 30 Days"
              sx={{ borderRadius: '0.5rem', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#D1D5DB' } }}
            >
              <MenuItem value="Last 30 Days">Last 30 Days</MenuItem>
              <MenuItem value="Last 90 Days">Last 90 Days</MenuItem>
              <MenuItem value="Last Year">Last Year</MenuItem>
              <MenuItem value="Custom Range">Custom Range</MenuItem>
            </Select>
          </FormControl>
          <Button variant="contained" sx={{ backgroundColor: '#22C55E', '&:hover': { backgroundColor: '#16A34A' }, textTransform: 'none' }}>
            Generate Report
          </Button>
        </Box>
      </Box>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ textAlign: 'center', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '0.5rem' }}>Revenue</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#065F46' }}>$45,250</Typography>
              <Typography variant="body2" sx={{ color: '#6B7280' }}>+12% from last period</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ textAlign: 'center', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '0.5rem' }}>Auctions</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#2563EB' }}>156</Typography>
              <Typography variant="body2" sx={{ color: '#6B7280' }}>+8% from last period</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ textAlign: 'center', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '0.5rem' }}>Users</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#6B21A8' }}>1,250</Typography>
              <Typography variant="body2" sx={{ color: '#6B7280' }}>+15% from last period</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <Card sx={{ textAlign: 'center', padding: '1rem', border: '1px solid #E5E7EB', borderRadius: '0.5rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '0.5rem' }}>Success Rate</Typography>
              <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#EA580C' }}>94%</Typography>
              <Typography variant="body2" sx={{ color: '#6B7280' }}>+2% from last period</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card sx={{ border: '1px solid #E5E7EB', borderRadius: '0.5rem', padding: '1rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '1rem' }}>Top Categories</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Electronics</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>35%</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Art & Collectibles</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>28%</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Jewelry</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>22%</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Vehicles</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>15%</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card sx={{ border: '1px solid #E5E7EB', borderRadius: '0.5rem', padding: '1rem' }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 'semibold', color: '#1F2937', marginBottom: '1rem' }}>User Activity</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Active Buyers</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>892</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Active Sellers</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>234</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>Active Auctioneers</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>45</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="body1" sx={{ color: '#374151' }}>New Registrations</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'medium' }}>67</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid container spacing={10} sx={{ mt: 5 }}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="mb-4">User Growth</Typography>
                    <ResponsiveContainer width={500} height={300}>
                      <LineChart data={userGrowth}>
                        <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="mb-4">Auctions per Month</Typography>
                    <ResponsiveContainer width={300} height={300}>
                      <BarChart data={auctionsPerMonth}>
                        <Bar dataKey="auctions" fill="#22C55E" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" className="mb-4">User Distribution</Typography>
                    <ResponsiveContainer width={300} height={300}>
                      <PieChart>
                        <Pie
                          data={userDistribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          innerRadius={55}
                          paddingAngle={5}
                          dataKey="value"
                          label
                        >
                          {userDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>
    </Paper>
  );


  // Common Modal Style
  const modalStyle = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: { xs: 300, sm: 400 },
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: '0.5rem',
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#F3F4F6' }}> {/* min-h-screen bg-gray-100 */}
      {/* Header */}
      <Box sx={{ backgroundColor: 'white', boxShadow: 1, borderBottom: '1px solid #E5E7EB' }}> {/* bg-white shadow-sm border-b */}
        <Box sx={{ maxWidth: '7xl', margin: 'auto', paddingX: { xs: 2, sm: 3, lg: 4 } }}> {/* max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingY: '1rem' }}> {/* flex justify-between items-center py-4 */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}> {/* flex items-center space-x-4 */}
              <Link href="/" passHref style={{ textDecoration: 'none' }}>
                <Typography variant="h5" component="span" sx={{ fontWeight: 'bold', color: '#1F2937' }}> {/* text-2xl font-bold text-gray-900 */}
                  Oction Mart
                </Typography>
              </Link>
              <Typography variant="body1" sx={{ color: '#6B7280' }}>Admin Dashboard</Typography> {/* text-gray-500 */}
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}> {/* flex items-center space-x-4 */}
              <Typography variant="body2" sx={{ color: '#6B7280' }}>Welcome, Admin</Typography> {/* text-sm text-gray-500 */}
              <Button sx={{ color: '#6B7280', '&:hover': { color: '#4B5563' }, minWidth: 0, padding: 0 }}> {/* text-gray-500 hover:text-gray-700 */}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-12" />
                </svg>
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Navigation Tabs */}
      <Box sx={{ backgroundColor: 'white', boxShadow: 1, borderBottom: '1px solid #E5E7EB' }}>
        <Box sx={{ maxWidth: '7xl', margin: 'auto', paddingX: { xs: 2, sm: 3, lg: 4 } }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            aria-label="Admin Dashboard Tabs"
            indicatorColor="primary"
            textColor="primary"
            sx={{ '& .MuiTabs-flexContainer': { gap: '2rem' } }} // space-x-8
          >
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'users', label: 'User Management' },
              { id: 'products', label: 'Product Approval' },
              { id: 'auctions', label: 'Auction Monitoring' },
              { id: 'transactions', label: 'Transaction Validation' },
              { id: 'reports', label: 'Reports & Analytics' },
              { id: 'settings', label: 'System Settings' },
              { id: 'logs', label: 'Activity Logs' }
            ].map((tab, index) => (
              <Tab
                key={tab.id}
                label={tab.label}
                sx={{
                  paddingY: '1rem', // py-4
                  paddingX: '0.25rem', // px-1
                  borderBottomWidth: '2px', // border-b-2
                  fontWeight: 'medium',
                  fontSize: '0.875rem', // text-sm
                  textTransform: 'none', // Prevent MUI default uppercase
                  color: activeTab === index ? '#2563EB' : '#6B7280', // text-blue-600 : text-gray-500
                  borderColor: activeTab === index ? '#3B82F6' : 'transparent', // border-blue-500 : border-transparent
                  '&:hover': {
                    color: '#4B5563', // hover:text-gray-700
                    borderColor: activeTab === index ? '#3B82F6' : '#D1D5DB', // hover:border-gray-300
                  },
                }}
              />
            ))}
          </Tabs>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ maxWidth: '7xl', margin: 'auto', paddingX: { xs: 2, sm: 3, lg: 4 }, paddingY: '2rem' }}> {/* max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 */}
        {activeTab === 0 && renderOverview()}
        {activeTab === 1 && renderUserManagement()}
        {activeTab === 2 && renderProductApproval()}
        {activeTab === 3 && renderAuctionMonitoring()}
        {activeTab === 4 && renderTransactionValidation()}
        {activeTab === 5 && renderReports()}
        {activeTab === 6 && renderSystemSettings()}
        {activeTab === 7 && renderActivityLogs()}
      </Box>

      {/* User Management Modal */}
      <Modal
        open={showUserModal && selectedUser !== null}
        onClose={() => setShowUserModal(false)}
        aria-labelledby="user-modal-title"
        aria-describedby="user-modal-description"
      >
        <Box sx={modalStyle}>
          <Typography id="user-modal-title" variant="h6" component="h2" sx={{ fontWeight: 'medium', color: '#1F2937', marginBottom: '1rem' }}>
            Edit User
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <TextField
              label="Name"
              defaultValue={selectedUser?.name || ''}
              variant="outlined"
              fullWidth
              size="small"
            />
            <TextField
              label="Email"
              defaultValue={selectedUser?.email || ''}
              variant="outlined"
              fullWidth
              size="small"
            />
            <FormControl fullWidth size="small">
              <InputLabel>Role</InputLabel>
              <Select
                defaultValue={selectedUser?.role || ''}
                label="Role"
              >
                <MenuItem value="buyer">Buyer</MenuItem>
                <MenuItem value="seller">Seller</MenuItem>
                <MenuItem value="auctioneer">Auctioneer</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                defaultValue={selectedUser?.status || ''}
                label="Status"
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="suspended">Suspended</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button
              onClick={() => setShowUserModal(false)}
              sx={{ color: '#6B7280', '&:hover': { color: '#4B5563' } }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleUserAction(selectedUser?.id, 'update')}
              variant="contained"
              sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' } }}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* Product Review Modal */}
      <Modal
        open={showProductModal && selectedProduct !== null}
        onClose={() => setShowProductModal(false)}
        aria-labelledby="product-modal-title"
        aria-describedby="product-modal-description"
      >
        <Box sx={modalStyle}>
          <Typography id="product-modal-title" variant="h6" component="h2" sx={{ fontWeight: 'medium', color: '#1F2937', marginBottom: '1rem' }}>
            Review Product
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <TextField
              label="Product Name"
              defaultValue={selectedProduct?.name || ''}
              variant="outlined"
              fullWidth
              size="small"
            />
            <TextField
              label="Seller"
              defaultValue={selectedProduct?.seller || ''}
              variant="outlined"
              fullWidth
              size="small"
            />
            <TextField
              label="Auctioneer"
              defaultValue={selectedProduct?.auctioneer || ''}
              variant="outlined"
              fullWidth
              size="small"
            />
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select
                defaultValue={selectedProduct?.status || ''}
                label="Status"
              >
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button
              onClick={() => setShowProductModal(false)}
              sx={{ color: '#6B7280', '&:hover': { color: '#4B5563' } }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => handleProductAction(selectedProduct?.id, 'update')}
              variant="contained"
              sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' } }}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </Modal>

      {/* System Settings Modal */}
      <Modal
        open={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        aria-labelledby="settings-modal-title"
        aria-describedby="settings-modal-description"
      >
        <Box sx={modalStyle}>
          <Typography id="settings-modal-title" variant="h6" component="h2" sx={{ fontWeight: 'medium', color: '#1F2937', marginBottom: '1rem' }}>
            System Settings
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <TextField label="Buyer Fee (%)" type="number" defaultValue="5" variant="outlined" fullWidth size="small" />
            <TextField label="Seller Fee (%)" type="number" defaultValue="3" variant="outlined" fullWidth size="small" />
            <TextField label="Auctioneer Fee (%)" type="number" defaultValue="2" variant="outlined" fullWidth size="small" />
            <TextField label="Seller License Fee ($)" type="number" defaultValue="500" variant="outlined" fullWidth size="small" />
            <TextField label="Auctioneer License Fee ($)" type="number" defaultValue="1000" variant="outlined" fullWidth size="small" />
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <Button
              onClick={() => setShowSettingsModal(false)}
              sx={{ color: '#6B7280', '&:hover': { color: '#4B5563' } }}
            >
              Cancel
            </Button>
            <Button
              onClick={() => setShowSettingsModal(false)}
              variant="contained"
              sx={{ backgroundColor: '#3B82F6', '&:hover': { backgroundColor: '#2563EB' } }}
            >
              Save Settings
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}