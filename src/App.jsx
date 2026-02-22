import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Mainlayout from "./layouts/mainlayout";
import Hero from "./pages/hero";
import WorkerLogin from "./pages/worker/WorkerLogin";
import WorkerProfileSetup from "./pages/worker/WorkerProfileSetup";
import WorkerJobs from "./pages/worker/WorkerJobs";
import WorkerMessages from "./pages/worker/WorkerMessages";
import WorkerAppliedJobs from "./pages/worker/WorkerAppliedJobs";
import PostJob from "./pages/contractor/PostJob";
import ContractorDashboard from "./pages/contractor/ContractorDashboard";
import ContractorJobs from "./pages/contractor/ContractorJobs";
import ContractorMessages from "./pages/contractor/ContractorMessages";
import EditJob from "./pages/contractor/EditJob";
import { JobProvider } from "./context/JobContext";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <JobProvider>
        <Mainlayout />
      </JobProvider>
    ),
    children: [
      {
        path: "/",
        element: (
          <>
            <Hero />
          </>
        ),
      },
      {
        path: "/jobs",
        element: <WorkerJobs />,
      },
      {
        path: "/messages",
        element: <WorkerMessages />,
      },
      {
        path: "/applied-jobs",
        element: <WorkerAppliedJobs />,
      },
    ],
  },
  {
    path: "/register",
    element: <WorkerLogin />,
  },
  {
    path: "/worker/profile-setup",
    element: <WorkerProfileSetup />,
  },
  {
    path: "/contractor/post-job",
    element: (
      <JobProvider>
        <PostJob />
      </JobProvider>
    ),
  },
  {
    path: "/contractor/dashboard",
    element: (
      <JobProvider>
        <ContractorDashboard />
      </JobProvider>
    ),
  },
  {
    path: "/contractor/jobs",
    element: (
      <JobProvider>
        <ContractorJobs />
      </JobProvider>
    ),
  },
  {
    path: "/contractor/messages",
    element: (
      <JobProvider>
        <ContractorMessages />
      </JobProvider>
    ),
  },
  {
    path: "/contractor/edit-job/:id",
    element: (
      <JobProvider>
        <EditJob />
      </JobProvider>
    ),
  },
]);

const App = () => {
  return (
    <main>
      <RouterProvider router={appRouter}></RouterProvider>
    </main>
  );
};

export default App;