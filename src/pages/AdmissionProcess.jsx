import React, { useState, useEffect } from "react";
import axios from "axios";

function AdmissionProcess() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    paymentPreference: "eSewa",
  });

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:9000/api/courses/getAllCourses");
        if (res.data && res.data.courses) {
          setCourses(res.data.courses);
        } else {
          console.warn("No courses found in response");
        }
      } catch (err) {
        console.error("Error fetching courses:", err.message);
      }
    };
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone || !formData.course) {
      return alert("Please fill all fields.");
    }

    // formData.course now stores course._id
    const selectedCourse = courses.find((c) => c._id === formData.course);
    const amount = selectedCourse ? Number(selectedCourse.fee) : 100; // fallback demo amount

    // Save form data temporarily (can include courseId)
    localStorage.setItem(
      "registrationData",
      JSON.stringify({ ...formData, courseId: formData.course })
    );

    try {
      const userId = localStorage.getItem("userId");
      const payload = userId
        ? { userId, courseId: selectedCourse?._id, amountPaid: amount }
        : {
            registration: {
              fullName: formData.fullName,
              email: formData.email,
              phone: formData.phone,
            },
            courseId: selectedCourse?._id,
            amountPaid: amount,
          };

      const res = await axios.post("http://localhost:9000/api/payments/initiate", payload);

      const { esewaUrl, params } = res.data;
      const query = new URLSearchParams(params).toString();

      // Redirect to eSewa (or appropriate payment gateway)
      window.location.href = `${esewaUrl}?${query}`;
    } catch (err) {
      console.error(
        "Error initiating payment:",
        err.response?.status,
        err.response?.data || err.message
      );
      alert("Could not initiate payment. " + (err.response?.data?.message || "Please try again."));
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Admission Process</h1>

      <section className="mb-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">Online Registration</h2>
        <form onSubmit={handleRegister} className="bg-white shadow-md rounded p-6 grid gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option value="">Select Course</option>
            {courses.map((course) => (
              <option key={course._id} value={course._id}>
                {course.title}
              </option>
            ))}
          </select>

          <select
            name="paymentPreference"
            value={formData.paymentPreference}
            onChange={handleChange}
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          >
            <option>eSewa</option>
            <option>Khalti</option>
            <option>Stripe</option>
            <option>PayPal</option>
          </select>

          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Register & Pay
          </button>
        </form>
      </section>
    </div>
  );
}

export default AdmissionProcess;