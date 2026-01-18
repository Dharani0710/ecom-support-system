import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/tickets/all")
      .then(res => setTickets(res.data))
      .catch(err => console.log(err));
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/tickets/update/${id}`, { status });
    alert("Status updated");
    window.location.reload();
  };

  const statusColor = (status) => {
    if (status === "Open") return "bg-yellow-100 text-yellow-800";
    if (status === "InProgress") return "bg-blue-100 text-blue-800";
    if (status === "Resolved") return "bg-green-100 text-green-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Support Dashboard</h2>

      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">User</th>
              <th className="p-3">Order</th>
              <th className="p-3">Category</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Status</th>
              <th className="p-3">Image</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(ticket => (
              <tr key={ticket._id} className="border-t hover:bg-gray-50">
                <td className="p-3">{ticket.userId}</td>
                <td className="p-3">{ticket.orderId}</td>
                <td className="p-3">{ticket.category}</td>
                <td className="p-3">{ticket.subject}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-sm ${statusColor(ticket.status)}`}>
                    {ticket.status}
                  </span>
                </td>
                <td className="p-3">
                  {ticket.images && ticket.images.length > 0 && (
                    <img
                      src={`http://localhost:5000/uploads/${ticket.images[0]}`}
                      alt="Damage"
                      className="w-16 h-16 object-cover border rounded"
                    />
                  )}
                </td>
                <td className="p-3 space-x-2">
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                    onClick={() => updateStatus(ticket._id, "InProgress")}
                  >
                    In Progress
                  </button>
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded text-sm"
                    onClick={() => updateStatus(ticket._id, "Resolved")}
                  >
                    Resolve
                  </button>
                  <Link
                    to={`/admin/chat/${ticket._id}`}
                    className="text-blue-600 underline ml-2 text-sm"
                  >
                    Chat
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
