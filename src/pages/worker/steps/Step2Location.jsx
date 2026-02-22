import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const Step2Location = ({ formData, handleChange, handleSelectChange, nextStep, prevStep }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-8 text-slate-900">Location Details</h2>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="address1" className="font-normal text-slate-500">Address Line 1</Label>
                <Input 
                    id="address1" 
                    name="address1"
                    value={formData.address1}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-100" 
                />
            </div>
            <div className="space-y-2">
                <Label htmlFor="address2" className="font-normal text-slate-500">Address Line 2</Label>
                <Input 
                    id="address2" 
                    name="address2"
                    value={formData.address2}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-100" 
                />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="state" className="font-normal text-slate-500">State</Label>
                <Select onValueChange={(value) => handleSelectChange('state', value)} defaultValue={formData.state}>
                    <SelectTrigger className="h-12 bg-white border-gray-100">
                        <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="karnataka">Karnataka</SelectItem>
                        <SelectItem value="maharashtra">Maharashtra</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="country" className="font-normal text-slate-500">Country</Label>
                <Select onValueChange={(value) => handleSelectChange('country', value)} defaultValue={formData.country}>
                    <SelectTrigger className="h-12 bg-white border-gray-100">
                        <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="india">India</SelectItem>
                        <SelectItem value="usa">USA</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <Label htmlFor="pincode" className="font-normal text-slate-500">Pincode</Label>
                <Input 
                    id="pincode" 
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="h-12 bg-white border-gray-100" 
                />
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

export default Step2Location