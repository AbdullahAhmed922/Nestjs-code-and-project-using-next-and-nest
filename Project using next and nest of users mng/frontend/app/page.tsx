import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 to-purple-600">
      
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-blue-600">User Manager</h1>
        </div>
      </nav>

      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-bold text-white mb-4">
            Welcome to User Management
          </h2>
          <p className="text-xl text-blue-100">
            Manage your users efficiently and easily
          </p>
        </div>

        <div className="flex gap-6 flex-wrap justify-center">
          
          <Link
            href="/users/create"
            className="bg-green-500 text-white px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-600 shadow-lg transition"
          >
            ➕ Create New User
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl">

          <Link href="/users">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              📋 View Users
            </h3>
            <p className="text-gray-600">See all users in one place</p>
          </div>
          </Link>
          <Link href="/users">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              ✏️ Edit Users
            </h3>
            <p className="text-gray-600">Update user information easily</p>
          </div>
          </Link>
          <Link href="/users">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-bold text-blue-600 mb-2">
              🗑️ Delete Users
            </h3>
            <p className="text-gray-600">Remove users from the system</p>
          </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
