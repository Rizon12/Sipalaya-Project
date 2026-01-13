import React from "react";
import { FaFacebook, FaLinkedin, FaInstagram } from "react-icons/fa";

function ContactUs() {
  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>

      {/* Contact Form */}
      <section className="mb-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">Send Us a Message</h2>
        <form className="bg-white shadow-md rounded p-6 grid gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <select className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <option>Select Purpose</option>
            <option>Course Inquiry</option>
            <option>Technical Support</option>
            <option>General Question</option>
          </select>
          <textarea
            placeholder="Your Message"
            rows="4"
            className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          ></textarea>
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Submit
          </button>
        </form>
      </section>

      {/* Location Details */}
      <section className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">Our Location</h2>
        <p className="text-gray-700 mb-2">Sipalaya Info Tech Pvt. Ltd.</p>
        <p className="text-gray-700 mb-2">Kathmandu, Nepal</p>
        <p className="text-gray-700 mb-2">Phone: +977-9800000000</p>
        <p className="text-gray-700 mb-2">Email: info@sipalaya.com</p>

        {/* Embedded Google Map */}
        <div className="mt-6">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.214!2d85.324!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDQzJzAzLjkiTiA4NcKwMTknMjYuNCJF!5e0!3m2!1sen!2snp!4v1610000000000!5m2!1sen!2snp"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Social Media Links */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-6">Connect With Us</h2>
        <div className="flex justify-center space-x-6 text-3xl text-gray-800">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="hover:text-blue-600" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-blue-700" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-pink-500" />
          </a>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;