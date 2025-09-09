"use client";
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Grid,
  Typography,
  ThemeProvider,
  createTheme,
  CssBaseline,
  Switch,
  AppBar,
  Toolbar,
  Avatar,
  Box,
  Button
} from "@mui/material";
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
} from "recharts";

const lightTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "#f3f4f6", // light gray background
    },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#121212", // dark background
    },
  },
});


interface Metric {
  label: string;
  value: string;
  gradient: string;
  subtext: string;
}

const metrics: Metric[] = [
  { label: "Total Bids Placed", value: "50", subtext: "in year 2025", gradient: "linear-gradient(to right, #3B82F6, #2563EB)"},
  { label: "Number of auctions won", value: "35", subtext: "+15% from last period", gradient: "linear-gradient(to right, #22C12B, #16A349)"},
  { label: "Total Spend", value: "₹1,00,000", subtext: "+15% from last period", gradient: "linear-gradient(to right, #22C12B, #16A349)" },
  { label: "Average Bid Value", value: "₹20,000", subtext: "+15% from last period", gradient: "linear-gradient(to right, #22C12B, #16A349)"},
  { label: "Active Bids", value: "10", subtext: "+15% from last period", gradient: "linear-gradient(to right, #22C12B, #16A349)"},
 ];

// Dummy chart data
const spendOverTime = [
  { month: "Jan", amountspend: 20000 },
  { month: "Feb", amountspend: 10000 },
  { month: "Mar", amountspend: 15000 },
  { month: "Apr", amountspend: 17000 },
  { month: "May", amountspend: 21000 },
];

const auctionsWonVsBidPlaced = [
  { buyername: "Alice", bidsplaced: 10,auctionswon: 5 },
  { buyername: "Bob", bidsplaced: 8,auctionswon: 4 },
  { buyername: "Carol", bidsplaced: 6,auctionswon: 3 },
 ];

const topBuyers = [
  { name: "Alice", spend: 10000 },
  { name: "Bob", spend: 8000 },
  { name: "Carol", spend: 6000 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

export default function AdminAnalytics() {
   const [darkMode, setDarkMode] = useState(false);
   const [user, setUser] = useState({ username: "Vivek", role: "Buyer" });

  useEffect(() => {
    // Fetch user from API if needed
    // fetch("/api/user").then(res => res.json()).then(data => setUser(data));
  }, []);
  return (
     <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <CssBaseline />
       {/* Dashboard Header */}
      <AppBar position="static" color="default" elevation={2}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
           <Typography variant="h6" component="div" fontWeight="bold">
            Welcome, {user.username} 👋 to {user.role} Dashboard 
          </Typography>
          
       {/* Right - User info + Theme Toggle */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography>{user.username}</Typography>
            <Avatar>{user.username.charAt(0)}</Avatar>
            <Switch
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              color="default"
            />
          </Box>
        </Toolbar>
      </AppBar>
      {/* Metrics Section */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        {metrics.map((metric, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
           <Box
        sx={{
          width: 300,
          background: metric.gradient,
          color: "#fff",
          borderRadius: 3,
          boxShadow: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: 150,
          transition: "transform 0.2s ease-in-out",
          cursor: "pointer",
          "&:hover": { transform: "scale(1.07)" },
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{metric.label}</Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 1 }}>{metric.value}</Typography>
        <Typography variant="body2" sx={{ mt: 0.5 }}>{metric.subtext}</Typography>
      </Box>
    </Grid>
  ))}
</Grid>
  {/* Charts Section */}
      <Grid container spacing={10} sx={{ mt: 5 }}>
        {/* Line Chart - User Growth */}
        <Grid item xs={15} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-4">Amount Spend over Time</Typography>
              <ResponsiveContainer width={260} height={300}>
                <LineChart data={spendOverTime}>
                  <Line type="monotone" dataKey="amountspend" stroke="#3B82F6" strokeWidth={2} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Bar Chart - Auctions */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-4">Auctions per Month</Typography>
              <ResponsiveContainer width={260} height={300}>
                <BarChart data={auctionsWonVsBidPlaced}>
                  <Bar dataKey="auctionswon" fill="#22C55E" />
                  <Bar dataKey="bidsplaced" fill="orange" />
                  <XAxis dataKey="buyername" />
                  <YAxis />
                  <Tooltip />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pie Chart - User Distribution */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" className="mb-4">Top Buyers</Typography>
              <ResponsiveContainer width={260} height={300}>
                <PieChart>
                  <Pie
                    data={topBuyers}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={55}
                    paddingAngle={5}
                    dataKey="spend"
                    label
                  >
                    {topBuyers.map((entry, index) => (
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
    </ThemeProvider>
  );
}
