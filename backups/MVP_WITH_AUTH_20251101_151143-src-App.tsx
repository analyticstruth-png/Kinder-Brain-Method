import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import FreeDashboard from "./pages/FreeDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import FreeDashboardPublic from "./pages/FreeDashboardPublic";
import DebugLanding from "./pages/DebugLanding";
import RouteTester from "./pages/RouteTester";
import AdminDashboard from "./pages/admin/AdminDashboard";
import SubscriberLogin from "./pages/SubscriberLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/debug" element={<DebugLanding />} />
          <Route path="/route-tester" element={<RouteTester />} />
          <Route path="/free-dashboard-public" element={<FreeDashboardPublic />} />
          <Route path="/subscriber-access" element={<SubscriberLogin />} />
          
          {/* Payment Routes */}
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-cancel" element={<PaymentCancel />} />
          
          {/* Protected Routes */}
          <Route
            path="/free-dashboard"
            element={
              <ProtectedRoute>
                <FreeDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/parent-dashboard"
            element={
              <ProtectedRoute requireSubscription={true}>
                <ParentDashboard />
              </ProtectedRoute>
            }
          />
          
          {/* Admin Route */}
          <Route path="/admin" element={<AdminDashboard />} />
          
          {/* Fallback to landing page */}
          <Route path="*" element={<Landing />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
