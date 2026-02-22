import React from "react";
import { Button } from "@/components/ui/button";
import { Search, Phone, ChevronDown, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const ContractorMessages = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-rose-50 font-sans">
      <nav className="w-full border-b border-white/70 bg-white/70 backdrop-blur-xl py-4">
        <div className="container mx-auto flex items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-orange-400"></div>
            <span className="text-xl font-bold text-slate-900">Logoipsum</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link to="/contractor/dashboard" className="hover:text-black">
              Dashboard
            </Link>
            <Link to="/contractor/jobs" className="hover:text-black">
              Jobs
            </Link>
            <Link
              to="/contractor/messages"
              className="text-black font-semibold"
            >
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

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-blue-50 via-orange-50 to-amber-50 rounded-3xl p-4">
            <div className="bg-white rounded-2xl p-2 flex items-center gap-2 border border-gray-100 shadow-sm">
              <div className="flex-1 flex items-center px-4">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search by worker or job title"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <Button className="bg-black text-white hover:bg-black/90 px-8 py-2 rounded-lg h-10">
                Search
              </Button>
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600 gap-1 px-1">
              <span>Keep track of conversations with workers easily.</span>
              <span className="hidden sm:inline">
                Stay on top of ongoing chats and new replies.
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Button className="bg-black text-white hover:bg-black/90 rounded-full px-6 h-9 text-sm font-normal whitespace-nowrap">
            Ongoing
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm font-normal whitespace-nowrap"
          >
            All message
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm font-normal whitespace-nowrap"
          >
            Unread Message
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-orange-100/80 via-white to-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-4">
                <Avatar className="h-12 w-12 bg-gray-200">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-gray-200"></AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-slate-900">Worker Name</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Job Title •{" "}
                    <span className="text-green-600">Active Now</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-white rounded-xl p-4 border border-gray-100">
              <div>
                <span className="block text-[11px] text-gray-400 mb-1">
                  You
                </span>
                <p className="text-slate-800 text-sm">
                  Can you share your availability for tomorrow?
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Button className="bg-black text-white hover:bg-black/90 px-6 h-9 text-sm rounded-lg">
                  Continue Chat
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractorMessages;
