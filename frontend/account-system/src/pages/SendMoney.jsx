import { useState } from "react";
import axios from "axios";

export default function SendMoney() {
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");

  const send = async () => {
    const token = localStorage.getItem("token");
    await axios.post(
      "http://localhost:9000/api/account/transfer",
      { receiverEmail: email, amount: Number(amount) },
      { headers: { Authorization: `Bearer ${token}` } },
    );
    alert("Transfer Successful");
  };
  return (
    <div className="p-8">
      <h2 className="text-xl mb-4">Send Money</h2>
      <input
        className="border p-2 block mb-2"
        placeholder="Receiver Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="border p-2 block mb-2"
        placeholder="Amount"
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={send} className="bg-blue-500 text-white p-2">
        Send
      </button>
    </div>
  );
}
