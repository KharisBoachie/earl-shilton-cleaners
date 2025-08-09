import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Alert,
  Paper,
} from '@mui/material';
import {
  TrendingUp,
  People,
  RateReview,
  BookOnline,
  AttachMoney,
  CheckCircle,
  Schedule,
  Cancel,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { dashboardAPI } from '../services/api';

interface DashboardStats {
  bookings: {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
    cancelled: number;
    recent: number;
  };
  reviews: {
    total: number;
    approved: number;
    pending: number;
    featured: number;
    recent: number;
    averageRating: number;
    totalRatings: number;
  };
  employees: {
    total: number;
    active: number;
  };
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await dashboardAPI.getOverview();
      setStats(response.data.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!stats) {
    return <Alert severity="info">No data available</Alert>;
  }

  const bookingData = [
    { name: 'Pending', value: stats.bookings.pending, color: '#FF9800' },
    { name: 'Confirmed', value: stats.bookings.confirmed, color: '#2196F3' },
    { name: 'Completed', value: stats.bookings.completed, color: '#4CAF50' },
    { name: 'Cancelled', value: stats.bookings.cancelled, color: '#F44336' },
  ];

  const monthlyData = [
    { month: 'Jan', bookings: 12, revenue: 2400 },
    { month: 'Feb', bookings: 19, revenue: 3800 },
    { month: 'Mar', bookings: 15, revenue: 3000 },
    { month: 'Apr', bookings: 22, revenue: 4400 },
    { month: 'May', bookings: 28, revenue: 5600 },
    { month: 'Jun', bookings: 25, revenue: 5000 },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard Overview
      </Typography>

      {/* Stats Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 3, mb: 4 }}>
        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <BookOnline color="primary" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Total Bookings
                </Typography>
                <Typography variant="h4">
                  {stats.bookings.total}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <People color="secondary" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Active Employees
                </Typography>
                <Typography variant="h4">
                  {stats.employees.active}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <RateReview color="success" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Average Rating
                </Typography>
                <Typography variant="h4">
                  {stats.reviews.averageRating.toFixed(1)}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Box display="flex" alignItems="center">
              <TrendingUp color="info" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Recent Bookings
                </Typography>
                <Typography variant="h4">
                  {stats.bookings.recent}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Charts Row */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 4 }}>
        {/* Booking Status Chart */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Booking Status Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bookingData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {bookingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Trends */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Monthly Booking Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="bookings" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Quick Stats */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Quick Statistics
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr 1fr 1fr' }, gap: 2 }}>
            <Box textAlign="center">
              <Schedule color="warning" sx={{ fontSize: 40 }} />
              <Typography variant="h6">{stats.bookings.pending}</Typography>
              <Typography variant="body2" color="textSecondary">Pending</Typography>
            </Box>
            <Box textAlign="center">
              <CheckCircle color="info" sx={{ fontSize: 40 }} />
              <Typography variant="h6">{stats.bookings.confirmed}</Typography>
              <Typography variant="body2" color="textSecondary">Confirmed</Typography>
            </Box>
            <Box textAlign="center">
              <AttachMoney color="success" sx={{ fontSize: 40 }} />
              <Typography variant="h6">{stats.bookings.completed}</Typography>
              <Typography variant="body2" color="textSecondary">Completed</Typography>
            </Box>
            <Box textAlign="center">
              <Cancel color="error" sx={{ fontSize: 40 }} />
              <Typography variant="h6">{stats.bookings.cancelled}</Typography>
              <Typography variant="body2" color="textSecondary">Cancelled</Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
