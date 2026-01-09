import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './store';
import ProtectedRoute from '../components/layout/ProtectedRoute';
import RoleGuard from '../components/layout/RoleGuard';

// Auth Pages
import Login from '../features/auth/Login';
import Signup from '../features/auth/Signup';
import OTPVerification from '../features/auth/OTPVerification';
import ForgotPassword from '../features/auth/ForgotPassword';
import ResetPassword from '../features/auth/ResetPassword';

// Citizen Pages
import CitizenDashboard from '../features/citizen/Dashboard';
import CitizenIssues from '../features/citizen/Issues';
import NewIssue from '../features/citizen/NewIssue';
import IssueDetail from '../features/citizen/IssueDetail';
import CitizenNotifications from '../features/citizen/Notifications';
import CitizenProfile from '../features/citizen/Profile';
import CitizenSettings from '../features/citizen/Settings';

// Operator Pages
import OperatorDashboard from '../features/operator/Dashboard';
import OperatorIssues from '../features/operator/Issues';
import OperatorIssueDetail from '../features/operator/IssueDetail';
import OperatorMap from '../features/operator/Map';
import OperatorNotifications from '../features/operator/Notifications';

// Admin Pages
import AdminDashboard from '../features/admin/Dashboard';
import AdminUsers from '../features/admin/Users';
import AdminIssues from '../features/admin/Issues';
import AdminZones from '../features/admin/Zones';
import AdminSettings from '../features/admin/Settings';
import AdminReports from '../features/admin/Reports';

// Analyst Pages
import AnalystDashboard from '../features/analyst/Dashboard';
import AnalystAnalytics from '../features/analyst/Analytics';
import AnalystReports from '../features/analyst/Reports';
import AnalystExport from '../features/analyst/Export';

// Shared Pages
import CityMap from '../features/map/CityMap';
import Notifications from '../features/notifications/Notifications';
import Settings from '../pages/Settings';
import Help from '../pages/Help';
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

const AppRoutes = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/otp-verification" element={<OTPVerification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Citizen Routes */}
        <Route path="/citizen/dashboard" element={<ProtectedRoute><RoleGuard roles={['citizen']}><CitizenDashboard /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/issues" element={<ProtectedRoute><RoleGuard roles={['citizen']}><CitizenIssues /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/issues/new" element={<ProtectedRoute><RoleGuard roles={['citizen']}><NewIssue /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/issues/:id" element={<ProtectedRoute><RoleGuard roles={['citizen']}><IssueDetail /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/notifications" element={<ProtectedRoute><RoleGuard roles={['citizen']}><CitizenNotifications /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/profile" element={<ProtectedRoute><RoleGuard roles={['citizen']}><CitizenProfile /></RoleGuard></ProtectedRoute>} />
        <Route path="/citizen/settings" element={<ProtectedRoute><RoleGuard roles={['citizen']}><CitizenSettings /></RoleGuard></ProtectedRoute>} />

        {/* Operator Routes */}
        <Route path="/operator/dashboard" element={<ProtectedRoute><RoleGuard roles={['operator']}><OperatorDashboard /></RoleGuard></ProtectedRoute>} />
        <Route path="/operator/issues" element={<ProtectedRoute><RoleGuard roles={['operator']}><OperatorIssues /></RoleGuard></ProtectedRoute>} />
        <Route path="/operator/issues/:id" element={<ProtectedRoute><RoleGuard roles={['operator']}><OperatorIssueDetail /></RoleGuard></ProtectedRoute>} />
        <Route path="/operator/map" element={<ProtectedRoute><RoleGuard roles={['operator']}><OperatorMap /></RoleGuard></ProtectedRoute>} />
        <Route path="/operator/notifications" element={<ProtectedRoute><RoleGuard roles={['operator']}><OperatorNotifications /></RoleGuard></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminDashboard /></RoleGuard></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminUsers /></RoleGuard></ProtectedRoute>} />
        <Route path="/admin/issues" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminIssues /></RoleGuard></ProtectedRoute>} />
        <Route path="/admin/zones" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminZones /></RoleGuard></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminSettings /></RoleGuard></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute><RoleGuard roles={['admin']}><AdminReports /></RoleGuard></ProtectedRoute>} />

        {/* Analyst Routes */}
        <Route path="/analyst/dashboard" element={<ProtectedRoute><RoleGuard roles={['analyst']}><AnalystDashboard /></RoleGuard></ProtectedRoute>} />
        <Route path="/analyst/analytics" element={<ProtectedRoute><RoleGuard roles={['analyst']}><AnalystAnalytics /></RoleGuard></ProtectedRoute>} />
        <Route path="/analyst/reports" element={<ProtectedRoute><RoleGuard roles={['analyst']}><AnalystReports /></RoleGuard></ProtectedRoute>} />
        <Route path="/analyst/export" element={<ProtectedRoute><RoleGuard roles={['analyst']}><AnalystExport /></RoleGuard></ProtectedRoute>} />

        {/* Shared Routes */}
        <Route path="/map" element={<ProtectedRoute><CityMap /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/help" element={<Help />} />
        <Route path="/about" element={<About />} />

        {/* Error Routes */}
        <Route path="/403" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
};

export default AppRoutes;
