import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [balance, setBalance] = useState(0);
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:9000/api/account/balance", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setBalance(res.data.balance));
  }, []);
  return (
    <div className="p-8">
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <div className="bg-green-200 p-4 rounded mb-6">Balance: ₹{balance}</div>
      <Link to="/send" className="bg-blue-500 text-white p-2 mr-2">
        Send Money
      </Link>
      <Link to="/statement" className="bg-purple-500 text-white p-2">
        Account Statement
      </Link>
    </div>
  );
}
