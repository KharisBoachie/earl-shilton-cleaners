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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  CircularProgress,
  Alert,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Tabs,
  Tab,
  Badge,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AlertTitle,
  TablePagination,
  InputAdornment,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  Person,
  Email,
  Phone,
  Work,
  CheckCircle,
  Cancel,
  Block,
  Star,
  StarBorder,
  Schedule,
  Assignment,
  PhotoCamera,
  Security,
  School,
  Assessment,
  Warning,
  ExpandMore,
  CalendarToday,
  AccountBalance,
  CreditCard,
  Badge as BadgeIcon,
  DirectionsCar,
  Receipt,
  Business,
  Event,
  Notifications,
  CheckCircleOutline,
  ErrorOutline,
  PendingActions,
  Search,
  ViewList,
  ViewModule,
  Sort,
} from '@mui/icons-material';
import { authAPI } from '../services/api';

interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  phone?: string;
  // UK Address Fields
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  county?: string;
  postcode?: string;
  emergencyContact?: string;
  startDate?: string;
  hourlyRate?: number;
  specializations?: string[];
  
  // UK Standard Employee Fields
  profilePicture?: string;
  dateOfBirth?: string;
  nationalInsurance?: string;
  passportNumber?: string;
  drivingLicense?: string;
  bankAccount?: string;
  sortCode?: string;
  taxCode?: string;
  pensionScheme?: string;
  
  // DBS Information
  dbsNumber?: string;
  dbsIssueDate?: string;
  dbsExpiryDate?: string;
  dbsLevel?: string;
  dbsStatus?: string;
  
  // Employment Details
  employmentType?: string;
  contractStartDate?: string;
  contractEndDate?: string;
  probationEndDate?: string;
  noticePeriod?: string;
  
  // Training & Certifications
  trainingRecords?: string[];
  certifications?: string[];
  nextTrainingDate?: string;
  
  // Performance & Reviews
  performanceRating?: number;
  lastReviewDate?: string;
  nextReviewDate?: string;
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`employee-tabpanel-${index}`}
      aria-labelledby={`employee-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('EMPLOYEE');
  const [phone, setPhone] = useState('');
  // UK Address Fields
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [county, setCounty] = useState('');
  const [postcode, setPostcode] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [startDate, setStartDate] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [specializations, setSpecializations] = useState<string[]>([]);
  const [isActive, setIsActive] = useState(true);

  // UK Standard Employee Fields
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [nationalInsurance, setNationalInsurance] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [drivingLicense, setDrivingLicense] = useState('');
  const [bankAccount, setBankAccount] = useState('');
  const [sortCode, setSortCode] = useState('');
  const [taxCode, setTaxCode] = useState('');
  const [pensionScheme, setPensionScheme] = useState('');

  // DBS Information
  const [dbsNumber, setDbsNumber] = useState('');
  const [dbsIssueDate, setDbsIssueDate] = useState('');
  const [dbsExpiryDate, setDbsExpiryDate] = useState('');
  const [dbsLevel, setDbsLevel] = useState('');
  const [dbsStatus, setDbsStatus] = useState('Pending');

  // Employment Details
  const [employmentType, setEmploymentType] = useState('');
  const [contractStartDate, setContractStartDate] = useState('');
  const [contractEndDate, setContractEndDate] = useState('');
  const [probationEndDate, setProbationEndDate] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('');

  // Training & Certifications
  const [trainingRecords, setTrainingRecords] = useState<string[]>([]);
  const [certifications, setCertifications] = useState<string[]>([]);
  const [nextTrainingDate, setNextTrainingDate] = useState('');

  // Performance & Reviews
  const [performanceRating, setPerformanceRating] = useState('');
  const [lastReviewDate, setLastReviewDate] = useState('');
  const [nextReviewDate, setNextReviewDateState] = useState('');

  // Scalability & Filtering States
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [dbsStatusFilter, setDbsStatusFilter] = useState('all');
  const [employmentFilter, setEmploymentFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await authAPI.getEmployees();
      setEmployees(response.data.data.employees);
    } catch (err: any) {
      setError(err.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    resetForm();
    setDialogOpen(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    populateForm(employee);
    setDialogOpen(true);
  };

  const populateForm = (employee: Employee) => {
    setName(employee.name);
    setEmail(employee.email);
    setRole(employee.role);
    setPhone(employee.phone || '');
    // UK Address Fields
    setAddressLine1(employee.addressLine1 || '');
    setAddressLine2(employee.addressLine2 || '');
    setCity(employee.city || '');
    setCounty(employee.county || '');
    setPostcode(employee.postcode || '');
    setEmergencyContact(employee.emergencyContact || '');
    setStartDate(employee.startDate || '');
    setHourlyRate(employee.hourlyRate?.toString() || '');
    setSpecializations(employee.specializations || []);
    setIsActive(employee.isActive);
    setPassword(''); // Don't populate password for editing
    
    // UK Standard Employee Fields
    setDateOfBirth(employee.dateOfBirth || '');
    setNationalInsurance(employee.nationalInsurance || '');
    setPassportNumber(employee.passportNumber || '');
    setDrivingLicense(employee.drivingLicense || '');
    setBankAccount(employee.bankAccount || '');
    setSortCode(employee.sortCode || '');
    setTaxCode(employee.taxCode || '');
    setPensionScheme(employee.pensionScheme || '');
    
    // DBS Information
    setDbsNumber(employee.dbsNumber || '');
    setDbsIssueDate(employee.dbsIssueDate || '');
    setDbsExpiryDate(employee.dbsExpiryDate || '');
    setDbsLevel(employee.dbsLevel || '');
    setDbsStatus(employee.dbsStatus || 'Pending');
    
    // Employment Details
    setEmploymentType(employee.employmentType || '');
    setContractStartDate(employee.contractStartDate || '');
    setContractEndDate(employee.contractEndDate || '');
    setProbationEndDate(employee.probationEndDate || '');
    setNoticePeriod(employee.noticePeriod || '');
    
    // Training & Certifications
    setTrainingRecords(employee.trainingRecords || []);
    setCertifications(employee.certifications || []);
    setNextTrainingDate(employee.nextTrainingDate || '');
    
    // Performance & Reviews
    setPerformanceRating(employee.performanceRating?.toString() || '');
    setLastReviewDate(employee.lastReviewDate || '');
    setNextReviewDateState(employee.nextReviewDate || '');
    
    // Profile Picture
    if (employee.profilePicture) {
      setPreviewUrl(employee.profilePicture);
    }
  };

  const handleToggleStatus = async (employeeId: string, isActive: boolean) => {
    try {
      setActionLoading(true);
      await authAPI.updateEmployee(employeeId, { isActive });
      await fetchEmployees();
    } catch (err: any) {
      setError(err.message || 'Failed to update employee status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setRole('EMPLOYEE');
    setPhone('');
    // UK Address Fields
    setAddressLine1('');
    setAddressLine2('');
    setCity('');
    setCounty('');
    setPostcode('');
    setEmergencyContact('');
    setStartDate('');
    setHourlyRate('');
    setSpecializations([]);
    setIsActive(true);
    
    // UK Standard Employee Fields
    setDateOfBirth('');
    setNationalInsurance('');
    setPassportNumber('');
    setDrivingLicense('');
    setBankAccount('');
    setSortCode('');
    setTaxCode('');
    setPensionScheme('');
    
    // DBS Information
    setDbsNumber('');
    setDbsIssueDate('');
    setDbsExpiryDate('');
    setDbsLevel('');
    setDbsStatus('Pending');
    
    // Employment Details
    setEmploymentType('');
    setContractStartDate('');
    setContractEndDate('');
    setProbationEndDate('');
    setNoticePeriod('');
    
    // Training & Certifications
    setTrainingRecords([]);
    setCertifications([]);
    setNextTrainingDate('');
    
    // Performance & Reviews
    setPerformanceRating('');
    setLastReviewDate('');
    setNextReviewDateState('');
    
    // Profile Picture
    setSelectedFile(null);
    setPreviewUrl('');
  };

  const handleSubmit = async () => {
    if (!name || !email || (!selectedEmployee && !password)) {
      setError('Please fill in all required fields');
      return;
    }

    setActionLoading(true);
    try {
      const formData = {
        name,
        email,
        password: selectedEmployee ? undefined : password,
        role,
        isActive,
        phone,
        // UK Address Fields
        addressLine1,
        addressLine2,
        city,
        county,
        postcode,
        emergencyContact,
        startDate,
        hourlyRate: hourlyRate ? parseFloat(hourlyRate) : undefined,
        specializations,
        // UK Standard Employee Fields
        profilePicture: previewUrl,
        dateOfBirth,
        nationalInsurance,
        passportNumber,
        drivingLicense,
        bankAccount,
        sortCode,
        taxCode,
        pensionScheme,
        // DBS Information
        dbsNumber,
        dbsIssueDate,
        dbsExpiryDate,
        dbsLevel,
        dbsStatus,
        // Employment Details
        employmentType,
        contractStartDate,
        contractEndDate,
        probationEndDate,
        noticePeriod,
        // Training & Certifications
        trainingRecords,
        certifications,
        nextTrainingDate,
        // Performance & Reviews
        performanceRating: performanceRating ? parseFloat(performanceRating) : undefined,
        lastReviewDate,
        nextReviewDate: nextTrainingDate,
      };

      if (selectedEmployee) {
        // Update existing employee
        await authAPI.updateEmployee(selectedEmployee.id, formData);
      } else {
        // Create new employee
        await authAPI.createEmployee(formData);
      }
      
      await fetchEmployees();
      setDialogOpen(false);
      resetForm();
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to save employee');
    } finally {
      setActionLoading(false);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN':
        return 'error';
      case 'EMPLOYEE':
        return 'primary';
      default:
        return 'default';
    }
  };

  const getDbsStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'valid':
        return 'success';
      case 'expired':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  const getDbsStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'valid':
        return <CheckCircleOutline />;
      case 'expired':
        return <ErrorOutline />;
      case 'pending':
        return <PendingActions />;
      default:
        return <PendingActions />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const getSpecializationChips = (specializations: string[]) => {
    return specializations.map((spec, index) => (
      <Chip key={index} label={spec} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
    ));
  };

  const getDbsExpiryStatus = (expiryDate: string) => {
    if (!expiryDate) return { status: 'No DBS', color: 'default' };
    
    const expiry = new Date(expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) {
      return { status: 'Expired', color: 'error' };
    } else if (daysUntilExpiry <= 30) {
      return { status: `Expires in ${daysUntilExpiry} days`, color: 'warning' };
    } else {
      return { status: 'Valid', color: 'success' };
    }
  };

  const getEmployeesWithExpiringDbs = () => {
    return employees.filter(emp => {
      if (!emp.dbsExpiryDate) return false;
      const expiry = new Date(emp.dbsExpiryDate);
      const today = new Date();
      const daysUntilExpiry = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      return daysUntilExpiry <= 30 && daysUntilExpiry >= 0;
    });
  };

  const getEmployeesWithExpiredDbs = () => {
    return employees.filter(emp => {
      if (!emp.dbsExpiryDate) return false;
      const expiry = new Date(emp.dbsExpiryDate);
      const today = new Date();
      return expiry < today;
    });
  };

  // Enhanced filtering and sorting logic
  const filteredAndSortedEmployees = employees
    .filter((employee) => {
      // Search filter
      const matchesSearch = searchTerm === '' || 
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (employee.phone && employee.phone.includes(searchTerm));

      // Role filter
      const matchesRole = roleFilter === 'all' || employee.role === roleFilter;

      // DBS Status filter
      const matchesDbsStatus = dbsStatusFilter === 'all' || 
        (employee.dbsStatus && employee.dbsStatus.toLowerCase() === dbsStatusFilter.toLowerCase());

      // Employment filter
      const matchesEmployment = employmentFilter === 'all' || 
        (employee.employmentType && employee.employmentType.toLowerCase() === employmentFilter.toLowerCase());

      // Status filter
      const matchesStatus = employee.isActive;

      return matchesSearch && matchesRole && matchesDbsStatus && matchesEmployment && matchesStatus;
    })
    .sort((a, b) => {
      let aValue: any = a[sortBy as keyof Employee];
      let bValue: any = b[sortBy as keyof Employee];

      // Handle special cases
      if (sortBy === 'name') {
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
      } else if (sortBy === 'dbsExpiryDate') {
        aValue = a.dbsExpiryDate ? new Date(a.dbsExpiryDate).getTime() : 0;
        bValue = b.dbsExpiryDate ? new Date(b.dbsExpiryDate).getTime() : 0;
      } else if (sortBy === 'startDate') {
        aValue = a.startDate ? new Date(a.startDate).getTime() : 0;
        bValue = b.startDate ? new Date(b.startDate).getTime() : 0;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedEmployees.length / rowsPerPage);
  const paginatedEmployees = filteredAndSortedEmployees.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Employee Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAddEmployee}
        >
          Add Employee
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {/* DBS Alerts */}
      {getEmployeesWithExpiredDbs().length > 0 && (
        <Alert severity="error" sx={{ mb: 2 }}>
          <AlertTitle>DBS Expired</AlertTitle>
          {getEmployeesWithExpiredDbs().length} employee(s) have expired DBS certificates that need immediate attention.
        </Alert>
      )}
      
      {getEmployeesWithExpiringDbs().length > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          <AlertTitle>DBS Expiring Soon</AlertTitle>
          {getEmployeesWithExpiringDbs().length} employee(s) have DBS certificates expiring within 30 days.
        </Alert>
      )}

      {/* Enhanced Filtering & Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, alignItems: { xs: 'stretch', md: 'center' } }}>
            {/* Search Bar */}
            <TextField
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ flexGrow: 1, minWidth: 200 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
            
            {/* Filters */}
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Role</InputLabel>
              <Select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                label="Role"
              >
                <MenuItem value="all">All Roles</MenuItem>
                <MenuItem value="EMPLOYEE">Employee</MenuItem>
                <MenuItem value="ADMIN">Admin</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>DBS Status</InputLabel>
              <Select
                value={dbsStatusFilter}
                onChange={(e) => setDbsStatusFilter(e.target.value)}
                label="DBS Status"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="Valid">Valid</MenuItem>
                <MenuItem value="Expired">Expired</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Employment</InputLabel>
              <Select
                value={employmentFilter}
                onChange={(e) => setEmploymentFilter(e.target.value)}
                label="Employment"
              >
                <MenuItem value="all">All Types</MenuItem>
                <MenuItem value="Full-time">Full-time</MenuItem>
                <MenuItem value="Part-time">Part-time</MenuItem>
                <MenuItem value="Casual">Casual</MenuItem>
                <MenuItem value="Contract">Contract</MenuItem>
              </Select>
            </FormControl>

            {/* View Mode Toggle */}
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(e, newMode) => newMode && setViewMode(newMode)}
              size="small"
            >
              <ToggleButton value="table">
                <ViewList />
              </ToggleButton>
              <ToggleButton value="cards">
                <ViewModule />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </CardContent>
      </Card>

      {/* Employee Statistics */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 3, mb: 3 }}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Person color="primary" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Total Employees
                </Typography>
                <Typography variant="h4">
                  {employees.length}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <CheckCircle color="success" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Active Employees
                </Typography>
                <Typography variant="h4">
                  {employees.filter(emp => emp.isActive).length}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Security color="info" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  Valid DBS
                </Typography>
                <Typography variant="h4">
                  {employees.filter(emp => emp.dbsStatus === 'Valid').length}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Warning color="warning" sx={{ fontSize: 40, mr: 2 }} />
              <Box>
                <Typography color="textSecondary" gutterBottom>
                  DBS Issues
                </Typography>
                <Typography variant="h4">
                  {getEmployeesWithExpiredDbs().length + getEmployeesWithExpiringDbs().length}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Employees Table */}
      {viewMode === 'table' && (
        <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell 
                onClick={() => handleSort('name')}
                sx={{ cursor: 'pointer', '&:hover': { backgroundColor: 'action.hover' } }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Employee
                  {sortBy === 'name' && <Sort sx={{ fontSize: 16, transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none' }} />}
                </Box>
              </TableCell>
              <TableCell 
                onClick={() => handleSort('role')}
                sx={{ cursor: 'pointer', '&:hover': { backgroundColor: 'action.hover' } }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  Role
                  {sortBy === 'role' && <Sort sx={{ fontSize: 16, transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none' }} />}
                </Box>
              </TableCell>
              <TableCell>Contact</TableCell>
              <TableCell 
                onClick={() => handleSort('dbsExpiryDate')}
                sx={{ cursor: 'pointer', '&:hover': { backgroundColor: 'action.hover' } }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  DBS Status
                  {sortBy === 'dbsExpiryDate' && <Sort sx={{ fontSize: 16, transform: sortOrder === 'desc' ? 'rotate(180deg)' : 'none' }} />}
                </Box>
              </TableCell>
              <TableCell>Employment</TableCell>
              <TableCell>Performance</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedEmployees.map((employee) => {
              const dbsExpiryStatus = getDbsExpiryStatus(employee.dbsExpiryDate || '');
              return (
                <TableRow key={employee.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar 
                        sx={{ bgcolor: employee.isActive ? 'primary.main' : 'grey.500' }}
                        src={employee.profilePicture}
                      >
                        {employee.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2">{employee.name}</Typography>
                        <Typography variant="body2" color="textSecondary">
                          {employee.email}
                        </Typography>
                        {employee.startDate && (
                          <Typography variant="body2" color="textSecondary">
                            Started: {formatDate(employee.startDate)}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={employee.role} 
                      color={getRoleColor(employee.role) as any}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box>
                      {employee.phone && (
                        <Typography variant="body2">{employee.phone}</Typography>
                      )}
                      {employee.emergencyContact && (
                        <Typography variant="body2" color="textSecondary">
                          Emergency: {employee.emergencyContact}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {getDbsStatusIcon(employee.dbsStatus || 'Pending')}
                      <Box>
                        <Chip 
                          label={dbsExpiryStatus.status} 
                          color={dbsExpiryStatus.color as any}
                          size="small"
                        />
                        {employee.dbsExpiryDate && (
                          <Typography variant="body2" color="textSecondary">
                            {formatDate(employee.dbsExpiryDate)}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2">
                        {employee.employmentType || 'Not specified'}
                      </Typography>
                      {employee.hourlyRate && (
                        <Typography variant="body2" color="textSecondary">
                          £{employee.hourlyRate}/hr
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box>
                      {employee.performanceRating && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                          <Typography variant="body2">
                            {employee.performanceRating.toFixed(1)}
                          </Typography>
                        </Box>
                      )}
                      {employee.nextReviewDate && (
                        <Typography variant="body2" color="textSecondary">
                          Review: {formatDate(employee.nextReviewDate)}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={employee.isActive ? 'Active' : 'Inactive'} 
                      color={employee.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton 
                        size="small" 
                        onClick={() => handleEditEmployee(employee)}
                        color="primary"
                      >
                        <Edit />
                      </IconButton>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={employee.isActive}
                            onChange={(e) => handleToggleStatus(employee.id, e.target.checked)}
                            disabled={actionLoading}
                            size="small"
                          />
                        }
                        label=""
                      />
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      )}

      {/* Pagination */}
      {filteredAndSortedEmployees.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Typography variant="body2" color="textSecondary">
            Showing {((currentPage - 1) * rowsPerPage) + 1} to {Math.min(currentPage * rowsPerPage, filteredAndSortedEmployees.length)} of {filteredAndSortedEmployees.length} employees
          </Typography>
          <TablePagination
            component="div"
            count={filteredAndSortedEmployees.length}
            page={currentPage - 1}
            onPageChange={(e, newPage) => setCurrentPage(newPage + 1)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setCurrentPage(1);
            }}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </Box>
      )}

      {/* No Results Message */}
      {filteredAndSortedEmployees.length === 0 && (
        <Card sx={{ mt: 3, textAlign: 'center', py: 4 }}>
          <CardContent>
            <Typography variant="h6" color="textSecondary" gutterBottom>
              No employees found
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Try adjusting your search criteria or filters
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* Card View */}
      {viewMode === 'cards' && filteredAndSortedEmployees.length > 0 && (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3, mt: 3 }}>
          {paginatedEmployees.map((employee) => {
            const dbsExpiryStatus = getDbsExpiryStatus(employee.dbsExpiryDate || '');
            return (
              <Card key={employee.id} sx={{ position: 'relative' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar 
                      sx={{ bgcolor: employee.isActive ? 'primary.main' : 'grey.500' }}
                      src={employee.profilePicture}
                    >
                      {employee.name.charAt(0)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{employee.name}</Typography>
                      <Typography variant="body2" color="textSecondary">
                        {employee.email}
                      </Typography>
                    </Box>
                    <Chip 
                      label={employee.role} 
                      color={getRoleColor(employee.role) as any}
                      size="small"
                    />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
                    <Box>
                      <Typography variant="body2" color="textSecondary">Phone</Typography>
                      <Typography variant="body2">{employee.phone || 'Not provided'}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">Employment</Typography>
                      <Typography variant="body2">{employee.employmentType || 'Not specified'}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">DBS Status</Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {getDbsStatusIcon(employee.dbsStatus || 'Pending')}
                        <Chip 
                          label={dbsExpiryStatus.status} 
                          color={dbsExpiryStatus.color as any}
                          size="small"
                        />
                      </Box>
                    </Box>
                    <Box>
                      <Typography variant="body2" color="textSecondary">Rate</Typography>
                      <Typography variant="body2">
                        {employee.hourlyRate ? `£${employee.hourlyRate}/hr` : 'Not set'}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Chip 
                      label={employee.isActive ? 'Active' : 'Inactive'} 
                      color={employee.isActive ? 'success' : 'default'}
                      size="small"
                    />
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton 
                        size="small" 
                        onClick={() => handleEditEmployee(employee)}
                        color="primary"
                      >
                        <Edit />
                      </IconButton>
                      <Switch
                        checked={employee.isActive}
                        onChange={(e) => handleToggleStatus(employee.id, e.target.checked)}
                        disabled={actionLoading}
                        size="small"
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      {/* Employee Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>
          {selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
        </DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
            <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
              <Tab label="Basic Info" />
              <Tab label="UK Details" />
              <Tab label="DBS & Security" />
              <Tab label="Employment" />
              <Tab label="Training" />
            </Tabs>
          </Box>

          <TabPanel value={tabValue} index={0}>
            {/* Basic Information */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' }, textAlign: 'center', mb: 2 }}>
                <input
                  accept="image/*"
                  style={{ display: 'none' }}
                  id="profile-picture-upload"
                  type="file"
                  onChange={handleFileChange}
                />
                <label htmlFor="profile-picture-upload">
                  <Avatar
                    sx={{ 
                      width: 100, 
                      height: 100, 
                      mx: 'auto', 
                      mb: 1,
                      cursor: 'pointer',
                      bgcolor: previewUrl ? 'transparent' : 'primary.main'
                    }}
                    src={previewUrl}
                  >
                    {!previewUrl && <PhotoCamera />}
                  </Avatar>
                </label>
                <Button
                  variant="outlined"
                  component="span"
                  startIcon={<PhotoCamera />}
                >
                  Upload Profile Picture
                </Button>
              </Box>
              
              <TextField
                fullWidth
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {!selectedEmployee && (
                <TextField
                  fullWidth
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              )}
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  label="Role"
                >
                  <MenuItem value="EMPLOYEE">Employee</MenuItem>
                  <MenuItem value="ADMIN">Admin</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <TextField
                fullWidth
                label="Emergency Contact"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
              />
              <TextField
                fullWidth
                label="Address Line 1"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                placeholder="e.g., 123 High Street"
              />
              <TextField
                fullWidth
                label="Address Line 2"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                placeholder="e.g., Flat 4B"
              />
              <TextField
                fullWidth
                label="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Leicester"
              />
              <TextField
                fullWidth
                label="County"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                placeholder="e.g., Leicestershire"
              />
              <TextField
                fullWidth
                label="Postcode"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="e.g., LE9 1AA"
              />
              <TextField
                fullWidth
                label="Start Date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Hourly Rate (£)"
                type="number"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
              />
              <TextField
                fullWidth
                label="Specializations (comma-separated)"
                value={specializations.join(', ')}
                onChange={(e) => setSpecializations(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                placeholder="e.g., Deep Cleaning, Carpet Cleaning, Window Cleaning"
                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
              />
              <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                    />
                  }
                  label="Active Employee"
                />
              </Box>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {/* UK Standard Details */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                fullWidth
                label="Date of Birth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="National Insurance Number"
                value={nationalInsurance}
                onChange={(e) => setNationalInsurance(e.target.value)}
                placeholder="e.g., AB123456C"
              />
              <TextField
                fullWidth
                label="Passport Number"
                value={passportNumber}
                onChange={(e) => setPassportNumber(e.target.value)}
              />
              <TextField
                fullWidth
                label="Driving License"
                value={drivingLicense}
                onChange={(e) => setDrivingLicense(e.target.value)}
              />
              <TextField
                fullWidth
                label="Bank Account Number"
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
              />
              <TextField
                fullWidth
                label="Sort Code"
                value={sortCode}
                onChange={(e) => setSortCode(e.target.value)}
                placeholder="e.g., 12-34-56"
              />
              <TextField
                fullWidth
                label="Tax Code"
                value={taxCode}
                onChange={(e) => setTaxCode(e.target.value)}
                placeholder="e.g., 1257L"
              />
              <TextField
                fullWidth
                label="Pension Scheme"
                value={pensionScheme}
                onChange={(e) => setPensionScheme(e.target.value)}
              />
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            {/* DBS & Security */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                fullWidth
                label="DBS Number"
                value={dbsNumber}
                onChange={(e) => setDbsNumber(e.target.value)}
              />
              <FormControl fullWidth>
                <InputLabel>DBS Level</InputLabel>
                <Select
                  value={dbsLevel}
                  onChange={(e) => setDbsLevel(e.target.value)}
                  label="DBS Level"
                >
                  <MenuItem value="Basic">Basic</MenuItem>
                  <MenuItem value="Standard">Standard</MenuItem>
                  <MenuItem value="Enhanced">Enhanced</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="DBS Issue Date"
                type="date"
                value={dbsIssueDate}
                onChange={(e) => setDbsIssueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="DBS Expiry Date"
                type="date"
                value={dbsExpiryDate}
                onChange={(e) => setDbsExpiryDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <FormControl fullWidth sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
                <InputLabel>DBS Status</InputLabel>
                <Select
                  value={dbsStatus}
                  onChange={(e) => setDbsStatus(e.target.value)}
                  label="DBS Status"
                >
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Valid">Valid</MenuItem>
                  <MenuItem value="Expired">Expired</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            {/* Employment Details */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Employment Type</InputLabel>
                <Select
                  value={employmentType}
                  onChange={(e) => setEmploymentType(e.target.value)}
                  label="Employment Type"
                >
                  <MenuItem value="Full-time">Full-time</MenuItem>
                  <MenuItem value="Part-time">Part-time</MenuItem>
                  <MenuItem value="Casual">Casual</MenuItem>
                  <MenuItem value="Contract">Contract</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Notice Period"
                value={noticePeriod}
                onChange={(e) => setNoticePeriod(e.target.value)}
                placeholder="e.g., 4 weeks"
              />
              <TextField
                fullWidth
                label="Contract Start Date"
                type="date"
                value={contractStartDate}
                onChange={(e) => setContractStartDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Contract End Date"
                type="date"
                value={contractEndDate}
                onChange={(e) => setContractEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Probation End Date"
                type="date"
                value={probationEndDate}
                onChange={(e) => setProbationEndDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={4}>
            {/* Training & Performance */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField
                fullWidth
                label="Training Records (comma-separated)"
                value={trainingRecords.join(', ')}
                onChange={(e) => setTrainingRecords(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                placeholder="e.g., Health & Safety, Manual Handling"
                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
              />
              <TextField
                fullWidth
                label="Certifications (comma-separated)"
                value={certifications.join(', ')}
                onChange={(e) => setCertifications(e.target.value.split(',').map(s => s.trim()).filter(s => s))}
                placeholder="e.g., COSHH, First Aid"
                sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}
              />
              <TextField
                fullWidth
                label="Next Training Date"
                type="date"
                value={nextTrainingDate}
                onChange={(e) => setNextTrainingDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Performance Rating (1-5)"
                type="number"
                value={performanceRating}
                onChange={(e) => setPerformanceRating(e.target.value)}
                inputProps={{ min: 1, max: 5, step: 0.1 }}
              />
              <TextField
                fullWidth
                label="Last Review Date"
                type="date"
                value={lastReviewDate}
                onChange={(e) => setLastReviewDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Next Review Date"
                type="date"
                value={nextTrainingDate}
                onChange={(e) => setNextReviewDateState(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </TabPanel>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={handleSubmit}
            variant="contained"
            disabled={actionLoading}
            startIcon={actionLoading ? <CircularProgress size={20} /> : null}
          >
            {actionLoading ? 'Saving...' : (selectedEmployee ? 'Update' : 'Create')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Employees;
