import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../services/api";
import { Wallet, ArrowDown, ArrowUp, Send, Loader2, BarChart3 } from "lucide-react";

const WalletPage = () => {
  const { user } = useAuth();
  const [walletData, setWalletData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch wallet info
  useEffect(() => {
    const fetchWallet = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const res = await api.get(`/wallet/${user.id}`);
        setWalletData(res.data);
      } catch (err) {
        console.error("Wallet fetch error:", err);
        setError("Failed to load wallet data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchWallet();
  }, [user]);

  // Dummy fallback if API isn’t ready yet
  const mockData = {
    balance: 845000,
    pending: 20000,
    escrow: 50000,
    transactions: [
      { id: 1, type: "credit", description: "Sale: Maize (50kg)", amount: 35000, date: "2025-10-18" },
      { id: 2, type: "debit", description: "Withdrawal to MTN Mobile Money", amount: 50000, date: "2025-10-15" },
      { id: 3, type: "credit", description: "Buyer Payment Received", amount: 250000, date: "2025-10-12" },
      { id: 4, type: "escrow", description: "Escrow Deposit for Trade", amount: 45000, date: "2025-10-10" },
    ],
  };

  const data = walletData || mockData;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        {/* HEADER */}
        <div className="flex justify-between items-center border-b pb-5 mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 flex items-center gap-2">
            <Wallet className="text-green-600 w-8 h-8" />
            My Wallet
          </h1>
          <div className="text-sm text-gray-500">User: {user?.name || "Guest"}</div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="w-8 h-8 text-green-500 animate-spin mb-3" />
            <p className="text-gray-600">Loading wallet details...</p>
          </div>
        )}

        {/* ERROR */}
        {error && (
          <div className="p-5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
            {error}
          </div>
        )}

        {/* WALLET INFO */}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {/* Available Balance */}
              <div className="p-6 bg-green-50 border border-green-200 rounded-xl shadow-sm">
                <h3 className="text-gray-700 font-semibold text-lg">Available Balance</h3>
                <p className="text-3xl font-extrabold text-green-700 mt-2">
                  RWF {new Intl.NumberFormat().format(data.balance)}
                </p>
              </div>

              {/* Pending Funds */}
              <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl shadow-sm">
                <h3 className="text-gray-700 font-semibold text-lg">Pending Funds</h3>
                <p className="text-3xl font-extrabold text-yellow-700 mt-2">
                  RWF {new Intl.NumberFormat().format(data.pending)}
                </p>
              </div>

              {/* Escrow Funds */}
              <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
                <h3 className="text-gray-700 font-semibold text-lg">Escrow Balance</h3>
                <p className="text-3xl font-extrabold text-blue-700 mt-2">
                  RWF {new Intl.NumberFormat().format(data.escrow)}
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition">
                <ArrowDown className="w-5 h-5" /> Fund Wallet
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
                <ArrowUp className="w-5 h-5" /> Withdraw
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition">
                <Send className="w-5 h-5" /> Transfer Funds
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 rounded-lg shadow hover:bg-gray-200 transition">
                <BarChart3 className="w-5 h-5" /> View Report
              </button>
            </div>

            {/* TRANSACTION HISTORY */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recent Transactions</h2>
              <div className="overflow-x-auto bg-white rounded-xl border border-gray-100 shadow-sm">
                <table className="w-full text-left text-gray-700">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-3 text-sm font-semibold uppercase">Date</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase">Description</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase">Type</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.transactions.map((txn) => (
                      <tr key={txn.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-sm">{txn.date}</td>
                        <td className="px-6 py-4 text-sm">{txn.description}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              txn.type === "credit"
                                ? "bg-green-100 text-green-700"
                                : txn.type === "debit"
                                ? "bg-red-100 text-red-700"
                                : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {txn.type.toUpperCase()}
                          </span>
                        </td>
                        <td
                          className={`px-6 py-4 text-right font-semibold ${
                            txn.type === "credit" ? "text-green-700" : "text-red-700"
                          }`}
                        >
                          {txn.type === "credit" ? "+" : "-"} RWF{" "}
                          {new Intl.NumberFormat().format(txn.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WalletPage;
