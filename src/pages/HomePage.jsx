import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-orange-100 text-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-orange-500">Logic Loom</h1>
        <nav className="space-x-6">
          <Link to="/" className="text-gray-700 hover:text-orange-500">Home</Link>
          <Link to="/login" className="text-gray-700 hover:text-orange-500">Login</Link>
          <Link to="/signup" className="text-gray-700 hover:text-orange-500">Signup</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center flex-grow text-center px-6">
        <h2 className="text-6xl font-extrabold text-orange-500 mb-4">Logic Loom</h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          A beautiful, modern Learning Management System designed to connect students and teachers in a seamless, interactive environment.
        </p>
        <div className="space-x-4">
          <Link to="/login" className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold transition">
            Login
          </Link>
          <Link to="/signup" className="bg-pink-400 hover:bg-pink-500 text-white px-6 py-2 rounded-lg font-semibold transition">
            Signup
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-6">
        <h3 className="text-3xl font-bold text-center text-orange-500 mb-12">Why Choose Logic Loom?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-orange-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-orange-500 mb-2">Student Dashboard</h4>
            <p className="text-gray-600">Track courses, assignments, and progress with ease.</p>
          </div>
          <div className="bg-orange-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-orange-500 mb-2">Teacher Dashboard</h4>
            <p className="text-gray-600">Manage classes, assignments, and student reports effortlessly.</p>
          </div>
          <div className="bg-orange-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-orange-500 mb-2">Attendance Management</h4>
            <p className="text-gray-600">Seamlessly track and manage attendance records.</p>
          </div>
          <div className="bg-orange-50 p-8 rounded-xl shadow hover:shadow-lg transition">
            <h4 className="text-xl font-semibold text-orange-500 mb-2">Reports & Analytics</h4>
            <p className="text-gray-600">Gain insights into performance and progress instantly.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-100 text-gray-700 text-center py-6 mt-auto">
        <p>&copy; {new Date().getFullYear()} Logic Loom. All rights reserved.</p>
      </footer>
    </div>
  );
}
