import React from 'react'
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const Step3Professional = ({ formData, handleChange, handleSelectChange, handleCheckboxChange, nextStep, prevStep }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-8 text-slate-900">Professional Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Skills */}
        <div>
            <Label className="text-base font-normal text-slate-900 mb-4 block">Skills</Label>
            <div className="grid grid-cols-2 gap-4">
                {['Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing', 'Plumbing'].map((skill, index) => (
                     <div key={index} className="flex items-center space-x-2">
                        <Checkbox id={`skill-${index}`} />
                        <label
                            htmlFor={`skill-${index}`}
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-600"
                        >
                            {skill}
                        </label>
                    </div>
                ))}
            </div>
        </div>

        {/* Availability & Experience */}
        <div className="space-y-8">
            <div>
                <Label className="text-base font-normal text-slate-900 mb-4 block">Availability for Work</Label>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="full-time" />
                        <label htmlFor="full-time" className="text-sm font-medium text-slate-600">Full Time</label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="part-time" />
                        <label htmlFor="part-time" className="text-sm font-medium text-slate-600">Part Time</label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="weekend" />
                        <label htmlFor="weekend" className="text-sm font-medium text-slate-600">Weekend Only</label>
                    </div>
                </div>
            </div>

            <div>
                 <Select onValueChange={(value) => handleSelectChange('experience', value)} defaultValue={formData.experience}>
                    <SelectTrigger className="h-12 bg-white border-gray-100">
                        <SelectValue placeholder="Experience" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="0-1">0-1 Years</SelectItem>
                        <SelectItem value="1-3">1-3 Years</SelectItem>
                        <SelectItem value="3+">3+ Years</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
      </div>

      {/* Upload ID Proof */}
      <div className="mt-8">
         <Label className="text-base font-normal text-slate-900 mb-4 block">Upload ID Proof</Label>
         <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center bg-white">
             <p className="text-sm text-slate-500 mb-4">Tap to upload your ID</p>
             <Button variant="outline" className="px-8 border-slate-300">
                Upload
             </Button>
         </div>
      </div>

      <div className="flex justify-end gap-4 mt-16">
         <Button variant="outline" className="h-12 px-8 border-slate-900 text-slate-900 hover:bg-slate-50">
            Reset
         </Button>
         <Button onClick={nextStep} className="h-12 px-8 bg-[#1A1A1A] text-white hover:bg-black">
            Continue to Next Step
         </Button>
      </div>
    </div>
  )
}

export default Step3Professional