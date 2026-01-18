import { useState } from "react";
import axios from "axios";

export default function RaiseTicket() {
  const [form, setForm] = useState({
    userId: "dharani001",
    orderId: "",
    category: "",
    subject: "",
    description: ""
  });

  const [image, setImage] = useState(null);

  const submitTicket = async () => {
    try {
      const data = new FormData();
      data.append("userId", form.userId);
      data.append("orderId", form.orderId);
      data.append("category", form.category);
      data.append("subject", form.subject);
      data.append("description", form.description);
      if (image) data.append("image", image);

      await axios.post("http://localhost:5000/api/tickets/create", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Ticket Raised Successfully with Image!");
    } catch (err) {
      alert("Error raising ticket");
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Raise Support Ticket</h2>

        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Order ID"
          onChange={e => setForm({ ...form, orderId: e.target.value })}
        />

        <select
          className="w-full border p-2 mb-3 rounded"
          onChange={e => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          <option value="Order">Order</option>
          <option value="Payment">Payment</option>
          <option value="Damage">Damage</option>
          <option value="Policy">Policy</option>
        </select>

        <input
          className="w-full border p-2 mb-3 rounded"
          placeholder="Subject"
          onChange={e => setForm({ ...form, subject: e.target.value })}
        />

        <textarea
          className="w-full border p-2 mb-3 rounded"
          placeholder="Describe your issue"
          rows="4"
          onChange={e => setForm({ ...form, description: e.target.value })}
        ></textarea>

        <input
          type="file"
          className="w-full mb-3"
          onChange={e => setImage(e.target.files[0])}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700"
          onClick={submitTicket}
        >
          Submit Ticket
        </button>
      </div>
    </div>
  );
}
