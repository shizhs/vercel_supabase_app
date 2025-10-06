import { getUser } from '@/lib/auth-server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function Home() {
  const user = await getUser();

  // If user is authenticated, redirect to appropriate dashboard
  if (user) {
    if (user.role === 'admin') {
      redirect('/admin/dashboard');
    } else {
      redirect('/customer/dashboard');
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Welcome to Our App</h1>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Authentication Demo
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              A Next.js application with JWT authentication and role-based access control
            </p>
            
            <div className="max-w-3xl mx-auto">
              <div className="bg-white shadow rounded-lg p-6 mb-8">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Demo Credentials</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h4 className="font-semibold text-red-800 mb-2">Admin Account</h4>
                    <p className="text-sm text-red-700">
                      <strong>Email:</strong> admin@example.com<br />
                      <strong>Password:</strong> admin123<br />
                      <strong>Role:</strong> Admin
                    </p>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">Customer Account</h4>
                    <p className="text-sm text-blue-700">
                      <strong>Email:</strong> customer@example.com<br />
                      <strong>Password:</strong> customer123<br />
                      <strong>Role:</strong> Customer
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Features</h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    JWT-based authentication with secure HTTP-only cookies
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Role-based access control (Admin/Customer)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Automatic redirects based on authentication state
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Protected routes with middleware
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    Separate dashboards for different user roles
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/login"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
