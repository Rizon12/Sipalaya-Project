import React, { useState } from "react";

function StudentPortal() {
  // Sample enrolled courses
  const enrolledCourses = [
    { title: "Python for Beginners", progress: 70, certificate: true },
    { title: "React + Tailwind Mastery", progress: 40, certificate: false },
  ];

  // Sample assignments
  const assignments = [
    {
      course: "Python for Beginners",
      title: "Assignment 1",
      grade: "A",
      feedback: "Great work! Keep practicing loops.",
    },
    {
      course: "React + Tailwind Mastery",
      title: "Assignment 1",
      grade: "B+",
      feedback: "Good effort, improve component structure.",
    },
  ];

  // Attendance (simple example: present days)
  const attendance = {
    January: [2, 3, 5, 7, 10, 12, 15], // days attended
  };

  const [uploadedFile, setUploadedFile] = useState(null);

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Student Portal</h1>

      {/* Dashboard */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {enrolledCourses.map((course, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-xl font-bold mb-2">{course.title}</h3>
              <p className="text-gray-700 mb-2">
                Progress: {course.progress}%
              </p>
              <div className="w-full bg-gray-300 rounded-full h-2 mb-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              {course.certificate ? (
                <p className="text-green-600 font-semibold">Certificate Earned ✅</p>
              ) : (
                <p className="text-gray-500">Certificate Pending</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Assignment Submission */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Assignments</h2>
        <form className="bg-white shadow-md rounded p-6 mb-6">
          <label className="block mb-2 font-medium">Upload Assignment</label>
          <input
            type="file"
            onChange={(e) => setUploadedFile(e.target.files[0])}
            className="border rounded px-4 py-2 mb-4 w-full"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Submit
          </button>
          {uploadedFile && (
            <p className="mt-2 text-sm text-gray-600">
              Selected file: {uploadedFile.name}
            </p>
          )}
        </form>

        <div className="grid md:grid-cols-2 gap-6">
          {assignments.map((a, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold">{a.course} - {a.title}</h3>
              <p className="text-gray-700">Grade: {a.grade}</p>
              <p className="text-gray-600">Feedback: {a.feedback}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Attendance Tracking */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Attendance</h2>
        <div className="bg-white shadow-md rounded p-6">
          <h3 className="text-lg font-bold mb-4">January Attendance</h3>
          <div className="grid grid-cols-7 gap-2 text-center">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
              <div
                key={day}
                className={`p-2 rounded ${
                  attendance.January.includes(day)
                    ? "bg-green-400 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentPortal;