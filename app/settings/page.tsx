import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/mockData";
import { SignOutButton } from "../dashboard/SignOutButton";

export default async function SettingsPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  const user = getCurrentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-900">Settings</h1>
            <div className="flex gap-4 items-center">
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
                Dashboard
              </Link>
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <SignOutButton />
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Account Settings</h2>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                defaultValue={user?.name || "Guest"}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                defaultValue={user?.email || ""}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Plan
              </label>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-md">
                <span className="font-medium text-gray-900">{user?.plan || "Free"} Plan</span>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                  Upgrade
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Theme
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                defaultValue={user?.preferences?.theme || "light"}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Language
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                defaultValue={user?.preferences?.language || "en"}
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="emailNotifications"
                className="mr-2"
                defaultChecked={user?.preferences?.emailNotifications ?? false}
              />
              <label htmlFor="emailNotifications" className="text-sm text-gray-700">
                Enable email notifications
              </label>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
