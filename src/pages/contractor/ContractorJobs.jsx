import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, SlidersHorizontal, Bell } from "lucide-react";
import { useJobs } from "@/context/JobContext";
import { Link, useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronDown } from "lucide-react";

const ContractorJobs = () => {
  const { jobs } = useJobs();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-rose-50 font-roboto px-5">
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
            <Link to="/contractor/jobs" className="text-black font-semibold">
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

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto mb-10">
          <div className="bg-gradient-to-r from-blue-50 via-orange-50 to-amber-50 rounded-3xl p-4">
            <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 border border-gray-100 shadow-sm">
              <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-200 py-2 md:py-0">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search by job title"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-200 py-2 md:py-0">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Filter by status"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <div className="flex-1 flex items-center px-4 w-full md:w-auto py-2 md:py-0">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="All locations"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <Button className="w-full md:w-auto bg-black text-white hover:bg-black/90 px-8 py-2 rounded-lg">
                Search
              </Button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Jobs you have posted
          </h2>
          <Button
            variant="ghost"
            className="text-gray-500 gap-2 hover:bg-transparent hover:text-black"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        <div className="flex gap-4 mb-10">
          <Button className="bg-black text-white hover:bg-black/90 rounded-full px-6 h-9 text-sm font-normal">
            All Jobs
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm font-normal"
          >
            Active
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm font-normal"
          >
            Closed
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm font-normal"
          >
            Draft
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-orange-100/80 via-white to-white rounded-2xl relative"
            >
              <div className="absolute top-4 right-4 text-xs text-gray-400">
                Posted {job.posted}
              </div>
              <div className="p-4">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="h-12 w-12 bg-gray-200 rounded-lg flex items-center justify-center shrink-0">
                    <div className="h-6 w-6 text-gray-400">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-full h-full"
                      >
                        <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 mb-1">
                      {job.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-3">
                      {job.company} | {job.location} • {job.type}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {job.tags &&
                        job.tags.map((tag, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="font-normal text-xs text-gray-500 border-gray-200 bg-white"
                          >
                            {tag}
                          </Badge>
                        ))}
                    </div>

                    <div className="grid grid-cols-2 text-xs mb-7 gap-3">
                      <div className="flex flex-col gap-1">
                        <span className="block text-gray-400 text-[13.5px]">
                          Wage
                        </span>
                        <span className="font-semibold text-slate-800 text-[13px]">
                          {job.wage}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="block text-gray-400 text-[13.5px]">
                          Duration
                        </span>
                        <span className="font-semibold text-slate-800 text-[13px]">
                          {job.duration}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="block text-gray-400 text-[13.5px]">
                          Experience
                        </span>
                        <span className="font-semibold text-slate-800 text-[13px]">
                          {job.experience}
                        </span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="block text-gray-400 text-[13.5px]">
                          Openings
                        </span>
                        <span className="font-semibold text-slate-800 text-[13px]">
                          {job.openings}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-7">
                      <div className="text-[11px]">
                        <span className="block text-gray-400">
                          Apply by {job.deadline}
                        </span>
                      </div>
                      <div className="flex gap-3 items-center">
                        <Button className="text-xs font-medium text-white cursor-pointer ">
                          View applicants
                        </Button>
                        <Button
                          onClick={() =>
                            navigate(`/contractor/edit-job/${job.id}`)
                          }
                          className="bg-black hover:bg-black/90 text-white px-5 h-8 text-xs rounded-lg"
                        >
                          Edit Job
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContractorJobs;
