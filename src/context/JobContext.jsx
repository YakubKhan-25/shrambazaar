import React, { createContext, useContext, useState } from "react";

const JobContext = createContext();

export const useJobs = () => useContext(JobContext);

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Mason",
      company: "BuildCorp",
      location: "New York, NY",
      type: "Full Time",
      wage: "₹12,000/Day",
      duration: "Immediately",
      experience: "1-3 years",
      posted: "2 hours ago",
      openings: 2,
      deadline: "25 August 2025",
      tags: ["Construction", "Bricklaying", "Cement"],
      applied: false,
    },
    {
      id: 2,
      title: "Carpenter",
      company: "WoodWorks",
      location: "Brooklyn, NY",
      type: "Contract",
      wage: "₹10,000/Day",
      duration: "Immediately",
      experience: "0-1 years",
      posted: "3 hours ago",
      openings: 1,
      deadline: "24 August 2025",
      tags: ["Woodworking", "Furniture", "Repair"],
      applied: false,
    },
    {
      id: 3,
      title: "Electrician",
      company: "PowerGrid",
      location: "Queens, NY",
      type: "Part Time",
      wage: "₹15,000/Day",
      duration: "Flexible",
      experience: "2-4 years",
      posted: "5 hours ago",
      openings: 3,
      deadline: "30 August 2025",
      tags: ["Electrical", "Wiring", "Safety"],
      applied: false,
    },
    {
      id: 4,
      title: "Plumber",
      company: "FlowMasters",
      location: "Manhattan, NY",
      type: "Emergency",
      wage: "₹18,000/Day",
      duration: "On Call",
      experience: "3+ years",
      posted: "1 day ago",
      openings: 1,
      deadline: "01 September 2025",
      tags: ["Plumbing", "Piping", "Maintenance"],
      applied: false,
    },
  ]);

  const addNewJob = (jobData) => {
    const newJob = {
      id: jobs.length + 1,
      ...jobData,
      posted: "Just now",
      applied: false,
      tags: ["Construction", "Labor", "General"], // Default tags if not provided
    };
    setJobs([newJob, ...jobs]);
  };

  const updateJob = (id, updatedData) => {
    setJobs(
      jobs.map((job) =>
        job.id === parseInt(id) ? { ...job, ...updatedData } : job,
      ),
    );
  };

  const [appliedJobs, setAppliedJobs] = useState([
    {
      id: 101,
      jobId: 99,
      title: "Painter",
      company: "ColorPro",
      location: "Bronx, NY",
      type: "Contract",
      appliedDate: "Sep 24",
      status: 2, // 0: Applied, 1: Profile Viewed, 2: Contacted, 3: Waiting for Response
      tags: ["Painting", "Exterior", "Renovation"],
    },
  ]);

  const applyForJob = (job) => {
    // Check if already applied
    if (appliedJobs.find((aj) => aj.jobId === job.id)) return;

    const newApplication = {
      id: Date.now(),
      jobId: job.id,
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      appliedDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      status: 0, // Initial status
      tags: job.tags,
    };

    setAppliedJobs([newApplication, ...appliedJobs]);

    // Update local jobs state to reflect applied status (optional)
    setJobs(jobs.map((j) => (j.id === job.id ? { ...j, applied: true } : j)));
  };

  return (
    <JobContext.Provider
      value={{ jobs, appliedJobs, applyForJob, addNewJob, updateJob }}
    >
      {children}
    </JobContext.Provider>
  );
};
