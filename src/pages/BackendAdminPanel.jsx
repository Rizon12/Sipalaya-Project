import React, { useState } from "react";

function BackendAdminPanel() {
  // Sample users
  const [users, setUsers] = useState([
    { id: 1, role: "Student", name: "Ramesh", email: "ramesh@example.com" },
    { id: 2, role: "Instructor", name: "Sita", email: "sita@example.com" },
  ]);

  const [newUser, setNewUser] = useState({ role: "Student", name: "", email: "" });

  // Sample payments
  const payments = [
    { id: 1, student: "Ramesh", course: "Python", amount: "$200", status: "Paid" },
    { id: 2, student: "Sita", course: "React", amount: "$300", status: "Pending" },
  ];

  // Sample courses
  const courses = [
    { id: 1, title: "Python for Beginners", status: "Pending Approval" },
    { id: 2, title: "React + Tailwind Mastery", status: "Approved" },
  ];

  // Sample assignments
  const assignments = [
    { id: 1, student: "Ramesh", course: "Python", grade: "A" },
    { id: 2, student: "Sita", course: "React", grade: "B+" },
  ];

  // Add new user
  const addUser = (e) => {
    e.preventDefault();
    if (newUser.name && newUser.email) {
      setUsers([...users, { id: users.length + 1, ...newUser }]);
      setNewUser({ role: "Student", name: "", email: "" });
    }
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">Backend Admin Panel</h1>

      {/* User Management */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">User Management</h2>
        <form onSubmit={addUser} className="flex gap-4 mb-6">
          <select
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            className="border rounded px-4 py-2"
          >
            <option>Student</option>
            <option>Instructor</option>
          </select>
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            className="border rounded px-4 py-2"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            className="border rounded px-4 py-2"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
          >
            Add User
          </button>
        </form>

        <div className="grid md:grid-cols-2 gap-6">
          {users.map((u) => (
            <div key={u.id} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold">{u.name}</h3>
              <p className="text-gray-700">{u.role}</p>
              <p className="text-gray-600">{u.email}</p>
              <button
                onClick={() => deleteUser(u.id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Financial Management */}
      <section className="mb-16">
        <h2 className="text-2xl font-semibold mb-6">Financial Management</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {payments.map((p) => (
            <div key={p.id} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold">{p.course}</h3>
              <p className="text-gray-700">Student: {p.student}</p>
              <p className="text-gray-700">Amount: {p.amount}</p>
              <p className={`font-semibold ${p.status === "Paid" ? "text-green-600" : "text-red-600"}`}>
                Status: {p.status}
              </p>
            </div>
          ))}
        </div>
        <button className="mt-6 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition">
          Generate Financial Report
        </button>
      </section>

      {/* Content Management */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Content Management</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {courses.map((c) => (
            <div key={c.id} className="bg-white shadow-md rounded p-6">
              <h3 className="text-lg font-bold">{c.title}</h3>
              <p className="text-gray-700">Status: {c.status}</p>
              <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
                Approve
              </button>
              <button className="mt-4 ml-2 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
                Edit
              </button>
            </div>
          ))}
        </div>

        <h3 className="text-xl font-semibold mb-4">Assignments & Grades</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {assignments.map((a) => (
            <div key={a.id} className="bg-white shadow-md rounded p-6">
              <p className="text-gray-700">Student: {a.student}</p>
              <p className="text-gray-700">Course: {a.course}</p>
              <p className="text-gray-700">Grade: {a.grade}</p>
              <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
                Update Grade
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default BackendAdminPanel;