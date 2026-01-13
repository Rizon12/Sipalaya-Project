import React, { useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function PaymentSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // eSewa will redirect here with query params like oid, amt, refId
    const queryParams = new URLSearchParams(location.search);
    const oid = queryParams.get("oid");
    const amt = queryParams.get("amt");
    const refId = queryParams.get("refId");

    // Call backend to verify the payment and complete registration (if guest)
    const verifyAndComplete = async () => {
      try {
        // eSewa will return pid or oid depending on configuration
        const pid = queryParams.get("pid") || oid;
        if (!pid || !amt) {
          alert("Missing payment info from gateway.");
          return;
        }

        // call verification endpoint
        const res = await axios.post("http://localhost:9000/api/payments/verify-esewa", {
          amt,
          pid,
          refId,
        });

        if (res.data?.verified) {
          // If backend created a user from registrationData it will return it
          const createdUser = res.data.user;
          if (createdUser) {
            // store a small flag or welcome the user
            localStorage.setItem("userId", createdUser._id);
            alert("Payment verified and registration completed. Welcome!");
          } else {
            alert("Payment verified.");
          }

          localStorage.removeItem("registrationData");
          navigate("/");
        } else {
          alert("Payment verification failed. If you were charged, contact support.");
          navigate("/payment-failure");
        }
      } catch (err) {
        console.error("Error verifying payment:", err);
        alert("Payment verification failed. Please contact support.");
        navigate("/payment-failure");
      }
    };

    // Always attempt verification when we have pid/oid and amt
    if ((oid || queryParams.get("pid")) && amt) {
      verifyAndComplete();
    }
  }, [location, navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-100">
      <h1 className="text-3xl font-bold text-green-700 mb-4">Payment Successful 🎉</h1>
      <p className="text-gray-700">Your payment has been verified. Completing registration...</p>
    </div>
  );
}

export default PaymentSuccess;