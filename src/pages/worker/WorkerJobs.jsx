import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, SlidersHorizontal } from "lucide-react";
import { useJobs } from "@/context/JobContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const WorkerJobs = () => {
  const { jobs, applyForJob } = useJobs();
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      <div className="container mx-auto px-6 py-8">
        {/* Search Bar + Banner */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="bg-gradient-to-r from-blue-50 via-orange-50 to-amber-50 rounded-3xl p-4">
            <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2 border border-gray-100 shadow-sm">
              <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-200 py-2 md:py-0">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Choose Category"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-200 py-2 md:py-0">
                <Search className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Choose your role"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <div className="flex-1 flex items-center px-4 w-full md:w-auto py-2 md:py-0">
                <MapPin className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="All Locations"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <Button className="w-full md:w-auto bg-blue-600 text-white hover:bg-blue-700 px-8 py-2 rounded-lg">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Popular Searches */}
        <div className="flex flex-wrap justify-center gap-2 items-center text-sm text-gray-500 mb-16">
          <span>Popular Searches:</span>
          {["Mason", "Carpenter", "Plumber", "Electrician"].map((tag, i) => (
            <Badge
              key={i}
              variant="secondary"
              className="bg-gray-100 text-gray-600 hover:bg-gray-200 font-normal px-4 py-1"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {/* Jobs Header & Filters */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-slate-900">
            Jobs Matching Your Search
          </h2>
          <Button
            variant="ghost"
            className="text-gray-500 gap-2 hover:bg-transparent hover:text-black"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-full px-6 h-9 text-sm">
            All Jobs
          </Button>
          <Button
            onClick={() => navigate("/applied-jobs")}
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm"
          >
            Applied Jobs
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-black rounded-full px-6 h-9 text-sm"
          >
            Saved Jobs
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.slice(0, 6).map((job) => (
            <Card
              key={job.id}
              className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-orange-100/80 via-white to-white relative"
            >
              <div className="absolute top-4 right-4 text-xs text-gray-400">
                Posted {job.posted}
              </div>
              <CardContent className="p-3">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="h-16 w-16 bg-gray-200 rounded-lg flex items-center justify-center shrink-0">
                    <div className="h-8 w-8 text-gray-400">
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
                    <h3 className="font-bold text-lg text-slate-900">
                      {job.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-5 w-full">
                      {job.company} | {job.location} • {job.type}
                    </p>
                    <div className="flex flex-wrap gap-4 mb-6 w-full">
                      {job.tags.map((tag, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="font-normal text-gray-500 border-gray-200 bg-white"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 text-sm mb-6">
                      <div>
                        <span className="block text-gray-400 text-xs">
                          Wage
                        </span>
                        <span className="font-semibold text-slate-800">
                          {job.wage}
                        </span>
                      </div>
                      <div>
                        <span className="block text-gray-400 text-xs">
                          Duration
                        </span>
                        <span className="font-semibold text-slate-800">
                          {job.duration}
                        </span>
                      </div>
                      <div>
                        <span className="block text-gray-400 text-xs">
                          Experience
                        </span>
                        <span className="font-semibold text-slate-800">
                          {job.experience}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-8 mr-6">
                      <div className="flex gap-7 items-center justify-center">
                        <Button
                          variant="ghost"
                          className="text-slate-900 bg-gray-100 hover:text-black text-sm h-9"
                        >
                          View Details
                        </Button>
                        <Button
                          onClick={() => applyForJob(job)}
                          disabled={job.applied}
                          className={`px-8 h-9 text-sm ${
                            job.applied
                              ? "bg-green-600 hover:bg-green-700"
                              : "bg-blue-600 hover:bg-blue-700"
                          } text-white`}
                        >
                          {job.applied ? "Applied" : "Apply"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkerJobs;
