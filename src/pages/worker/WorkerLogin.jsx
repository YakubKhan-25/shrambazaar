import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const WorkerLogin = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("worker");
  const [mode, setMode] = useState("login");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  const isWorker = role === "worker";
  const isLogin = mode === "login";

  const title = isLogin
    ? isWorker
      ? "Login"
      : "Login"
    : isWorker
      ? "Register"
      : "Register";

  const subtitle = isLogin
    ? "Enter your mobile number and OTP to access your account."
    : isWorker
      ? "Register with your mobile number and OTP, then complete your profile."
      : "Create your recruiter account and start posting jobs.";

  const primaryLabel = isLogin
    ? "Log In"
    : isWorker
      ? "Continue to Profile Setup"
      : "Continue to Job Details";

  const handlePrimary = () => {
    if (isWorker && isLogin) {
      navigate("/jobs");
      return;
    }
    if (isWorker && !isLogin) {
      navigate("/worker/profile-setup");
      return;
    }
    if (!isWorker && isLogin) {
      navigate("/contractor/dashboard");
      return;
    }
    if (!isWorker && !isLogin) {
      navigate("/contractor/post-job");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-roboto">
      <div className="w-full max-w-md p-8 bg-white rounded-3xl border border-gray-100 shadow-[0_0_60px_rgba(15,23,42,0.15)]">
        <Link to="/" className="inline-block mb-6">
          <div className="flex items-center justify-center gap-1 bg-black text-white hover:bg-black/90 rounded-2xl px-3 py-2 text-xs border border-black transition">
            <ChevronLeft className="h-3 w-3" />
            <span>Back</span>
          </div>
        </Link>

        <div className="mb-6">
          <div className="flex mb-4 rounded-full bg-gray-100 border border-gray-200 p-1">
            <button
              type="button"
              onClick={() => setRole("worker")}
              className={`flex-1 h-9 rounded-full text-sm font-medium transition ${
                isWorker
                  ? "bg-black text-white shadow-sm"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              Worker
            </button>
            <button
              type="button"
              onClick={() => setRole("contractor")}
              className={`flex-1 h-9 rounded-full text-sm font-medium transition ${
                !isWorker
                  ? "bg-black text-white shadow-sm"
                  : "text-slate-600 hover:bg-white"
              }`}
            >
              Contractor
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold text-slate-900 mb-2 tracking-tight">
            {title}
          </h1>
          <p className="text-slate-500 text-sm px-6">{subtitle}</p>
        </div>

        <div className="space-y-6">
          <div>
            <Input
              type="text"
              placeholder="9857383947"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="h-12 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black"
            />
          </div>

          <div>
            <div className="flex gap-3 mb-2">
              <Input
                type="text"
                placeholder="6748"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="h-12 bg-white border border-gray-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-1 focus-visible:ring-black flex-1"
              />
              <Button className="h-12 px-6 bg-black text-white hover:bg-black/90 whitespace-nowrap rounded-xl font-medium">
                Get OTP
              </Button>
            </div>
            <p className="text-xs text-slate-500">Resend OTP in 00:26</p>
          </div>

          <Button
            onClick={handlePrimary}
            className="w-full h-12 bg-black text-white hover:bg-black/90 font-medium text-base mt-4 rounded-xl shadow-[0_18px_45px_rgba(15,23,42,0.45)]"
          >
            {primaryLabel}
          </Button>
          <div className="text-center text-sm text-slate-500 mt-6">
            {isLogin ? (
              <>
                New user ?{" "}
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="font-semibold text-slate-900 underline underline-offset-4 decoration-black/40"
                >
                  Register here
                </button>
              </>
            ) : (
              <>
                Already a user ?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="font-semibold text-slate-900 underline underline-offset-4 decoration-black/40"
                >
                  Login here
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerLogin;
