import { useEffect, useState } from "react";
import axios from "axios";

export default function Statement() {
  const [tx, setTx] = useState([]);
  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:9000/api/account/statement", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setTx(res.data));
  }, []);
  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Account Statement</h2>
      <table className="min-w-full border border-black-300 border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black-300 px-4 py-2">Date</th>
            <th className="border border-black-300 px-4 py-2">Type</th>
            <th className="border border-black-300 px-4 py-2">Amount</th>
            <th className="border border-black-300 px-4 py-2">Sender</th>
            <th className="border border-black-300 px-4 py-2">Receiver</th>
          </tr>
        </thead>
        <tbody>
          {tx.map((t) => (
            <tr key={t.id} className="text-center">
              <td className="border border-black-300 px-4 py-2">
                {new Date(t.created_at).toLocaleDateString()}
              </td>
              <td
                className={`border border-black-300 px-4 py-2 font-semibold ${
                  t.transaction_type === "credit"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {t.transaction_type}
              </td>
              <td className="border border-black-300 px-4 py-2">₹{t.amount}</td>
              <td className="border border-black-300 px-4 py-2">
                {t.sender_id}
              </td>
              <td className="border border-black-300 px-4 py-2">
                {t.receiver_id}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
