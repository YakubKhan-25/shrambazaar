import React from 'react'
import { Button } from "@/components/ui/button"
import {Label} from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Camera, Calendar, Plus } from "lucide-react"

const Step4Check = ({ formData, jumpToStep }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-8 text-slate-900">Check Details</h2>

      {/* Section 1: Basic Information */}
      <div className="mb-12 border-b border-gray-100 pb-12">
        <h3 className="text-base font-medium text-slate-900 mb-6">Upload Profile Photo</h3>
        <div className="flex flex-col md:flex-row gap-12">
            <div className="relative h-40 w-40 rounded-full bg-white border border-gray-100 flex items-center justify-center">
                <Camera className="h-8 w-8 text-gray-400" />
                <div className="absolute bottom-2 right-2 h-8 w-8 bg-gray-600 rounded-full flex items-center justify-center text-white">
                    <Plus className="h-4 w-4" />
                </div>
            </div>

            <div className="flex-1 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <span className="block text-xs text-gray-400 mb-1">Name</span>
                        <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900">
                            {formData.name || "Ravi Kumar"}
                        </div>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-400 mb-1">Mobile Number</span>
                        <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900">
                            {formData.mobile || "9876543210"}
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <span className="block text-xs text-gray-400 mb-1">Birthday</span>
                        <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900 justify-between">
                            {formData.birthday || "12 March 1995"}
                            <Calendar className="h-5 w-5 text-gray-400" />
                        </div>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-400 mb-1">Language Known</span>
                        <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900 justify-between">
                            {formData.language || "Hindi"}
                            <span className="text-gray-400">▼</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 font-medium mt-1">
                            <span>Add another</span>
                            <div className="h-3 w-3 bg-gray-500 text-white flex items-center justify-center rounded-[2px]">
                                <Plus className="h-2 w-2" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="flex justify-end mt-4">
            <Button onClick={() => jumpToStep(1)} className="bg-[#1A1A1A] text-white hover:bg-black px-8">Edit</Button>
        </div>
      </div>

      {/* Section 2: Location Details */}
      <div className="mb-12 border-b border-gray-100 pb-12">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900">
                {formData.address1 || "Address Line 1"}
            </div>
            <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900">
                {formData.address2 || "Address Line 2"}
            </div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900 justify-between">
                {formData.state || "State"}
                <span className="text-gray-400">▼</span>
            </div>
            <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900 justify-between">
                {formData.country || "Country"}
                <span className="text-gray-400">▼</span>
            </div>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900">
                {formData.pincode || "Pincode"}
            </div>
         </div>
         <div className="flex justify-end mt-4">
            <Button onClick={() => jumpToStep(2)} className="bg-[#1A1A1A] text-white hover:bg-black px-8">Edit</Button>
        </div>
      </div>

      {/* Section 3: Professional Details */}
      <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
                <Label className="text-base font-normal text-slate-900 mb-4 block">Skills</Label>
                <div className="grid grid-cols-2 gap-4">
                    {['Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing'].map((skill, index) => (
                         <div key={index} className="flex items-center space-x-2">
                            <Checkbox id={`skill-check-${index}`} />
                            <label className="text-sm font-medium text-slate-600">{skill}</label>
                        </div>
                    ))}
                </div>
            </div>
            <div className="space-y-8">
                <div>
                    <Label className="text-base font-normal text-slate-900 mb-4 block">Availability for Work</Label>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="full-time-check" />
                            <label className="text-sm font-medium text-slate-600">Full Time</label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="part-time-check" />
                            <label className="text-sm font-medium text-slate-600">Part Time</label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="weekend-check" />
                            <label className="text-sm font-medium text-slate-600">Weekend Only</label>
                        </div>
                    </div>
                </div>
                <div>
                     <div className="h-12 flex items-center px-4 bg-white border border-gray-100 rounded-md text-slate-900 justify-between">
                        {formData.experience || "Experience"}
                        <span className="text-gray-400">▼</span>
                     </div>
                </div>
            </div>
        </div>
        <div className="mt-8">
             <Label className="text-base font-normal text-slate-900 mb-4 block">Upload ID Proof</Label>
             <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center bg-white">
                 <p className="text-sm text-slate-500 mb-4">Tap to upload your ID</p>
                 <Button variant="outline" className="px-8 border-slate-300">
                    Upload
                 </Button>
             </div>
        </div>
        <div className="flex justify-end mt-4">
            <Button onClick={() => jumpToStep(3)} className="bg-[#1A1A1A] text-white hover:bg-black px-8">Edit</Button>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-16 pb-12">
         <Button variant="outline" className="h-12 px-8 border-slate-900 text-slate-900 hover:bg-slate-50">
            Cancel
         </Button>
         <Button className="h-12 px-8 bg-[#1A1A1A] text-white hover:bg-black">
            Save & Continue
         </Button>
      </div>
    </div>
  )
}

export default Step4Check