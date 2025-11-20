// App.jsx
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import RecruitmentForm from "./components/RecruitmentForm";
import ApplicantsList from "./components/ApplicantsList";
import CurrentMembers from "./components/CurrentMembers";
import VerificationDashboard from "./components/VerificationDashboard";
import SuggestionBox from "./components/SuggestionBox";
import { Toaster } from "react-hot-toast";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="bg-gradient-to-r from-gray-900 to-blue-900 text-white p-4 shadow-lg border-b border-blue-500/30">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="font-bold text-xl font-mono">
          <i className="fas fa-terminal mr-2 text-blue-400"></i>
          SkillDev Team
        </h1>
        <div className="space-x-6">
          <Link
            to="/"
            className={`hover:text-blue-300 transition-colors duration-200 font-mono text-sm ${
              location.pathname === "/" ? "text-blue-400 font-semibold" : ""
            }`}
          >
            <i className="fas fa-code mr-1"></i>
            Apply
          </Link>
          <Link
            to="/applicants"
            className={`hover:text-blue-300 transition-colors duration-200 font-mono text-sm ${
              location.pathname === "/applicants"
                ? "text-blue-400 font-semibold"
                : ""
            }`}
          >
            <i className="fas fa-database mr-1"></i>
            View Applicants
          </Link>
          <Link
            to="/members"
            className={`hover:text-blue-300 transition-colors duration-200 font-mono text-sm ${
              location.pathname === "/members"
                ? "text-blue-400 font-semibold"
                : ""
            }`}
          >
            <i className="fas fa-users mr-1"></i>
            Team Members
          </Link>
          <Link
            to="/verify"
            className={`hover:text-blue-300 transition-colors duration-200 font-mono text-sm ${
              location.pathname === "/verify"
                ? "text-blue-400 font-semibold"
                : ""
            }`}
          >
            <i className="fas fa-user-check mr-1"></i>
            Verify
          </Link>
          <Link
            to="/suggestions"
            className={`hover:text-blue-300 transition-colors duration-200 font-mono text-sm ${
              location.pathname === "/suggestions"
                ? "text-blue-400 font-semibold"
                : ""
            }`}
          >
            <i className="fas fa-lightbulb mr-1"></i>
            Suggestions
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900">
        <Navigation />

        <Routes>
          <Route path="/" element={<RecruitmentForm />} />
          <Route path="/applicants" element={<ApplicantsList />} />
          <Route path="/members" element={<CurrentMembers />} />
          <Route path="/verify" element={<VerificationDashboard />} />
          <Route path="/suggestions" element={<SuggestionBox />} />
        </Routes>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1e293b",
              color: "#f1f5f9",
              border: "1px solid #334155",
              fontFamily: "monospace",
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: "#10B981",
                secondary: "#fff",
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </div>
    </BrowserRouter>
  );
}
