import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
  TextField,
  MenuItem,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import {
  Edit,
  Visibility,
  Assignment,
  AttachMoney,
  FilterList,
  CheckCircle,
  Cancel,
  Schedule,
  Person,
  Email,
  Phone,
  LocationOn,
  CalendarToday,
  AccessTime,
  Home,
  Business,
  Apartment,
  Star,
  StarBorder,
} from '@mui/icons-material';
import { bookingsAPI, authAPI } from '../services/api';

interface Booking {
  id: string;
  appointmentType: string;
  serviceType: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  postcode: string;
  preferredDate: string;
  preferredTime: string;
  propertyType: string;
  propertySize: string;
  bedrooms?: number;
  bathrooms?: number;
  urgency: string;
  status: string;
  quoteAmount?: number;
  quoteDetails?: string;
  scheduledDate?: string;
  completedDate?: string;
  rejectionReason?: string;
  assignedEmployee?: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: string;
}

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

const Bookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [actionType, setActionType] = useState<'approve' | 'reject' | 'assign' | 'quote'>('approve');
  const [actionLoading, setActionLoading] = useState(false);

  // Form states for actions
  const [scheduledDate, setScheduledDate] = useState('');
  const [quoteAmount, setQuoteAmount] = useState('');
  const [quoteDetails, setQuoteDetails] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('');

  useEffect(() => {
    fetchBookings();
    fetchEmployees();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await bookingsAPI.getAll();
      setBookings(response.data.data.bookings);
    } catch (err: any) {
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await authAPI.getEmployees();
      setEmployees(response.data.data.employees);
    } catch (err: any) {
      console.error('Failed to load employees:', err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'warning';
      case 'confirmed':
        return 'info';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const getPropertyIcon = (propertyType: string) => {
    switch (propertyType.toLowerCase()) {
      case 'house':
        return <Home />;
      case 'apartment':
        return <Apartment />;
      case 'office':
        return <Business />;
      default:
        return <Home />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const formatTime = (timeString: string) => {
    return timeString;
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setDialogOpen(true);
  };

  const handleAction = (booking: Booking, type: 'approve' | 'reject' | 'assign' | 'quote') => {
    setSelectedBooking(booking);
    setActionType(type);
    setActionDialogOpen(true);
    
    // Reset form values
    setScheduledDate('');
    setQuoteAmount('');
    setQuoteDetails('');
    setRejectionReason('');
    setSelectedEmployeeId('');
  };

  const handleActionSubmit = async () => {
    if (!selectedBooking) return;

    setActionLoading(true);
    try {
      switch (actionType) {
        case 'approve':
          await bookingsAPI.approve(selectedBooking.id, {
            scheduledDate: scheduledDate || undefined,
            quoteAmount: quoteAmount ? parseFloat(quoteAmount) : undefined,
            quoteDetails: quoteDetails || undefined,
          });
          break;
        case 'reject':
          if (!rejectionReason) {
            setError('Rejection reason is required');
            setActionLoading(false);
            return;
          }
          await bookingsAPI.reject(selectedBooking.id, { rejectionReason });
          break;
        case 'assign':
          if (!selectedEmployeeId) {
            setError('Please select an employee');
            setActionLoading(false);
            return;
          }
          await bookingsAPI.assignEmployee(selectedBooking.id, selectedEmployeeId);
          break;
        case 'quote':
          if (!quoteAmount || !quoteDetails) {
            setError('Quote amount and details are required');
            setActionLoading(false);
            return;
          }
          await bookingsAPI.addQuote(selectedBooking.id, {
            quoteAmount: parseFloat(quoteAmount),
            quoteDetails,
          });
          break;
      }
      
      await fetchBookings();
      setActionDialogOpen(false);
      setError('');
    } catch (err: any) {
      setError(err.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (statusFilter !== 'all' && booking.status.toLowerCase() !== statusFilter) return false;
    if (typeFilter !== 'all' && booking.appointmentType.toLowerCase() !== typeFilter) return false;
    return true;
  });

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

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Bookings Management
      </Typography>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <FilterList color="action" />
            <TextField
              select
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              sx={{ minWidth: 120 }}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="confirmed">Confirmed</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
              <MenuItem value="cancelled">Cancelled</MenuItem>
            </TextField>
            <TextField
              select
              label="Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              sx={{ minWidth: 120 }}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="phone_consultation">Phone Consultation</MenuItem>
              <MenuItem value="staff_visit">Staff Visit</MenuItem>
              <MenuItem value="office_visit">Office Visit</MenuItem>
            </TextField>
            <Typography variant="body2" color="textSecondary">
              {filteredBookings.length} bookings found
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Bookings Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Customer</TableCell>
              <TableCell>Service</TableCell>
              <TableCell>Property</TableCell>
              <TableCell>Preferred Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Quote</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <Box>
                    <Typography variant="subtitle2">{booking.name}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {booking.email}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {booking.phone}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="subtitle2">{booking.serviceType}</Typography>
                    <Chip 
                      label={booking.appointmentType.replace('_', ' ')} 
                      size="small" 
                      variant="outlined"
                    />
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {getPropertyIcon(booking.propertyType)}
                    <Box>
                      <Typography variant="body2">{booking.propertyType}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        {booking.propertySize}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Typography variant="body2">{formatDate(booking.preferredDate)}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {formatTime(booking.preferredTime)}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip 
                    label={booking.status} 
                    color={getStatusColor(booking.status) as any}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  {booking.quoteAmount ? (
                    <Typography variant="body2" color="success.main">
                      £{booking.quoteAmount}
                    </Typography>
                  ) : (
                    <Typography variant="body2" color="textSecondary">
                      No quote
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <IconButton 
                      size="small" 
                      onClick={() => handleViewBooking(booking)}
                      color="primary"
                    >
                      <Visibility />
                    </IconButton>
                    {booking.status === 'PENDING' && (
                      <>
                        <IconButton 
                          size="small" 
                          onClick={() => handleAction(booking, 'approve')}
                          color="success"
                        >
                          <CheckCircle />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          onClick={() => handleAction(booking, 'reject')}
                          color="error"
                        >
                          <Cancel />
                        </IconButton>
                      </>
                    )}
                    {booking.status === 'CONFIRMED' && (
                      <>
                        <IconButton 
                          size="small" 
                          onClick={() => handleAction(booking, 'assign')}
                          color="info"
                        >
                          <Assignment />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          onClick={() => handleAction(booking, 'quote')}
                          color="warning"
                        >
                          <AttachMoney />
                        </IconButton>
                      </>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Booking Details Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Booking Details</DialogTitle>
        <DialogContent>
          {selectedBooking && (
            <Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
                <Box>
                  <Typography variant="h6" gutterBottom>Customer Information</Typography>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><Person /></ListItemIcon>
                      <ListItemText primary="Name" secondary={selectedBooking.name} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><Email /></ListItemIcon>
                      <ListItemText primary="Email" secondary={selectedBooking.email} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><Phone /></ListItemIcon>
                      <ListItemText primary="Phone" secondary={selectedBooking.phone} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><LocationOn /></ListItemIcon>
                      <ListItemText 
                        primary="Address" 
                        secondary={`${selectedBooking.address}, ${selectedBooking.postcode}`} 
                      />
                    </ListItem>
                  </List>
                </Box>
                <Box>
                  <Typography variant="h6" gutterBottom>Service Details</Typography>
                  <List dense>
                    <ListItem>
                      <ListItemText primary="Service Type" secondary={selectedBooking.serviceType} />
                    </ListItem>
                    <ListItem>
                      <ListItemText primary="Appointment Type" secondary={selectedBooking.appointmentType.replace('_', ' ')} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CalendarToday /></ListItemIcon>
                      <ListItemText primary="Preferred Date" secondary={formatDate(selectedBooking.preferredDate)} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><AccessTime /></ListItemIcon>
                      <ListItemText primary="Preferred Time" secondary={formatTime(selectedBooking.preferredTime)} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon>{getPropertyIcon(selectedBooking.propertyType)}</ListItemIcon>
                      <ListItemText 
                        primary="Property" 
                        secondary={`${selectedBooking.propertyType} - ${selectedBooking.propertySize}`} 
                      />
                    </ListItem>
                    {selectedBooking.bedrooms && (
                      <ListItem>
                        <ListItemText primary="Bedrooms" secondary={selectedBooking.bedrooms} />
                      </ListItem>
                    )}
                    {selectedBooking.bathrooms && (
                      <ListItem>
                        <ListItemText primary="Bathrooms" secondary={selectedBooking.bathrooms} />
                      </ListItem>
                    )}
                  </List>
                </Box>
                <Box sx={{ gridColumn: { xs: '1', md: '1 / -1' } }}>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="h6" gutterBottom>Booking Status</Typography>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                    <Chip 
                      label={selectedBooking.status} 
                      color={getStatusColor(selectedBooking.status) as any}
                    />
                    <Typography variant="body2" color="textSecondary">
                      Created: {formatDate(selectedBooking.createdAt)}
                    </Typography>
                  </Box>
                  {selectedBooking.quoteAmount && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle1" color="success.main">
                        Quote: £{selectedBooking.quoteAmount}
                      </Typography>
                      {selectedBooking.quoteDetails && (
                        <Typography variant="body2" color="textSecondary">
                          {selectedBooking.quoteDetails}
                        </Typography>
                      )}
                    </Box>
                  )}
                  {selectedBooking.rejectionReason && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle1" color="error">
                        Rejection Reason:
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {selectedBooking.rejectionReason}
                      </Typography>
                    </Box>
                  )}
                  {selectedBooking.assignedEmployee && (
                    <Box>
                      <Typography variant="subtitle1">
                        Assigned Employee: {selectedBooking.assignedEmployee.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        {selectedBooking.assignedEmployee.email}
                      </Typography>
                    </Box>
                  )}
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Action Dialog */}
      <Dialog 
        open={actionDialogOpen} 
        onClose={() => setActionDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {actionType === 'approve' && 'Approve Booking'}
          {actionType === 'reject' && 'Reject Booking'}
          {actionType === 'assign' && 'Assign Employee'}
          {actionType === 'quote' && 'Add Quote'}
        </DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          
          {actionType === 'approve' && (
            <Box sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Scheduled Date"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Quote Amount (£)"
                type="number"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(e.target.value)}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Quote Details"
                multiline
                rows={3}
                value={quoteDetails}
                onChange={(e) => setQuoteDetails(e.target.value)}
              />
            </Box>
          )}

          {actionType === 'reject' && (
            <TextField
              fullWidth
              label="Rejection Reason"
              multiline
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              sx={{ mt: 2 }}
              required
            />
          )}

          {actionType === 'assign' && (
            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Select Employee</InputLabel>
              <Select
                value={selectedEmployeeId}
                onChange={(e) => setSelectedEmployeeId(e.target.value)}
                label="Select Employee"
              >
                {employees
                  .filter(emp => emp.isActive && emp.role === 'EMPLOYEE')
                  .map((employee) => (
                    <MenuItem key={employee.id} value={employee.id}>
                      {employee.name} ({employee.email})
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          )}

          {actionType === 'quote' && (
            <Box sx={{ mt: 2 }}>
              <TextField
                fullWidth
                label="Quote Amount (£)"
                type="number"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(e.target.value)}
                sx={{ mb: 2 }}
                required
              />
              <TextField
                fullWidth
                label="Quote Details"
                multiline
                rows={4}
                value={quoteDetails}
                onChange={(e) => setQuoteDetails(e.target.value)}
                required
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActionDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleActionSubmit}
            variant="contained"
            disabled={actionLoading}
            startIcon={actionLoading ? <CircularProgress size={20} /> : null}
          >
            {actionLoading ? 'Processing...' : 'Submit'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Bookings;
