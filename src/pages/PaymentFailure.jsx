import React from "react";
import { useNavigate } from "react-router-dom";

function PaymentFailure() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-100">
      <h1 className="text-3xl font-bold text-red-700 mb-4">Payment Failed ❌</h1>
      <p className="text-gray-700 mb-6">
        Your payment was not completed. Registration has been cancelled.
      </p>
      <button
        onClick={() => navigate("/admission")}
        className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
      >
        Try Again
      </button>
    </div>
  );
}

export default PaymentFailure;