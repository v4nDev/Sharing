import React, { useState, useEffect } from "react";
import EditBillPage from "./EditBillPage";
import Header from "../adminComponents/Header";
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
const Bills = () => {
  const [showModal, setShowModal] = useState(false);
  const [bills, setBills] = useState(() => {
    const saved = localStorage.getItem("bills");
    return saved ? JSON.parse(saved) : [];
  });
  const [billName, setBillName] = useState("");
  const [splitTo, setSplitTo] = useState([]);
  const [redirectToEdit, setRedirectToEdit] = useState(false);
  const [viewing, setViewing] = useState(null);

  const members = ["Tin", "King", "Bj", "Ton"];

  useEffect(() => {
    localStorage.setItem("bills", JSON.stringify(bills));
  }, [bills]);

  const handleCreateBill = () => {
    const newBill = {
      id: Date.now(),
      title: billName,
      splitTo,
      created: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };
    setBills([...bills, newBill]);
    setShowModal(false);
    setRedirectToEdit(newBill);
  };

  const handleDeleteBill = (id) => {
    const updated = bills.filter((b) => b.id !== id);
    setBills(updated);
  };

  if (redirectToEdit) {
    return <EditBillPage bill={redirectToEdit} members={redirectToEdit.splitTo} />;
  }

  return (
    <div className="h-screen">
      <Header />
      <main className="w-full h-[100vh] px-2 py-2 bg-gray-900">
        <div className="flex justify-between items-center mt-6">
          <h2 className="text-md font-medium text-white">Active Bills</h2>
          <button
            className="bg-blue-600 text-white px-4 py-1 rounded text-sm"
            onClick={() => setShowModal(true)}
          >
            New Bill +
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {bills.map((bill) => (
            <div
              key={bill.id}
              className="bg-gray-700 rounded-md p-4 shadow-md space-y-2"
            >
              <h3 className="text-white text-3xl font-bold">{bill.title}</h3>
              <p className="text-white text-sm">Bills total: 0</p>
              <p className="text-white text-sm">
                Split to: {bill.splitTo.join(", ")}
              </p>
              <p className="text-white text-sm">Date created: {bill.created}</p>

              <div className="flex justify-center gap-4 mt-2">
                <button
                  className="bg-green-500 text-white px-6 py-1 rounded"
                  onClick={() => setRedirectToEdit(bill)}
                >
                  <FaEdit size={20}/>
                </button>
                <button
                  className="bg-yellow-500 text-white px-6 py-1 rounded"
                  onClick={() => setViewing(bill)}
                >
                  View Bill
                </button>
                <button
                  className="bg-red-500 text-white px-6 py-1 rounded"
                  onClick={() => handleDeleteBill(bill.id)}
                >
                  <MdDelete size={20}/>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded w-96 space-y-4">
            <h2 className="text-lg font-bold">Create New Bill</h2>
            <input
              type="text"
              placeholder="Bill name"
              value={billName}
              onChange={(e) => setBillName(e.target.value)}
              className="w-full border px-3 py-1 rounded"
            />
            <label className="block font-medium">Split to:</label>
            <select
              multiple
              value={splitTo}
              onChange={(e) =>
                setSplitTo([...e.target.selectedOptions].map((o) => o.value))
              }
              className="w-full border px-2 py-1 rounded h-24"
            >
              {members.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                className="bg-gray-400 px-4 py-1 rounded"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-1 rounded"
                onClick={handleCreateBill}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {viewing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded w-96 space-y-4">
            <h2 className="text-lg font-bold">{viewing.title}</h2>
            <p>Split to: {viewing.splitTo.join(", ")}</p>
            <p>Created on: {viewing.created}</p>
            <button
              className="bg-gray-500 text-white px-4 py-1 rounded mt-4"
              onClick={() => setViewing(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bills;
