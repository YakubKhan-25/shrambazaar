import React from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Twitter, Instagram } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 px-5 border-t font-roboto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
               <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-orange-400"></div>
               <span className="text-xl font-bold text-slate-900">Logoipsum</span>
            </div>
            <div className="flex gap-4 pt-4">
                {/* Social Icons Placeholder */}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><a href="#" className="hover:text-black">Discover Colleges</a></li>
              <li><a href="#" className="hover:text-black">Find Jobs</a></li>
              <li><a href="#" className="hover:text-black">Platform Features</a></li>
              <li><a href="#" className="hover:text-black">AI Matching</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><a href="#" className="hover:text-black">About Us</a></li>
              <li><a href="#" className="hover:text-black">Contact</a></li>
              <li><a href="#" className="hover:text-black">Student Stories</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-slate-900 mb-4">Legal</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-black">Cookie Preferences</a></li>
            </ul>
          </div>

           {/* Newsletter */}
           {/* <div className="col-span-1 md:col-span-1 lg:col-span-1">
             <h3 className="font-bold text-slate-900 mb-4">Subscribe to our newsletter</h3>
             <p className="text-xs text-slate-500 mb-4">Get updates on top colleges, fresh internships, and job alerts — straight to your inbox.</p>
             <div className="flex gap-2">
               <Input placeholder="Enter your email" className="bg-white border-slate-200" />
               <Button className="bg-blue-600 hover:bg-blue-700 text-white">Subscribe</Button>
             </div>
           </div> */}
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 pr-15">
           <p>© 2025. All Rights Reserved.</p>
           <div className="flex gap-4 mt-4 md:mt-0">
              <Facebook className="h-4 w-4 text-blue-600" />
              <Twitter className="h-4 w-4 text-blue-600" />
              <Instagram className="h-4 w-4 text-blue-600" />
           </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
