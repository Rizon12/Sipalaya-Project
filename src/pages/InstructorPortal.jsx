import React, { useState } from "react";

function InstructorPortal() {
  // Sample courses
  const [courses, setCourses] = useState([
    { id: 1, title: "Python for Beginners", students: 30, progress: "70%" },
    { id: 2, title: "React + Tailwind Mastery", students: 25, progress: "40%" },
  ]);

  const [newCourse, setNewCourse] = useState("");

  // Sample assignments
  const assignments = [
    {
      student: "Ramesh",
      course: "Python for Beginners",
      submission: "Assignment 1.pdf",
      feedback: "Well done, keep improving!",
      grade: "A",
    },
    {
      student: "Sita",
      course: "React + Tailwind Mastery",
      submission: "Assignment 1.docx",
      feedback: "Good effort, refine component structure.",
      grade: "B+",
    },
  ];

  const [uploadedFile, setUploadedFile] = useState(null);

  // Add new course
  const addCourse = (e) => {
    e.preventDefault();
    if (newCourse.trim()) {
      setCourses([
        ...courses,
        { id: courses.length + 1, title: newCourse, students: 0, progress: "0%" },
      ]);
      setNewCourse("");
    }
  };

  // Delete course
  const deleteCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Instructor Portal</h1>

      {/* Dashboard: Manage Courses */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Course Management</h2>
        <form onSubmit={addCourse} className="flex gap-4 mb-6">
          <input
            type="text"
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
            placeholder="New Course Title"
            className="border rounded px-4 py-2 flex-1"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Add Course
          </button>
        </form>

        <div className="grid md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white shadow-md rounded p-6">
              <h3 className="text-xl font-bold mb-2">{course.title}</h3>
              <p className="text-gray-700">Students Enrolled: {course.students}</p>
              <p className="text-gray-700">Progress: {course.progress}</p>
              <button
                onClick={() => deleteCourse(course.id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Resource Upload */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Upload Resources</h2>
        <form className="bg-white shadow-md rounded p-6">
          <input
            type="file"
            onChange={(e) => setUploadedFile(e.target.files[0])}
            className="border rounded px-4 py-2 mb-4 w-full"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Upload
          </button>
          {uploadedFile && (
            <p className="mt-2 text-sm text-gray-600">
              Selected file: {uploadedFile.name}
            </p>
          )}
        </form>
      </section>

      {/* Assignment Grading */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Assignment Grading</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {assignments.map((a, idx) => (
            <div key={idx} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold">{a.course}</h3>
              <p className="text-gray-700">Student: {a.student}</p>
              <p className="text-gray-700">Submission: {a.submission}</p>
              <p className="text-gray-700">Grade: {a.grade}</p>
              <p className="text-gray-600">Feedback: {a.feedback}</p>
              <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
                Update Feedback
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default InstructorPortal;