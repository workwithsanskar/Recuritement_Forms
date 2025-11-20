// VerificationDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const TerminalHeader = React.memo(({ pendingCount, verifiedCount }) => (
  <div className="bg-gray-800 px-6 py-4 border-b border-blue-500/30">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-blue-400 font-mono text-sm">
          verification_dashboard.exe
        </div>
      </div>
      <div className="text-gray-400 font-mono text-sm">
        pending: {pendingCount} | verified: {verifiedCount}
      </div>
    </div>
  </div>
));

const ApplicantCard = React.memo(
  ({ applicant, onVerify, onReject, loading }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
      <div className="bg-gray-800 rounded-xl border border-yellow-500/30 hover:border-yellow-500/50 transition-all duration-300">
        <div className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <div className="relative">
              <img
                src={applicant.photo || "/api/placeholder/60/60"}
                alt={applicant.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-yellow-500/50"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full border-2 border-gray-800 flex items-center justify-center">
                <i className="fas fa-clock text-white text-xs"></i>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white font-mono">
                {applicant.name}
              </h3>
              <p className="text-blue-400 font-mono text-sm">
                {applicant.role}
              </p>
              <p className="text-gray-400 font-mono text-sm">
                {applicant.college}
              </p>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 font-mono text-sm">
                <i className="fas fa-clock mr-2"></i>
                Pending
              </div>
              <p className="text-gray-500 font-mono text-xs mt-1">
                {applicant.date}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <div className="flex items-center text-gray-300 mb-2">
                <i className="fas fa-envelope mr-2 w-4 text-blue-400"></i>
                <span className="font-mono">{applicant.email}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="fas fa-phone mr-2 w-4 text-green-400"></i>
                <span className="font-mono">{applicant.phone}</span>
              </div>
            </div>
            <div>
              <div className="flex items-center text-gray-300 mb-2">
                <i className="fas fa-university mr-2 w-4 text-yellow-400"></i>
                <span className="font-mono">{applicant.branch}</span>
              </div>
              <div className="flex items-center text-gray-300">
                <i className="fab fa-github mr-2 w-4 text-gray-300"></i>
                <span className="font-mono truncate">
                  {applicant.github?.split("/").pop()}
                </span>
              </div>
            </div>
          </div>

          {isExpanded && (
            <div className="mt-4 p-4 bg-gray-700/50 rounded-lg border border-gray-600">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="text-green-400 font-mono mb-2">Education</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-gray-400">10th:</span>
                      <span className="text-white">
                        {applicant.tenthBoard} - {applicant.tenthMarks}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">12th:</span>
                      <span className="text-white">
                        {applicant.twelfthBoard} - {applicant.twelfthMarks}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-orange-400 font-mono mb-2">Skills</h4>
                  <p className="text-white text-sm">{applicant.skills}</p>
                </div>
              </div>
              {applicant.reason && (
                <div className="mt-3 pt-3 border-t border-gray-600">
                  <h4 className="text-cyan-400 font-mono mb-2">Motivation</h4>
                  <p className="text-white text-sm italic">
                    "{applicant.reason}"
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-400 hover:text-white transition-colors font-mono text-sm"
            >
              {isExpanded ? (
                <>
                  <i className="fas fa-chevron-up mr-2"></i>Show Less
                </>
              ) : (
                <>
                  <i className="fas fa-chevron-down mr-2"></i>Show More
                </>
              )}
            </button>

            <div className="flex space-x-2">
              <button
                onClick={() => onReject(applicant.id)}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center space-x-2 font-mono text-sm disabled:opacity-50"
              >
                <i className="fas fa-times"></i>
                <span>Reject</span>
              </button>
              <button
                onClick={() => onVerify(applicant.id)}
                disabled={loading}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2 font-mono text-sm disabled:opacity-50"
              >
                <i className="fas fa-check"></i>
                <span>Verify</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default function VerificationDashboard() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [filter, setFilter] = useState("all"); // all, pending, verified

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://69137468f34a2ff1170c0814.mockapi.io/TECH_RECRUITMENT"
      );
      setApplicants(res.data.reverse());
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to load applicants!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  const handleVerify = async (applicantId) => {
    try {
      setVerifying(true);

      // In a real application, you would send a verification email here
      // For demo purposes, we'll simulate this
      const applicant = applicants.find((app) => app.id === applicantId);

      // Simulate email sending
      await simulateEmailVerification(applicant);

      // Update applicant status to verified
      await axios.put(
        `https://69137468f34a2ff1170c0814.mockapi.io/TECH_RECRUITMENT/${applicantId}`,
        {
          status: "Verified",
          verifiedDate: new Date().toLocaleString(),
          verifiedBy: "Admin",
        }
      );

      toast.success(`✅ ${applicant.name} verified successfully! Email sent.`);
      fetchApplicants(); // Refresh data
    } catch (err) {
      console.error("Verification error:", err);
      toast.error("❌ Verification failed!");
    } finally {
      setVerifying(false);
    }
  };

  const handleReject = async (applicantId) => {
    try {
      setVerifying(true);
      const applicant = applicants.find((app) => app.id === applicantId);

      // Simulate rejection email
      await simulateRejectionEmail(applicant);

      await axios.put(
        `https://69137468f34a2ff1170c0814.mockapi.io/TECH_RECRUITMENT/${applicantId}`,
        {
          status: "Rejected",
          rejectionDate: new Date().toLocaleString(),
        }
      );

      toast.success(`❌ ${applicant.name} rejected. Notification sent.`);
      fetchApplicants();
    } catch (err) {
      console.error("Rejection error:", err);
      toast.error("❌ Rejection failed!");
    } finally {
      setVerifying(false);
    }
  };

  const simulateEmailVerification = async (applicant) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Verification email sent to: ${applicant.email}`);
        console.log("Email content:", {
          to: applicant.email,
          subject: `🎉 Welcome to SkillDev Team, ${applicant.name}!`,
          body: `Dear ${applicant.name},

Congratulations! Your application for the ${
            applicant.role
          } position has been verified and accepted.

We are excited to welcome you to the SkillDev Team. Here are your application details:

- Role: ${applicant.role}
- College: ${applicant.college}
- Branch: ${applicant.branch}
- Verification Date: ${new Date().toLocaleDateString()}

Next Steps:
1. You will be added to our team communication channels
2. Attend the orientation session
3. Meet your team lead and get started

Welcome aboard!

Best regards,
SkillDev Team
          `,
        });
        resolve(true);
      }, 1000);
    });
  };

  const simulateRejectionEmail = async (applicant) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Rejection email sent to: ${applicant.email}`);
        console.log("Email content:", {
          to: applicant.email,
          subject: `Update on Your Application - SkillDev Team`,
          body: `Dear ${applicant.name},

Thank you for your interest in joining the SkillDev Team and for the time you invested in your application for the ${applicant.role} position.

After careful consideration, we regret to inform you that we will not be moving forward with your application at this time.

We encourage you to apply again in the future as you gain more experience.

We wish you the best in your future endeavors.

Best regards,
SkillDev Team
          `,
        });
        resolve(true);
      }, 1000);
    });
  };

  const pendingApplicants = applicants.filter(
    (app) => !app.status || app.status === "Pending"
  );
  const verifiedApplicants = applicants.filter(
    (app) => app.status === "Verified"
  );
  const rejectedApplicants = applicants.filter(
    (app) => app.status === "Rejected"
  );

  const filteredApplicants =
    filter === "pending"
      ? pendingApplicants
      : filter === "verified"
      ? verifiedApplicants
      : filter === "rejected"
      ? rejectedApplicants
      : applicants;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-blue-500/30">
          <TerminalHeader
            pendingCount={pendingApplicants.length}
            verifiedCount={verifiedApplicants.length}
          />

          {/* Stats Overview */}
          <div className="p-6 bg-gray-900/50 border-b border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <div className="text-2xl font-bold text-white font-mono">
                  {applicants.length}
                </div>
                <div className="text-gray-400 font-mono text-sm">
                  Total Applications
                </div>
              </div>
              <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/30">
                <div className="text-2xl font-bold text-yellow-400 font-mono">
                  {pendingApplicants.length}
                </div>
                <div className="text-yellow-400 font-mono text-sm">
                  Pending Review
                </div>
              </div>
              <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/30">
                <div className="text-2xl font-bold text-green-400 font-mono">
                  {verifiedApplicants.length}
                </div>
                <div className="text-green-400 font-mono text-sm">
                  Verified Members
                </div>
              </div>
              <div className="bg-red-500/10 p-4 rounded-lg border border-red-500/30">
                <div className="text-2xl font-bold text-red-400 font-mono">
                  {rejectedApplicants.length}
                </div>
                <div className="text-red-400 font-mono text-sm">Rejected</div>
              </div>
            </div>
          </div>

          {/* Filter Controls */}
          <div className="p-6 border-b border-gray-700">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    filter === "all"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  All ({applicants.length})
                </button>
                <button
                  onClick={() => setFilter("pending")}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    filter === "pending"
                      ? "bg-yellow-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Pending ({pendingApplicants.length})
                </button>
                <button
                  onClick={() => setFilter("verified")}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    filter === "verified"
                      ? "bg-green-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Verified ({verifiedApplicants.length})
                </button>
                <button
                  onClick={() => setFilter("rejected")}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    filter === "rejected"
                      ? "bg-red-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Rejected ({rejectedApplicants.length})
                </button>
              </div>

              <button
                onClick={fetchApplicants}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 font-mono text-sm disabled:opacity-50"
              >
                <i className="fas fa-sync-alt"></i>
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="text-gray-400 mt-4 font-mono">
                  > loading_applications...
                </p>
              </div>
            ) : filteredApplicants.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-4 font-mono">
                  > no_applications_found
                </div>
                <p className="text-gray-500 font-mono">
                  // no applications match the current filter
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredApplicants.map((applicant) => (
                  <ApplicantCard
                    key={applicant.id}
                    applicant={applicant}
                    onVerify={handleVerify}
                    onReject={handleReject}
                    loading={verifying}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
