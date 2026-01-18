import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);
  const userId = "dharani001";

  useEffect(() => {
    axios.get(`http://localhost:5000/api/tickets/user/${userId}`)
      .then(res => setTickets(res.data))
      .catch(err => console.log(err));
  }, []);

  const statusColor = (status) => {
    if (status === "Open") return "bg-yellow-100 text-yellow-800";
    if (status === "InProgress") return "bg-blue-100 text-blue-800";
    if (status === "Resolved") return "bg-green-100 text-green-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-3xl font-bold mb-6">My Support Tickets</h2>

      {tickets.length === 0 && (
        <p className="text-gray-600">No tickets found</p>
      )}

      <div className="grid gap-4">
        {tickets.map(ticket => (
          <div
            key={ticket._id}
            className="bg-white p-5 rounded shadow hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-2">
              <p className="font-semibold">Order: {ticket.orderId}</p>
              <span className={`px-3 py-1 rounded text-sm ${statusColor(ticket.status)}`}>
                {ticket.status}
              </span>
            </div>

            <p className="text-gray-700"><b>Category:</b> {ticket.category}</p>
            <p className="text-gray-700"><b>Subject:</b> {ticket.subject}</p>

            <div className="mt-3">
              <Link
                to={`/chat/${ticket._id}`}
                className="text-blue-600 hover:underline"
              >
                Open Chat
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
