import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signin from './auth/Signin';
import Signup from './auth/Signup';
import ForgotPassword from './auth/ForgotPassword';
import OtpVerification from './auth/OtpVerification';
import ChangePassword from './auth/ChangePassword';
import CompanyProfile from './auth/CompanyProfile';
import AddEmployee from './auth/AddEmployee';
import Terms from './auth/Terms';
import Privacy from './auth/Privacy';
import Home from './pages/Home';
import ProjectManagement from './pages/ProjectManagement';
import ProjectDetails from './pages/ProjectDetails';
import TaskDetails from './pages/TaskDetails';
import CreateInvoice from './pages/CreateInvoice';
import Documents from './pages/Documents';
import Messages from './pages/Messages';
import TeamManagement from './pages/TeamManagement';
import EmployeeDetails from './pages/EmployeeDetails';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route path="/login" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp-verification" element={<OtpVerification />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/home" element={<Home />} />
        <Route path="/team-management" element={<TeamManagement />} />
        <Route path="/employee-details" element={<EmployeeDetails />} />
        <Route path="/project-management" element={<ProjectManagement />} />
        <Route path="/project-details" element={<ProjectDetails />} />
        <Route path="/task-details" element={<TaskDetails />} />
        <Route path="/create-invoice" element={<CreateInvoice />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
      </Routes>
    </Router>
  );
}

export default App;
