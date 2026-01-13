import React, { useState } from "react";

function TestimonialsAndReviews() {
  // Sample written testimonials
  const testimonials = [
    {
      name: "Ramesh Shrestha",
      feedback: "The Python course was amazing! The instructors explained concepts clearly and gave real-world examples.",
    },
    {
      name: "Sita Gurung",
      feedback: "React + Tailwind Mastery helped me land my first frontend developer job. Highly recommended!",
    },
    {
      name: "Anil Magar",
      feedback: "Great learning environment and supportive mentors. The placement assistance was very effective.",
    },
  ];

  // Sample video testimonials (YouTube embed links or local video paths)
  const videoTestimonials = [
    { name: "Student 1", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { name: "Student 2", url: "https://www.youtube.com/embed/3fumBcKC6RE" },
  ];

  // Review system state
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ name: "", course: "", rating: 0, text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.course && newReview.rating && newReview.text) {
      setReviews([...reviews, newReview]);
      setNewReview({ name: "", course: "", rating: 0, text: "" });
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Testimonials & Reviews</h1>

      {/* Written Testimonials */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Written Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <p className="text-gray-700 mb-4">"{t.feedback}"</p>
              <p className="text-sm text-gray-500 text-right">- {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Video Testimonials</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {videoTestimonials.map((v, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <iframe
                width="100%"
                height="200"
                src={v.url}
                title={v.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              <p className="text-sm text-gray-500 mt-2 text-center">{v.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Review System */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">Write a Review</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow-md rounded p-6 max-w-2xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Your Name"
            value={newReview.name}
            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
            className="border rounded px-4 py-2 mb-4 w-full"
          />
          <input
            type="text"
            placeholder="Course Name"
            value={newReview.course}
            onChange={(e) => setNewReview({ ...newReview, course: e.target.value })}
            className="border rounded px-4 py-2 mb-4 w-full"
          />
          <select
            value={newReview.rating}
            onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
            className="border rounded px-4 py-2 mb-4 w-full"
          >
            <option value={0}>Select Rating</option>
            <option value={1}>⭐</option>
            <option value={2}>⭐⭐</option>
            <option value={3}>⭐⭐⭐</option>
            <option value={4}>⭐⭐⭐⭐</option>
            <option value={5}>⭐⭐⭐⭐⭐</option>
          </select>
          <textarea
            placeholder="Write your review..."
            value={newReview.text}
            onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
            className="border rounded px-4 py-2 mb-4 w-full"
            rows="4"
          ></textarea>
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Submit Review
          </button>
        </form>

        {/* Display Reviews */}
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold mb-2">{r.course}</h3>
              <p className="text-gray-700 mb-2">"{r.text}"</p>
              <p className="text-sm text-gray-500">- {r.name}</p>
              <p className="text-yellow-500">{"⭐".repeat(r.rating)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default TestimonialsAndReviews;