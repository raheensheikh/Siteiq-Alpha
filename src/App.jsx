import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signin from "./auth/Signin";
import Signup from "./auth/Signup";
import ForgotPassword from "./auth/ForgotPassword";
import OtpVerification from "./auth/OtpVerification";
import ChangePassword from "./auth/ChangePassword";
import CompanyProfile from "./auth/CompanyProfile";
import AddEmployee from "./auth/AddEmployee";
import Terms from "./auth/Terms";
import Privacy from "./auth/Privacy";
import Home from "./pages/Home";
import ProjectManagement from "./pages/ProjectManagement";
import ProjectDetails from "./pages/ProjectDetails";
import TaskDetails from "./pages/TaskDetails";
import TaskDetails2 from "./pages/TaskDetails2";
import CreateInvoice from "./pages/CreateInvoice";
import Documents from "./pages/Documents";
import Messages from "./pages/Messages";
import TeamManagement from "./pages/TeamManagement";
import EmployeeDetails from "./pages/EmployeeDetails";
import HistoryManagement from "./pages/HistoryManagement";
import HistoryDetails from "./pages/HistoryDetails";
import HistoryTaskDetails from "./pages/HistoryTaskDetails";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Logout from "./pages/Logout";
import DeleteAccount from "./pages/DeleteAccount";
import EditProfile from "./pages/EditProfile";
import InspectionCategories from "./pages/InspectionCategories";
import Engineer from "./pages/Engineer";
import QualityAssurance from "./pages/QualityAssurance";
import NewTemplate from "./pages/NewTemplate";
import InspectionReport from "./pages/InspectionReport";
import PendingReport from "./pages/PendingReport";
import NeedReview from "./pages/NeedReview";
import SubmitReview from "./pages/SubmitReview";
import PendingReportEdit from "./pages/PendingReportEdit";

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
        <Route path="/history-management" element={<HistoryManagement />} />
        <Route path="/history-details" element={<HistoryDetails />} />
        <Route path="/history-task-details" element={<HistoryTaskDetails />} />
        <Route path="/project-details" element={<ProjectDetails />} />
        <Route path="/task-details" element={<TaskDetails />} />
        <Route path="/task-details-2" element={<TaskDetails2 />} />
        <Route path="/create-invoice" element={<CreateInvoice />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        <Route path="/inspection-categories" element={<InspectionCategories />} />
        <Route path="/engineer" element={<Engineer />} />
        <Route path="/quality-assurance" element={<QualityAssurance />} />
        <Route path="/inspection-report" element={<InspectionReport />} />
        <Route path="/pending-report" element={<PendingReport />} />
        <Route path="/need-review" element={<NeedReview />} />
        <Route path="/submit-review" element={<SubmitReview />} />
        <Route path="/pending-report/edit" element={<PendingReportEdit />} />
        <Route path="/new-template" element={<NewTemplate />} />
      </Routes>
    </Router>
  );
}
export default App;
