import Link from "next/link";
import { isFeatureEnabled } from "@/lib/featureFlags";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { SignOutButton } from "./SignOutButton";

export default async function DashboardPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  const isBetaDashboard = isFeatureEnabled("ENABLE_BETA_DASHBOARD");
  const userPlan = session.user.plan || "Free";

  if (isBetaDashboard) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <nav className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded">BETA</span>
              </div>
              <div className="flex gap-4 items-center">
                <Link href="/settings" className="text-gray-600 hover:text-gray-900">
                  Settings
                </Link>
                <Link href="/" className="text-gray-600 hover:text-gray-900">
                  Home
                </Link>
                <SignOutButton />
              </div>
            </div>
          </div>
        </nav>
        
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome, {session.user.name}!</h2>
            <p className="text-gray-600">Experience our new and improved interface</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-500">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-gray-900">2</p>
              <p className="text-xs text-green-600 mt-1">↑ 100% growth</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-500">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Active Plan</h3>
              <p className="text-3xl font-bold text-gray-900 capitalize">{userPlan}</p>
              <p className="text-xs text-gray-500 mt-1">{userPlan === 'enterprise' ? 'Full access' : 'Upgrade available'}</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-500">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Projects</h3>
              <p className="text-3xl font-bold text-gray-900">0</p>
              <p className="text-xs text-gray-500 mt-1">Start your first</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Activity</h3>
              <p className="text-3xl font-bold text-gray-900">12</p>
              <p className="text-xs text-blue-600 mt-1">This week</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-lg">
              <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-indigo-600">
                <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
              </div>
              <div className="p-6">
                <p className="text-gray-500">No recent activity</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg">
              <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-purple-500 to-pink-600">
                <h2 className="text-lg font-semibold text-white">Quick Actions</h2>
              </div>
              <div className="p-6 space-y-3">
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  Create New Project
                </button>
                <button className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                  View Analytics
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex gap-4 items-center">
              <Link href="/settings" className="text-gray-600 hover:text-gray-900">
                Settings
              </Link>
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <SignOutButton />
            </div>
          </div>
        </div>
      </nav>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Welcome, {session.user.name}!</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-gray-900">2</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Active Plan</h3>
            <p className="text-3xl font-bold text-gray-900 capitalize">{userPlan}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-500 mb-2">Projects</h3>
            <p className="text-3xl font-bold text-gray-900">0</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <p className="text-gray-500">No recent activity</p>
          </div>
        </div>
      </div>
    </div>
  );
}
