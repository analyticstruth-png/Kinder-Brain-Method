import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import FreeDashboard from "./pages/FreeDashboard";
import PaidDashboard from "./pages/PaidDashboard";
import FreeDashboardPublic from "./pages/FreeDashboardPublic";
import DebugLanding from "./pages/DebugLanding";
import RouteTester from "./pages/RouteTester";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from './pages/admin/AdminDashboard';
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Main landing page */}
          <Route path="/" element={<Landing />} />
          
          {/* Free dashboard route for users who sign up via email capture */}
          <Route
            path="/free-dashboard"
            element={
              <ProtectedRoute>
                <FreeDashboard />
              </ProtectedRoute>
            }
          />
          
          {/* Public free dashboard (unprotected for testing) */}
          <Route path="/free-dashboard-public" element={<FreeDashboardPublic />} />
          
          {/* Paid dashboard */}
          <Route path="/paid-dashboard" element={<PaidDashboard />} />
          
          {/* Parent dashboard */}
          <Route path="/parent-dashboard" element={<PaidDashboard />} />
          
          {/* Debug routes */}
          <Route path="/debug-landing" element={<DebugLanding />} />
          <Route path="/route-tester" element={<RouteTester />} />
          
          {/* Payment routes */}
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

