import { Link } from "react-router-dom";

export default function HelpCenter() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Help Center</h2>
      <ul>
        <li><Link to="/raise">Order Issue</Link></li>
        <li><Link to="/raise">Payment Issue</Link></li>
        <li><Link to="/raise">Cancellation</Link></li>
        <li><Link to="/raise">Damaged Product</Link></li>
        <li><Link to="/raise">Policy</Link></li>
        <br/>
<Link to="/my-tickets">View My Tickets</Link>
<button onClick={() => {
  localStorage.clear();
  window.location.href = "/login";
}}>
  Logout
</button>
<a href="/policy/refund">Refund Policy</a>

      </ul>
    </div>
  );
}
