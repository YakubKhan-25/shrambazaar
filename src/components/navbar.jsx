import React from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CircleUser, ChevronDown, Bell } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ user }) => {
  return (
    <nav className="w-full border-b bg-white py-4 px-5">
      <div className="container mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-orange-400"></div>
          <span className="text-xl font-bold text-slate-900">Logoipsum</span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link to="/" className="text-black font-semibold">
            Home
          </Link>
          <Link to="/jobs" className="hover:text-black">
            Jobs
          </Link>
          <Link to="/messages" className="hover:text-black">
            Message
          </Link>
          <Link to="/applied-jobs" className="hover:text-black">
            Applied Jobs
          </Link>
        </div>

        {user && user.role === "contractor" && (
          <Button className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg px-6">
            Post a Job
          </Button>
        )}

        {user ? (
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="text-sm font-semibold">{user.name}</span>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.avatar} />
              {/* <AvatarFallback>RK</AvatarFallback> */}
            </Avatar>
            <div className="flex items-center gap-1 text-xs text-gray-500 ml-2">
              <span>EN</span>
              <img
                src="https://flagcdn.com/w20/us.png"
                alt="US"
                className="h-3 w-4 object-cover"
              />
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-5 cursor-pointer text-sm font-semibold text-slate-700 hover:text-slate-900">
            <div className="flex items-center gap-2 bg-black text-white px-2 rounded-md py-3">
              <Link to="/register">Login/Register</Link>
              <CircleUser className="h-5 w-5" />
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>EN</span>
              <img
                src="https://flagcdn.com/w20/us.png"
                alt="US"
                className="h-3 w-4 object-cover"
              />
              <ChevronDown className="h-3 w-3" />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
