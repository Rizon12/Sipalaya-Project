import React, { useState, useEffect } from "react";
import axios from "axios";

function CoursesSection() {
  const [courses, setCourses] = useState([]);
  const [filter, setFilter] = useState({
    level: "",
    duration: "",
    price: "",
    sort: "",
  });

  // ✅ Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:9000/api/courses/getAllCourses");
        setCourses(res.data?.courses || []);
      } catch (err) {
        console.error("Error fetching courses:", err);
      }
    };
    fetchCourses();
  }, []);

  // Filtering + sorting logic
  const filteredCourses = courses
    .filter((course) => (filter.level ? course.level === filter.level : true))
    .filter((course) =>
      filter.duration
        ? filter.duration === "Short-term"
          ? course.duration?.includes("8")
          : course.duration?.includes("10")
        : true
    )
    .filter((course) =>
      filter.price
        ? filter.price === "Low"
          ? Number(course.fee) < 250
          : Number(course.fee) >= 250
        : true
    )
    .sort((a, b) => {
      if (filter.sort === "Popularity") return (b.popularity || 0) - (a.popularity || 0);
      if (filter.sort === "Newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (filter.sort === "PriceLow") return Number(a.fee) - Number(b.fee);
      if (filter.sort === "PriceHigh") return Number(b.fee) - Number(a.fee);
      return 0;
    });

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-8">Courses</h1>

      {/* Filters */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <select
          onChange={(e) => setFilter({ ...filter, level: e.target.value })}
          className="border rounded px-4 py-2"
        >
          <option value="">Skill Level</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <select
          onChange={(e) => setFilter({ ...filter, duration: e.target.value })}
          className="border rounded px-4 py-2"
        >
          <option value="">Duration</option>
          <option>Short-term</option>
          <option>Long-term</option>
        </select>
        <select
          onChange={(e) => setFilter({ ...filter, price: e.target.value })}
          className="border rounded px-4 py-2"
        >
          <option value="">Price Range</option>
          <option value="Low">Low (&lt; $250)</option>
          <option value="High">High (&gt;= $250)</option>
        </select>
        <select
          onChange={(e) => setFilter({ ...filter, sort: e.target.value })}
          className="border rounded px-4 py-2"
        >
          <option value="">Sort By</option>
          <option value="Popularity">Popularity</option>
          <option value="Newest">Newest First</option>
          <option value="PriceLow">Price: Low to High</option>
          <option value="PriceHigh">Price: High to Low</option>
        </select>
      </div>

      {/* Course Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {filteredCourses.map((course) => (
          <div key={course._id} className="bg-white shadow-md rounded p-6">
            <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <p><strong>Fee:</strong> Rs. {course.fee}</p>
            <p><strong>Status:</strong> {course.status}</p>
            <p><strong>Created:</strong> {new Date(course.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>

      {/* Demo Classes Booking */}
      <section className="mt-12 bg-gray-800 text-white p-6 rounded">
        <h2 className="text-2xl font-bold mb-4">Schedule a Demo Class</h2>
        <form className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border rounded px-4 py-2 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border rounded px-4 py-2 text-black"
          />
          <select className="border rounded px-4 py-2 text-black md:col-span-2">
            <option>Select Course</option>
            {courses.map((c) => (
              <option key={c._id}>{c.title}</option>
            ))}
          </select>
          <input
            type="date"
            className="border rounded px-4 py-2 text-black md:col-span-2"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-gray-900 px-6 py-2 rounded font-semibold hover:bg-yellow-500 transition md:col-span-2"
          >
            Book Demo
          </button>
        </form>
      </section>
    </div>
  );
}

export default CoursesSection;