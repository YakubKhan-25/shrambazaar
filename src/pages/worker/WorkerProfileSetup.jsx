import React, { useState } from 'react'
import { ChevronLeft, Check } from "lucide-react"
import { Link } from 'react-router-dom'
import Step1Basic from './steps/Step1Basic'
import Step2Location from './steps/Step2Location'
import Step3Professional from './steps/Step3Professional'
import Step4Check from './steps/Step4Check'

const WorkerProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    birthday: '',
    language: '',
    address1: '',
    address2: '',
    state: '',
    country: '',
    pincode: '',
    skills: [],
    availability: [],
    experience: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value })
  }

  const handleCheckboxChange = (id, checked) => {
    // Logic to handle checkbox array updates would go here
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const jumpToStep = (step) => {
      setCurrentStep(step)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Basic formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} nextStep={nextStep} />
      case 2:
        return <Step2Location formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} nextStep={nextStep} prevStep={prevStep} />
      case 3:
        return <Step3Professional formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} handleCheckboxChange={handleCheckboxChange} nextStep={nextStep} prevStep={prevStep} />
      case 4:
        return <Step4Check formData={formData} jumpToStep={jumpToStep} />
      default:
        return <Step1Basic formData={formData} handleChange={handleChange} handleSelectChange={handleSelectChange} nextStep={nextStep} />
    }
  }

  // Progress Bar Component
  const ProgressBar = () => {
      const steps = [
          { number: 1, label: "Basic Information", status: currentStep === 1 ? "In progress" : "Completed" },
          { number: 2, label: "Location Details", status: currentStep === 2 ? "In progress" : (currentStep > 2 ? "Completed" : "") },
          { number: 3, label: "Professional Details", status: currentStep === 3 ? "In progress" : (currentStep > 3 ? "Completed" : "") },
          { number: 4, label: "Check details", status: currentStep === 4 ? "In progress" : "" }
      ];

      return (
          <div className="flex items-start justify-between relative max-w-4xl mx-auto mb-16">
              {/* Connecting Line */}
              <div className="absolute top-5 left-0 w-full h-[1px] bg-blue-100 -z-10"></div>
              
              {steps.map((step, index) => {
                  let isActive = currentStep === step.number;
                  let isCompleted = currentStep > step.number;
                  let isFuture = currentStep < step.number;
                  
                  // Special logic for Step 4 (Dot style when active)
                  let isStep4Active = step.number === 4 && isActive;

                  return (
                      <div key={index} className="flex flex-col items-center bg-gray-50 px-2">
                          <div className={`
                              flex items-center justify-center rounded-full border-2 transition-all duration-300
                              ${(isCompleted || (isActive && step.number !== 4)) ? "bg-blue-600 border-blue-600 h-10 w-10" : ""}
                              ${isStep4Active ? "bg-white border-blue-600 h-10 w-10" : ""}
                              ${isFuture ? "bg-white border-blue-200 h-10 w-10" : ""}
                          `}>
                              {isCompleted || (isActive && step.number !== 4) ? (
                                  <Check className="h-5 w-5 text-white" />
                              ) : isStep4Active ? (
                                  <div className="h-5 w-5 bg-blue-600 rounded-full"></div>
                              ) : (
                                  <div className="h-10 w-10 rounded-full bg-white"></div>
                              )}
                          </div>
                          
                          <div className="mt-2 text-center">
                              <span className="block text-xs text-slate-500 mb-1">Step: 0{step.number}</span>
                              <span className="block text-sm font-medium text-slate-900">{step.label}</span>
                              {step.status && (
                                  <span className="block text-xs text-slate-500 mt-1">{step.status}</span>
                              )}
                          </div>
                      </div>
                  )
              })}
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
        {/* Back Button */}
        <div className="max-w-6xl mx-auto mb-8">
            <Link to="/" className="inline-block">
                <ChevronLeft className="h-6 w-6 text-gray-600" />
            </Link>
        </div>

        {/* Progress Bar */}
        <ProgressBar />

        {/* Step Content */}
        {renderStep()}
    </div>
  )
}

export default WorkerProfileSetup
