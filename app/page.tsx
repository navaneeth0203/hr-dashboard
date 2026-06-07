"use client";
import { useRouter } from "next/navigation";
import { ShieldCheck, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F5F3FF] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-xl bg-[#4F3CC9] flex items-center justify-center text-white font-bold text-lg">
            HR
          </div>
          <span className="text-3xl font-bold text-gray-900">Pulse</span>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">Welcome Back</h1>
          <p className="text-gray-500 text-sm text-center mb-8">Select your portal to continue</p>

          <div className="space-y-4">
            {/* HR Admin */}
            <button
              onClick={() => router.push("/dashboard")}
              className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-transparent bg-[#EDE9FF] hover:border-[#4F3CC9] hover:bg-[#E4DFFF] transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#4F3CC9] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <ShieldCheck size={22} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">HR Admin Portal</p>
                <p className="text-xs text-gray-500 mt-0.5">Manage employees, attendance, payroll & more</p>
              </div>
              <span className="ml-auto text-[#4F3CC9] font-bold text-lg">→</span>
            </button>

            {/* Employee */}
            <button
              onClick={() => router.push("/employee/dashboard")}
              className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-transparent bg-gray-50 hover:border-[#4F3CC9] hover:bg-[#F5F3FF] transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gray-200 flex items-center justify-center shrink-0 group-hover:bg-[#4F3CC9] transition-colors group-hover:scale-105 transition-transform">
                <User size={22} className="text-gray-600 group-hover:text-white transition-colors" />
              </div>
              <div className="text-left">
                <p className="font-bold text-gray-900">Employee Portal</p>
                <p className="text-xs text-gray-500 mt-0.5">View attendance, payslips, leaves & profile</p>
              </div>
              <span className="ml-auto text-gray-400 font-bold text-lg group-hover:text-[#4F3CC9] transition-colors">→</span>
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            HR Pulse — Internal Portal · All rights reserved
          </p>
        </div>
      </div>
    </div>
  );
}
