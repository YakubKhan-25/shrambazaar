import React from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown, MoreVertical, Clock, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../../components/footer";

const ContractorDashboard = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-rose-50 font-sans px-5">
        <nav className="w-full border-b border-white/70 bg-white/70 backdrop-blur-xl py-4">
          <div className="container mx-auto flex items-center justify-between px-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-orange-400"></div>
              <span className="text-xl font-bold text-slate-900">
                Logoipsum
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <Link
                to="/contractor/dashboard"
                className="text-black font-semibold"
              >
                Dashboard
              </Link>
              <Link to="/contractor/jobs" className="hover:text-black">
                Jobs
              </Link>
              <Link to="/contractor/messages" className="hover:text-black">
                Message
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/contractor/post-job">
                <Button className="bg-black hover:bg-black/90 text-white rounded-full px-6 shadow-[0_16px_40px_rgba(15,23,42,0.45)]">
                  Post a Job
                </Button>
              </Link>
              <button className="hidden md:inline-flex relative items-center justify-center text-slate-500 hover:text-slate-900">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-orange-500 text-[10px] leading-none flex items-center justify-center text-white">
                  4
                </span>
              </button>

              <div className="flex items-center gap-2 cursor-pointer">
                <div className="text-right hidden md:block">
                  <span className="block text-sm font-bold text-slate-900">
                    Recruiter name
                  </span>
                  <span className="block text-xs text-gray-500">
                    Company name
                  </span>
                </div>
                <Avatar className="h-10 w-10">
                  <AvatarImage src="" />
                  <AvatarFallback>RN</AvatarFallback>
                </Avatar>

                <div className="flex items-center gap-1 text-xs text-gray-500 ml-2">
                  <span>EN</span>
                  <img
                    src="https://flagcdn.com/w20/us.png"
                    alt="US"
                    className="h-3 w-4 object-cover"
                  />
                  <ChevronDown className="h-3 w-3" />
                </div>
              </div>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 md:px-6 py-8 mt-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-13">
            <div className="flex items-center gap-6">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-600 to-orange-400"></div>
              <div>
                <h1 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight">
                  Welcome back, Recruiter
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Track your jobs, applications and interviews in one beautiful
                  view.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/80 border border-gray-200 px-3 py-1.5 text-xs text-slate-600 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                <span>Live roles today</span>
                <span className="font-semibold text-slate-900">12</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-18">
            <div className="bg-white/90 rounded-2xl p-6 border border-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <span className="font-semibold text-slate-900">
                    Candidate Overview
                  </span>
                </div>
                <MoreVertical className="h-4 w-4 text-gray-400 cursor-pointer" />
              </div>

              <div className="flex items-center justify-between">
                {/* Donut Chart Simulation */}
                <div className="relative h-32 w-32">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full transform -rotate-90"
                  >
                    <path
                      className="text-gray-200"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="text-slate-800"
                      strokeDasharray="85, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                  </svg>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                      <span className="text-2xl font-bold text-slate-900">
                        140
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 ml-5">Applied</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-slate-900"></div>
                      <span className="text-2xl font-bold text-slate-900">
                        25
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 ml-5">
                      Shortlisted
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/90 rounded-2xl p-6 border border-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-amber-50 rounded-lg text-amber-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="2"
                        y="7"
                        width="20"
                        height="14"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </span>
                  <span className="font-semibold text-slate-900">Jobs</span>
                </div>
                <MoreVertical className="h-4 w-4 text-gray-400 cursor-pointer" />
              </div>

              <div className="flex items-center justify-between">
                {/* Donut Chart Simulation */}
                <div className="relative h-32 w-32">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full transform -rotate-90"
                  >
                    <path
                      className="text-gray-300"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="text-gray-400"
                      strokeDasharray="70, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="text-slate-800"
                      strokeDasharray="50, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                      <span className="text-lg font-bold text-slate-900">
                        12
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500 ml-5 block">
                      Active
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-slate-600"></div>
                      <span className="text-lg font-bold text-slate-900">
                        5
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500 ml-5 block">
                      Closed
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-slate-400"></div>
                      <span className="text-lg font-bold text-slate-900">
                        02
                      </span>
                    </div>
                    <span className="text-[10px] text-gray-500 ml-5 block">
                      Draft
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/90 rounded-2xl p-6 border border-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-rose-50 rounded-lg text-rose-600">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span className="font-semibold text-slate-900">
                    Scheduled Interviews
                  </span>
                </div>
                <MoreVertical className="h-4 w-4 text-gray-400 cursor-pointer" />
              </div>

              <div className="flex justify-between mb-6 text-xs text-gray-500">
                <div className="flex flex-col items-center gap-1">
                  <span>Sun</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>Mon</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>Tue</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1 bg-black text-white p-2 rounded-lg -mt-2 shadow-sm">
                  <span>Wed</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>Thu</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>Fri</span>
                  <span>24</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <span>Sat</span>
                  <span>24</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm text-slate-900">
                        Ravi Kumar
                      </span>
                      <span className="text-[10px] text-gray-500">
                        4:00 pm - 5:00pm
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Role name</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-sm text-slate-900">
                        Ravi Kumar
                      </span>
                      <span className="text-[10px] text-gray-500">
                        4:00 pm - 5:00pm
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-400">Role name</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full bg-[#050509] text-white py-16 px-15">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-semibold mb-4 tracking-tight">
                Hire faster from anywhere.
              </h2>
              <p className="text-gray-400 mb-8 text-sm md:text-base">
                Whether you're searching for a job or hiring talent, manage
                everything from your phone in minutes.
              </p>
              <Button className="bg-white text-black hover:bg-gray-100 h-11 px-8 rounded-full gap-2 shadow-[0_18px_45px_rgba(15,23,42,0.7)]">
                <span>Download Mobile App</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
              </Button>
            </div>
            <div className="relative">
              <div className="flex gap-4">
                <div className="w-40 h-80 bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-700 rounded-[2rem] border border-white/10 transform -rotate-12 shadow-2xl flex items-center justify-center">
                  <div className="text-white text-sm text-center px-4">
                    View and manage all your roles
                  </div>
                </div>
                <div className="w-40 h-80 bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-700 rounded-[2rem] border border-white/10 transform rotate-6 shadow-2xl mt-8 flex items-center justify-center">
                  <div className="text-white text-sm text-center px-4">
                    Chat with candidates on the go
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default ContractorDashboard;
