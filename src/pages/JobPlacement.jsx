import React from "react";

function JobPlacement() {
  const partners = [
    { name: "Microsoft", logo: "/microsoft.png" },
    { name: "Cisco", logo: "/cisco.png" },
    { name: "Infosys", logo: "/infosys.png" },
    { name: "TCS", logo: "/tcs.png" },
  ];

  const jobs = [
    {
      title: "Frontend Developer",
      company: "Tech Solutions",
      deadline: "Jan 20, 2026",
      description: "Work with React, Tailwind, and modern frontend stacks.",
    },
    {
      title: "Data Analyst",
      company: "Analytics Hub",
      deadline: "Feb 5, 2026",
      description: "Analyze datasets, build dashboards, and support decision-making.",
    },
    {
      title: "Graphic Designer",
      company: "Creative Studio",
      deadline: "Jan 25, 2026",
      description: "Design marketing materials using Adobe Photoshop & Illustrator.",
    },
  ];

  const alumniStories = [
    {
      name: "Ramesh Shrestha",
      photo: "/alumni1.jpg",
      story: "After completing the Python course, Ramesh secured a Data Analyst role at Infosys.",
    },
    {
      name: "Sita Gurung",
      photo: "/alumni2.jpg",
      story: "Sita transitioned into frontend development at TCS after finishing React + Tailwind Mastery.",
    },
    {
      name: "Anil Magar",
      photo: "/alumni3.jpg",
      story: "Anil joined Microsoft as a Cloud Engineer after completing our AWS training program.",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Job Placement</h1>

      {/* Placement Assistance */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Placement Assistance</h2>
        <p className="text-gray-700 text-center mb-8">
          We collaborate with leading IT firms to provide placement services including resume workshops,
          interview preparation, and direct referrals.
        </p>
        <div className="flex flex-wrap justify-center gap-8">
          {partners.map((partner, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <img src={partner.logo} alt={partner.name} className="h-16 w-auto mb-2" />
              <p className="text-gray-700 font-medium">{partner.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job Listings */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6 text-center">Job Listings</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map((job, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-xl font-bold mb-2">{job.title}</h3>
              <p className="text-gray-700 mb-2">{job.company}</p>
              <p className="text-gray-600 mb-2">{job.description}</p>
              <p className="text-sm text-gray-500">Deadline: {job.deadline}</p>
              <button className="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Alumni Success Stories */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 text-center">Alumni Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {alumniStories.map((alumni, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6 text-center">
              <img
                src={alumni.photo}
                alt={alumni.name}
                className="h-24 w-24 rounded-full mx-auto mb-4"
              />
              <h3 className="text-lg font-bold">{alumni.name}</h3>
              <p className="text-gray-600 mt-2">{alumni.story}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default JobPlacement;