import { BrowserRouter, Routes, Route } from "react-router-dom";
import HelpCenter from "./pages/HelpCenter";
import RaiseTicket from "./pages/RaiseTicket";
import MyTickets from "./pages/MyTickets";
import AdminTickets from "./pages/AdminTickets";
import TicketChat from "./pages/TicketChat";
import AdminChat from "./pages/AdminChat";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import RefundPolicy from "./pages/policies/RefundPolicy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HelpCenter />} />
        <Route path="/raise" element={<RaiseTicket />} />
        <Route path="/admin" element={<AdminTickets />} />
        <Route path="/chat/:id" element={<TicketChat />} />
        <Route path="/admin/chat/:id" element={<AdminChat />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-tickets" element={<MyTickets />} />
        <Route path="/policy/refund" element={<RefundPolicy />} />

        <Route
  path="/admin"
  element={
    <ProtectedRoute role="admin">
      <AdminTickets />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/chat/:id"
  element={
    <ProtectedRoute role="admin">
      <AdminChat />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
