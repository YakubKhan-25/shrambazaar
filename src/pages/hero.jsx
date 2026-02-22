import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Smartphone, MoveRight } from "lucide-react";
import { useJobs } from "@/context/JobContext";

const Hero = () => {
  const { jobs, applyForJob } = useJobs();

  return (
    <div className="w-full bg-white px-5 font-roboto">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-white to-gray-50/50">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Find Jobs. Hire Workers. Build Faster.
          </h1>
          <p className="text-slate-500 mb-12 text-md max-w-2xl mx-auto">
            Hire trusted labour or apply for jobs in just a few clicks.
          </p>

          {/* Search Bar */}

          <div className="max-w-4xl mx-auto mb-3">
            <div className="bg-gradient-to-r from-blue-50 via-orange-50 to-amber-50 rounded-3xl p-4">
              <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border p-2 flex flex-col md:flex-row items-center gap-2 mb-2">
                <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-100 py-2 md:py-0">
                  <Search className="h-5 w-5 text-gray-400 mr-4" />
                  <input
                    type="text"
                    placeholder="Choose Category"
                    className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
                  />
                </div>
                <div className="flex-1 flex items-center px-4 w-full md:w-auto border-b md:border-b-0 md:border-r border-gray-100 py-2 md:py-0">
                  <Search className="h-5 w-5 text-gray-400 mr-6" />
                  <input
                    type="text"
                    placeholder="Choose your role"
                    className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
                  />
                </div>
                <div className="flex-1 flex items-center px-4 w-full md:w-auto py-2 md:py-0">
                  <MapPin className="h-5 w-5 text-gray-400 mr-6" />
                  <input
                    type="text"
                    placeholder="All Locations"
                    className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400"
                  />
                </div>
                <Button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-lg">
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* Popular Searches */}
          {/* <div className="flex flex-wrap justify-center gap-2 items-center text-sm text-gray-500">
            <span>Popular Searches:</span>
            {["Mason", "Mason", "Mason", "Mason"].map((tag, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="bg-gray-100 text-gray-600 hover:bg-gray-200 font-normal px-4 py-1"
              >
                {tag}
              </Badge>
            ))}
          </div> */}
        </div>
      </section>

      {/* Work Type Section */}
      <section className="py-5 text-black">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-3">
            <div className="w-full">
              <h2 className="text-2xl text-center md:text-3xl font-semibold mb-4">
                Choose Your Work Type
              </h2>
              <p className="text-gray-400 text-center text-md">
                Explore thousands of job opportunities across various sectors.
                Find the role that fits your skills best.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Skilled Workers",
                desc: "Masons, Carpenters, Electricians",
                count: "1.2k+ Jobs",
                img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&auto=format&fit=crop&q=60",
              },
              {
                title: "Support Workers",
                desc: "Helpers, Cleaners, Loaders",
                count: "850+ Jobs",
                img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&auto=format&fit=crop&q=60",
              },
              {
                title: "Site Workforce",
                desc: "Supervisors, Foremen, Safety",
                count: "500+ Jobs",
                img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=60",
              },
              {
                title: "Machinery Staff",
                desc: "Operators, Mechanics, Drivers",
                count: "320+ Jobs",
                img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&auto=format&fit=crop&q=60",
              },
              {
                title: "Drivers & Transport",
                desc: "Truck, Van, Heavy Vehicle",
                count: "450+ Jobs",
                img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&auto=format&fit=crop&q=60",
              },
              {
                title: "Site Support Staff",
                desc: "Security, Canteen, Admin",
                count: "200+ Jobs",
                img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=60",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl aspect-[5/2.5] cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90 transition-opacity duration-300" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-start mb-0">
                      <h3 className="text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                      <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <MoveRight className="text-white h-5 w-5 -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                      {item.desc}
                    </p>
                    <Badge
                      variant="secondary"
                      className="bg-white/10 text-white hover:bg-white/20 border-0 backdrop-blur-md"
                    >
                      {item.count}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Section */}
      <section className="py-14 mt-14 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
              Latest Featured Opportunities
            </h2>
            <p className="text-slate-500">
              Discover the latest job openings from top employers. Apply to
              roles that match your career goals.
            </p>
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
          <div className="mt-12 text-center">
            <Button
              variant="outline"
              className="border-slate-200 text-slate-700 py-7 rounded-full hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all text-md"
            >
              View All Opportunities
              <MoveRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="bg-zinc-900 px-15 text-white overflow-hidden relative">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center pt-16 pb-0 md:py-16">
          <div className="flex-1 space-y-8 z-10 pb-16 md:pb-0">
            <h2 className="text-3xl md:text-4xl font-bold">
              Download the App!
            </h2>
            <p className="text-gray-400 max-w-md">
              Whether you're searching for a job or hiring talent, manage
              everything from your phone in minutes.
            </p>
            <Button className="bg-white text-black hover:bg-gray-200 h-12 px-6 rounded-lg font-semibold">
              Download Mobile App
              <Smartphone className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1 relative h-64 md:h-96 w-full flex justify-center md:justify-end">
            {/* Phone Mockups Placeholder */}
            <div className="relative w-64 h-full">
              <div className="absolute top-10 right-10 w-48 h-80 bg-rose-400 rounded-3xl border-8 border-gray-800 transform rotate-12 shadow-2xl z-0"></div>
              <div className="absolute top-0 right-24 w-48 h-80 bg-rose-500 rounded-3xl border-8 border-gray-800 transform -rotate-6 shadow-2xl z-10 flex items-center justify-center">
                <div className="text-white/20 text-6xl">App</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
