import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function AdminChat() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/tickets/all")
      .then(res => {
        const found = res.data.find(t => t._id === id);
        setTicket(found);
      });
  }, [id]);

  const sendReply = async () => {
    try {
      await axios.post(`http://localhost:5000/api/tickets/chat/${id}`, {
        sender: "admin",
        text: message
      });
      setMessage("");
      window.location.reload();
    } catch (err) {
      console.log(err);
    }
  };

  if (!ticket) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 font-semibold">
        Admin Chat – Order {ticket.orderId}
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {ticket.messages?.map((m, i) => (
          <div
            key={i}
            className={`max-w-xs p-2 rounded ${
              m.sender === "admin"
                ? "bg-green-500 text-white ml-auto"
                : "bg-gray-300 text-black"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-3 bg-white flex gap-2">
        <input
          className="flex-1 border rounded px-3 py-2"
          placeholder="Type reply..."
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
        <button
          className="bg-green-600 text-white px-4 rounded"
          onClick={sendReply}
        >
          Send
        </button>
      </div>
    </div>
  );
}
