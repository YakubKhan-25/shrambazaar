import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ChevronLeft, Calendar, Image as ImageIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useJobs } from "@/context/JobContext";

const createInitialFormData = (jobs, id) => {
  const numericId = parseInt(id, 10);
  const job = jobs.find((j) => j.id === numericId);

  if (!job) {
    return {
      title: "",
      type: "",
      duration: "",
      description: "",
      experience: "",
      openings: "",
      minWage: "",
      maxWage: "",
      payType: "",
      deadline: "",
      recruiterName: "",
      location: "",
      recruiterMobile: "",
      companyName: "",
    };
  }

  const wageVal = job.wage ? job.wage.replace(/[^0-9]/g, "") : "";

  return {
    title: job.title || "",
    type: job.type || "",
    duration: job.duration || "",
    description: job.description || "",
    experience: job.experience || "",
    openings: job.openings || "",
    minWage: wageVal,
    maxWage: "",
    payType: "",
    deadline: job.deadline || "",
    recruiterName: "",
    location: job.location === "New York, NY" ? "ny" : "la",
    recruiterMobile: "",
    companyName: job.company || "",
  };
};

const EditJob = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { jobs, updateJob } = useJobs();

  const [formData, setFormData] = useState(() =>
    createInitialFormData(jobs, id),
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    updateJob(id, {
      title: formData.title,
      company: formData.companyName,
      location:
        formData.location === "ny"
          ? "New York, NY"
          : formData.location === "la"
            ? "Los Angeles, CA"
            : "New York, NY",
      type: formData.type || "Full Time",
      wage: formData.minWage ? `₹${formData.minWage}/Day` : "₹15,000/Day",
      duration: formData.duration || "Immediately",
      experience: formData.experience,
      openings: formData.openings,
      deadline: formData.deadline,
    });
    navigate("/contractor/jobs");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-amber-50 to-rose-50 px-4 py-8 md:px-6">
      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-xl rounded-3xl border border-white shadow-[0_24px_80px_rgba(15,23,42,0.18)] p-6 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-11">
          <div className="flex items-center gap-5">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="rounded-full border-gray-200 bg-white hover:bg-gray-50"
            >
              <ChevronLeft className="h-7 w-7" />
            </Button>
            <div>
              <h1 className="text-xl md:text-2xl font-semibold text-slate-900 tracking-tight">
                Edit job posting
              </h1>
              <p className="text-sm text-slate-500 mt-2">
                Update the details shown on your job cards.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 md:justify-end">
            <span className="px-3 py-1 rounded-full bg-black text-white text-xs font-medium">
              Contractor
            </span>
          </div>
        </div>

        <div className="space-y-10">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="font-normal text-gray-500">
                Job Title
              </Label>
              <Input
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Job Type</Label>
              <Select
                value={formData.type}
                onValueChange={(val) => handleSelectChange("type", val)}
              >
                <SelectTrigger className="h-11 bg-white border border-gray-200 text-slate-900 focus-visible:ring-1 focus-visible:ring-black">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full Time">Full Time</SelectItem>
                  <SelectItem value="Part Time">Part Time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Duration</Label>
              <div className="relative">
                <Input
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
                  placeholder="Select"
                />
                <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="space-y-2">
            <Label htmlFor="description" className="font-normal text-gray-500">
              Job Description
            </Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="min-h-[120px] bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 resize-none focus-visible:ring-1 focus-visible:ring-black"
            />
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Experience required
              </Label>
              <Input
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Openings</Label>
              <Input
                name="openings"
                type="number"
                value={formData.openings}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Min - Max Wage
              </Label>
              <Input
                name="minWage"
                type="number"
                value={formData.minWage}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Pay Type</Label>
              <Input
                name="payType"
                value={formData.payType}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Application Deadline
              </Label>
              <div className="relative">
                <Input
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
                />
                <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Recruiter Name(Optional)
              </Label>
              <Input
                name="recruiterName"
                value={formData.recruiterName}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Location</Label>
              <Select
                value={formData.location}
                onValueChange={(val) => handleSelectChange("location", val)}
              >
                <SelectTrigger className="h-11 bg-white border border-gray-200 text-slate-900 focus-visible:ring-1 focus-visible:ring-black">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ny">New York</SelectItem>
                  <SelectItem value="la">Los Angeles</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Recruiter Mobile(optional)
              </Label>
              <Input
                name="recruiterMobile"
                value={formData.recruiterMobile}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">Company Name</Label>
              <Input
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-normal text-gray-500">
                Upload Company Logo
              </Label>
              <div className="relative">
                <Input className="h-11 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black pr-10" />
                <ImageIcon className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {/* Categories */}
            <div className="space-y-4">
              <Label className="text-base font-normal text-gray-500">
                Categories
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {["Plumbing", "Plumbing", "Plumbing", "Plumbing"].map(
                  (item, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox id={`cat-${i}`} />
                      <label
                        htmlFor={`cat-${i}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700"
                      >
                        {item}
                      </label>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Skills Required */}
            <div className="space-y-4">
              <Label className="text-base font-normal text-gray-500">
                Skills Required
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {["Plumbing", "Plumbing", "Plumbing", "Plumbing"].map(
                  (item, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox id={`skill-${i}`} />
                      <label
                        htmlFor={`skill-${i}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700"
                      >
                        {item}
                      </label>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <Label className="text-base font-normal text-gray-500">
                Amenities
              </Label>
              <div className="grid grid-cols-2 gap-4">
                {["Plumbing", "Plumbing", "Plumbing", "Plumbing"].map(
                  (item, i) => (
                    <div key={i} className="flex items-center space-x-2">
                      <Checkbox id={`amen-${i}`} />
                      <label
                        htmlFor={`amen-${i}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700"
                      >
                        {item}
                      </label>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-8">
            <Button
              variant="outline"
              className="h-11 px-6 rounded-xl border border-gray-300 text-slate-700 hover:bg-gray-50"
              onClick={() => navigate("/contractor/jobs")}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveChanges}
              className="h-11 px-8 rounded-xl bg-black text-white hover:bg-black/90 shadow-[0_18px_45px_rgba(15,23,42,0.45)]"
            >
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditJob;
