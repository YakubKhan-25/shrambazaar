import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Camera, Calendar, Plus } from "lucide-react"

const Step1Basic = ({ formData, handleChange, handleSelectChange, nextStep }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-8 text-slate-900">Basic Information</h2>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Profile Photo */}
        <div className="flex flex-col gap-4 items-center md:items-start">
            <Label className="text-base font-normal text-slate-900">Upload Profile Photo</Label>
            <div className="relative h-40 w-40 rounded-full bg-white border-2 border-dashed border-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                <Camera className="h-8 w-8 text-gray-400" />
                <div className="absolute bottom-2 right-2 h-8 w-8 bg-gray-600 rounded-full flex items-center justify-center text-white">
                    <Plus className="h-4 w-4" />
                </div>
            </div>
        </div>

        {/* Form Fields */}
        <div className="flex-1 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name" className="font-normal text-slate-500">Name</Label>
                    <Input 
                        id="name" 
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="h-12 bg-white border-gray-100" 
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="mobile" className="font-normal text-slate-500">Mobile Number</Label>
                    <Input 
                        id="mobile" 
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="h-12 bg-white border-gray-100" 
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 relative">
                    <Label htmlFor="birthday" className="font-normal text-slate-500">Birthday</Label>
                    <div className="relative">
                        <Input 
                            id="birthday" 
                            name="birthday"
                            value={formData.birthday}
                            onChange={handleChange}
                            placeholder="DD/MM/YYYY"
                            className="h-12 bg-white border-gray-100 pr-10" 
                        />
                        <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400 pointer-events-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="language" className="font-normal text-slate-500">Language Known</Label>
                    <Select onValueChange={(value) => handleSelectChange('language', value)} defaultValue={formData.language}>
                        <SelectTrigger className="h-12 bg-white border-gray-100">
                            <SelectValue placeholder="Select Language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="english">English</SelectItem>
                            <SelectItem value="hindi">Hindi</SelectItem>
                            <SelectItem value="spanish">Spanish</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="flex items-center gap-1 text-xs text-gray-500 font-medium cursor-pointer mt-1">
                        <span>Add another</span>
                        <div className="h-3 w-3 bg-gray-500 text-white flex items-center justify-center rounded-[2px]">
                            <Plus className="h-2 w-2" />
                        </div>
                    </div>
                </div>
            </div>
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

export default Step1Basic