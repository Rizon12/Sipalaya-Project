import React, { useState, useEffect } from "react";

function Home() {
  // Rotating banner slides
  const slides = [
    {
      title: "Web Development",
      subtitle: "Master React, Node.js, and more",
      cta: "Enroll Now",
    },
    {
      title: "Special Offer",
      subtitle: "10% off for January batch!",
      cta: "View Courses",
    },
    {
      title: "New Python Course Launched",
      subtitle: "Learn Python from industry experts",
      cta: "Schedule a Demo",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Main Banner */}
      <section className="bg-gray-800 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">{slides[currentSlide].title}</h1>
        <p className="text-lg mb-6">{slides[currentSlide].subtitle}</p>
        <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded font-semibold hover:bg-yellow-500 transition">
          {slides[currentSlide].cta}
        </button>
      </section>

      {/* Highlight Features */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-xl font-semibold mb-2">IT Training</h3>
            <p>Hands-on training in latest technologies.</p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-xl font-semibold mb-2">Certification Prep</h3>
            <p>Guidance for global IT certifications.</p>
          </div>
          <div className="bg-white shadow-md p-6 rounded">
            <h3 className="text-xl font-semibold mb-2">Corporate Workshops</h3>
            <p>Upskill your workforce with tailored programs.</p>
          </div>
        </div>

        {/* Success Metrics */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="bg-gray-800 text-white p-6 rounded">
            <h3 className="text-2xl font-bold">5000+</h3>
            <p>Students Trained</p>
          </div>
          <div className="bg-gray-800 text-white p-6 rounded">
            <h3 className="text-2xl font-bold">90%</h3>
            <p>Placement Rate</p>
          </div>
          <div className="bg-gray-800 text-white p-6 rounded">
            <h3 className="text-2xl font-bold">Top Companies</h3>
            <p>Students placed globally</p>
          </div>
        </div>
      </section>

      {/* Search Functionality */}
      <section className="py-16 px-6 bg-white shadow-inner">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Find Your Course
        </h2>
        <form className="max-w-3xl mx-auto grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Keyword (e.g., Python)"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <select className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <option>Category</option>
            <option>Programming</option>
            <option>Design</option>
            <option>Networking</option>
          </select>
          <select className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <option>Skill Level</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <button
            type="submit"
            className="md:col-span-3 bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Search
          </button>
        </form>
      </section>
    </div>
  );
}

export default Home;