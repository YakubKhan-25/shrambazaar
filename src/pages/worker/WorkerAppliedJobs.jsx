import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Check } from "lucide-react";
import { useJobs } from "@/context/JobContext";

const WorkerAppliedJobs = () => {
  const { appliedJobs } = useJobs();

  const getStatusSteps = (status) => {
    return [
      {
        label: "Applied",
        sub: "You've submitted your application.",
        isCompleted: status >= 0,
      },
      {
        label: "Profile Viewed",
        sub: "The contractor has seen your profile.",
        isCompleted: status >= 1,
      },
      { label: "Contacted", sub: "", isCompleted: status >= 2 },
      { label: "Waiting for Response", sub: "", isCompleted: status >= 3 },
    ];
  };

  const getStatusMeta = (status) => {
    if (status === 0) {
      return {
        label: "Applied",
        bg: "bg-blue-50",
        text: "text-blue-700",
      };
    }
    if (status === 1) {
      return {
        label: "Profile Viewed",
        bg: "bg-purple-50",
        text: "text-purple-700",
      };
    }
    if (status === 2) {
      return {
        label: "Contacted",
        bg: "bg-green-50",
        text: "text-green-700",
      };
    }
    return {
      label: "Waiting for Response",
      bg: "bg-amber-50",
      text: "text-amber-700",
    };
  };

  const totalApplications = appliedJobs.length;
  const contactedCount = appliedJobs.filter((a) => a.status >= 2).length;
  const waitingCount = appliedJobs.filter((a) => a.status === 3).length;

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
                  placeholder="Search by Job name, Company name"
                  className="w-full outline-none text-sm text-gray-700 placeholder:text-gray-400 bg-transparent"
                />
              </div>
              <Button className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-2 rounded-lg h-10">
                Search
              </Button>
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-600 gap-1 px-1">
              <span>Track all your applications and see where you stand.</span>
              <span className="hidden sm:inline">
                Updated in real time as contractors view and contact you.
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg px-6 h-10 text-sm font-normal whitespace-nowrap">
            All Applications
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-300 hover:bg-gray-50 hover:text-black rounded-lg px-6 h-10 text-sm font-normal whitespace-nowrap"
          >
            Last 24 Hours
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-300 hover:bg-gray-50 hover:text-black rounded-lg px-6 h-10 text-sm font-normal whitespace-nowrap"
          >
            Last 7 Days
          </Button>
          <Button
            variant="outline"
            className="bg-white text-gray-500 border-gray-300 hover:bg-gray-50 hover:text-black rounded-lg px-6 h-10 text-sm font-normal whitespace-nowrap"
          >
            Last 30 Days
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-4 flex flex-col gap-1">
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Total Applications
            </span>
            <span className="text-2xl font-bold text-slate-900">
              {totalApplications}
            </span>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 shadow-sm p-4 flex flex-col gap-1">
            <span className="text-xs text-blue-600 uppercase tracking-wide">
              Contacted
            </span>
            <span className="text-2xl font-bold text-blue-700">
              {contactedCount}
            </span>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 shadow-sm p-4 flex flex-col gap-1">
            <span className="text-xs text-amber-600 uppercase tracking-wide">
              Waiting for Response
            </span>
            <span className="text-2xl font-bold text-amber-700">
              {waitingCount}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appliedJobs.map((item, i) => {
            const steps = getStatusSteps(item.status);
            const statusMeta = getStatusMeta(item.status);

            return (
              <div
                key={i}
                className="bg-gradient-to-br from-orange-100/80 via-white to-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
              >
                <div className="flex gap-4 mb-6 relative">
                  <div className="absolute top-0 right-0 flex items-center gap-2 text-xs text-gray-500">
                    <span>Applied on {item.appliedDate}</span>
                    <Badge
                      variant="outline"
                      className={`border-0 px-2 py-0.5 rounded-full text-[10px] font-medium ${statusMeta.bg} ${statusMeta.text}`}
                    >
                      {statusMeta.label}
                    </Badge>
                  </div>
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
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">
                      {item.company} | {item.location} • {item.type}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {item.tags.map((tag, idx) => (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="font-normal text-xs text-gray-500 border-gray-200 bg-white"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="relative pt-4">
                  <div className="absolute top-4 left-4 right-4 h-[2px] bg-gray-100" />
                  <div className="flex justify-between relative z-10">
                    {steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center w-1/4"
                      >
                        <div
                          className={`h-8 w-8 rounded-full flex items-center justify-center border-2 mb-2 text-xs transition-all duration-300 ${
                            idx < item.status
                              ? "border-blue-600 bg-blue-600 text-white"
                              : idx === item.status
                              ? "border-blue-600 bg-blue-50 text-blue-600"
                              : "border-gray-300 bg-white text-gray-400"
                          }`}
                        >
                          {idx < item.status && <Check className="h-4 w-4" />}
                          {idx === item.status && (
                            <div className="h-2 w-2 bg-blue-600 rounded-full" />
                          )}
                        </div>
                        <div className="text-center px-1">
                          <span className="block text-[10px] font-bold text-slate-900">
                            {step.label}
                          </span>
                          {step.sub && (
                            <span className="block text-[8px] text-gray-400 leading-tight mt-1">
                              {step.sub}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkerAppliedJobs;
