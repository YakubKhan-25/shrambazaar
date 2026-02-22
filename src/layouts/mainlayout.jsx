import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Home, Briefcase, ClipboardList, Wallet, User } from "lucide-react";

const Mainlayout = () => {
  // Mock user for "After Login" state
  // const user = { name: "Ravi Kumar", avatar: "" };
  const user = null;
  const location = useLocation();
  const workerPaths = ["/", "/jobs", "/messages", "/applied-jobs"];
  const isWorkerArea = workerPaths.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar user={user} />
      <main className="flex-grow">
        <Outlet />
      </main>
      {isWorkerArea && (
        <div className="fixed bottom-0 inset-x-0 border-t bg-white md:hidden z-30">
          <div className="flex justify-between px-6 py-2 text-xs">
            <Link
              to="/"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/" ? "text-blue-600" : "text-slate-500"
              }`}
            >
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/jobs"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/jobs"
                  ? "text-blue-600"
                  : "text-slate-500"
              }`}
            >
              <Briefcase className="h-5 w-5" />
              <span>Jobs</span>
            </Link>
            <Link
              to="/applied-jobs"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/applied-jobs"
                  ? "text-blue-600"
                  : "text-slate-500"
              }`}
            >
              <ClipboardList className="h-5 w-5" />
              <span>Assignments</span>
            </Link>
            <button
              type="button"
              className="flex flex-col items-center gap-1 text-slate-500"
            >
              <Wallet className="h-5 w-5" />
              <span>Payments</span>
            </button>
            <Link
              to="/worker/profile-setup"
              className={`flex flex-col items-center gap-1 ${
                location.pathname === "/worker/profile-setup"
                  ? "text-blue-600"
                  : "text-slate-500"
              }`}
            >
              <User className="h-5 w-5" />
              <span>Profile</span>
            </Link>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Mainlayout;
