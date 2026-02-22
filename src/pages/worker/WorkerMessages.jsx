import React from "react";
import { Button } from "@/components/ui/button";
import { Search, Phone } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const WorkerMessages = () => {
  return (
    <div className="w-full bg-white min-h-screen pb-20">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-gradient-to-r from-blue-50 via-orange-50 to-amber-50 rounded-3xl p-4">
            <div className="bg-white rounded-2xl p-2 flex items-center gap-2 border border-gray-100 shadow-sm">
              <div className="flex-1 flex items-center px-4">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search by Name or Title"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <Button className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-2 rounded-lg h-10">
                Search
              </Button>
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600 gap-1 px-1">
              <span>Find conversations with recruiters and keep track easily.</span>
              <span className="hidden sm:inline">
                Stay on top of ongoing chats and new replies.
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-full px-6 h-9 text-sm font-normal whitespace-nowrap">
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
                  <h3 className="font-semibold text-slate-900">
                    Recruiter Name
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Company Name | Job Name •{" "}
                    <span className="text-green-600">Active Now</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-white rounded-xl p-4 border border-gray-100">
              <div>
                <span className="block text-[11px] text-gray-400 mb-1">You</span>
                <p className="text-slate-800 text-sm">
                  Okay sir, what will be the daily wage?
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Button className="bg-blue-600 text-white hover:bg-blue-700 px-6 h-9 text-sm rounded-lg">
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

export default WorkerMessages;
