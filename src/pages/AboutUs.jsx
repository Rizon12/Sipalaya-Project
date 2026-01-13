import React from "react";

function AboutUs() {
  const instructors = [
    {
      name: "John Doe",
      photo: "/instructor1.jpg",
      qualifications: "MSc Computer Science, Cisco Certified",
      achievements: "10+ years teaching Python & Java",
    },
    {
      name: "Jane Smith",
      photo: "/instructor2.jpg",
      qualifications: "B.Tech IT, Microsoft Certified Trainer",
      achievements: "Specialist in React & Web Development",
    },
    {
      name: "Raj Sharma",
      photo: "/instructor3.jpg",
      qualifications: "PhD Data Science, AWS Certified",
      achievements: "Published 5 research papers in AI",
    },
  ];

  const partners = [
    { name: "Microsoft", logo: "/microsoft.png" },
    { name: "Cisco", logo: "/cisco.png" },
    { name: "Infosys", logo: "/infosys.png" },
    { name: "TCS", logo: "/tcs.png" },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">About Us</h1>

      {/* Company Overview */}
      <section className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-4">Company Overview</h2>
        <p className="text-gray-700 mb-4">
          <strong>Mission:</strong> To empower students with cutting-edge IT skills and prepare them for global opportunities.
        </p>
        <p className="text-gray-700 mb-4">
          <strong>Vision:</strong> To be a leading IT training institute recognized for innovation and excellence.
        </p>
        <p className="text-gray-700">
          <strong>History:</strong> Founded in 2015, Sipalaya Info Tech has trained over 5,000 students and partnered with top IT firms. 
          Our milestones include launching specialized courses in Data Science, expanding into corporate workshops, and achieving a 90% placement rate.
        </p>
      </section>

      {/* Team Introduction */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold text-center mb-8">Meet Our Instructors</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {instructors.map((inst, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6 text-center">
              <img
                src={inst.photo}
                alt={inst.name}
                className="h-24 w-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-bold">{inst.name}</h3>
              <p className="text-gray-600">{inst.qualifications}</p>
              <p className="text-sm text-gray-500 mt-2">{inst.achievements}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partnerships & Affiliations */}
      <section>
        <h2 className="text-2xl font-semibold text-center mb-8">Our Partnerships & Affiliations</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 w-auto mb-2"
              />
              <p className="text-gray-700 font-medium">{partner.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutUs;