import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function OnboardingPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome, {session.user.name}! Let&#39;s get started
        </h1>
        <p className="text-gray-600 mb-6">
          We're setting up your workspace...
        </p>
        
        <div className="space-y-4 mb-8">
          <div className="p-4 bg-gray-50 rounded-md">
            <p className="text-gray-700">Setting up your account</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-md">
            <p className="text-gray-700">Configuring preferences</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-md">
            <p className="text-gray-700">Preparing your dashboard</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Continue
          </Link>
          <Link
            href="/"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
          >
            Skip
          </Link>
        </div>
      </div>
    </div>
  );
}
