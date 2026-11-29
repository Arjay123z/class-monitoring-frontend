import { Routes, Route, Navigate } from "react-router-dom";
import InstructorLayout from "./components/InstructorLayout";
import PlaceholderPage from "./components/PlaceholderPage";
import InstructorLogin from "./pages/instructor/InstructorLogin";
import Dashboard from "./pages/instructor/Dashboard";
import ClassSelection from "./pages/instructor/ClassSelection";
import Sessions from "./pages/instructor/Sessions";
import Classes from "./pages/instructor/Classes";
import StudentAccounts from "./pages/instructor/StudentAccounts";
import ActivityDistribution from "./pages/instructor/ActivityDistribution";
import ApplicationRules from "./pages/instructor/ApplicationRules";
import Notifications from "./pages/instructor/Notifications";
import Submissions from "./pages/instructor/Submissions";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/instructor/login" />} />
      <Route path="/instructor/login" element={<InstructorLogin />} />
      <Route path="/instructor/select-class" element={<ClassSelection />} />

      <Route element={<InstructorLayout />}>
        <Route path="/instructor/dashboard" element={<Dashboard />} />
        <Route path="/instructor/classes" element={<Classes />} />
        <Route path="/instructor/sessions" element={<Sessions />} />
        <Route path="/instructor/students" element={<StudentAccounts />} />
        <Route path="/instructor/distribution" element={<ActivityDistribution />} />
        <Route path="/instructor/rules" element={<ApplicationRules />} />
        <Route path="/instructor/notifications" element={<Notifications />} />
        <Route path="/instructor/submissions" element={<Submissions />} />
        <Route path="/instructor/events" element={<PlaceholderPage title="Event Records" />} />
      </Route>
    </Routes>
  );
}

export default App;