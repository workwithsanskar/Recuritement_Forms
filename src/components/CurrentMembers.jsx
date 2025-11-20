// CurrentMembers.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const TerminalHeader = React.memo(({ dataLength }) => (
  <div className="bg-gray-800 px-6 py-4 border-b border-blue-500/30">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-blue-400 font-mono text-sm">
          team_members_database.exe
        </div>
      </div>
      <div className="text-gray-400 font-mono text-sm">
        active_members: {dataLength}
      </div>
    </div>
  </div>
));

const MemberCard = React.memo(({ member, onClick }) => {
  const isVerified = member.status === "Verified";
  const isPending = !member.status || member.status === "Pending";
  const isRejected = member.status === "Rejected";

  return (
    <div
      onClick={() => onClick(member)}
      className={`bg-gray-800 rounded-xl p-6 border transition-all duration-300 hover:shadow-2xl cursor-pointer group ${
        isVerified
          ? "border-green-500/30 hover:border-green-500/60 hover:shadow-green-500/10"
          : isPending
          ? "border-yellow-500/30 hover:border-yellow-500/60 hover:shadow-yellow-500/10"
          : "border-red-500/30 hover:border-red-500/60 hover:shadow-red-500/10"
      }`}
    >
      <div className="flex items-center space-x-4 mb-4">
        <div className="relative">
          <img
            src={member.photo || "/api/placeholder/80/80"}
            alt={member.name}
            className="w-20 h-20 rounded-full object-cover border-2 transition-colors"
          />
          <div
            className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-gray-800 flex items-center justify-center ${
              isVerified
                ? "bg-green-500"
                : isPending
                ? "bg-yellow-500"
                : "bg-red-500"
            }`}
          >
            <i
              className={`text-white text-xs ${
                isVerified
                  ? "fas fa-check"
                  : isPending
                  ? "fas fa-clock"
                  : "fas fa-times"
              }`}
            ></i>
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white font-mono group-hover:text-blue-400 transition-colors">
            {member.name}
          </h3>
          <p className="text-blue-400 font-mono text-sm">{member.role}</p>
          <div
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium font-mono mt-1 ${
              isVerified
                ? "bg-green-500/20 text-green-400"
                : isPending
                ? "bg-yellow-500/20 text-yellow-400"
                : "bg-red-500/20 text-red-400"
            }`}
          >
            <i
              className={`mr-1 ${
                isVerified
                  ? "fas fa-check-circle"
                  : isPending
                  ? "fas fa-clock"
                  : "fas fa-times-circle"
              }`}
            ></i>
            {isVerified ? "Verified" : isPending ? "Pending" : "Rejected"}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-gray-300 text-sm">
          <i className="fas fa-envelope mr-2 w-4 text-blue-400"></i>
          <span className="font-mono truncate">{member.email}</span>
        </div>
        <div className="flex items-center text-gray-300 text-sm">
          <i className="fas fa-phone mr-2 w-4 text-green-400"></i>
          <span className="font-mono">{member.phone}</span>
        </div>
        <div className="flex items-center text-gray-300 text-sm">
          <i className="fas fa-birthday-cake mr-2 w-4 text-purple-400"></i>
          <span className="font-mono">{member.dob}</span>
        </div>
        <div className="flex items-center text-gray-300 text-sm">
          <i className="fas fa-university mr-2 w-4 text-yellow-400"></i>
          <span className="font-mono truncate">
            {member.college} - {member.branch}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center text-xs text-gray-400">
          <span className="font-mono">click_for_details</span>
          <i className="fas fa-chevron-right group-hover:translate-x-1 transition-transform"></i>
        </div>
      </div>
    </div>
  );
});

const MemberModal = React.memo(({ member, onClose }) => {
  if (!member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[95vh] overflow-y-auto border border-blue-500/30 relative">
        {/* Modal Header */}
        <div className="bg-gray-900 px-6 py-4 border-b border-blue-500/30 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-blue-400 font-mono text-lg">
                member_details.exe
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-gray-400 font-mono text-sm">
                id: {member.id}
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-700 rounded-lg"
                title="Close (Esc)"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mb-8">
            <div className="relative">
              <img
                src={member.photo || "/api/placeholder/120/120"}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500/30"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-2 border-gray-800 flex items-center justify-center">
                <i className="fas fa-check text-white text-xs"></i>
              </div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="text-3xl font-bold text-white font-mono mb-2">
                {member.name}
              </h2>
              <div className="flex flex-wrap gap-2 mb-3">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 font-mono text-sm">
                  <i className="fas fa-code mr-2"></i>
                  {member.role}
                </div>
                <div
                  className={`inline-flex items-center px-3 py-1 rounded-full font-mono text-sm ${
                    member.status === "Verified"
                      ? "bg-green-500/20 text-green-400"
                      : member.status === "Rejected"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  <i
                    className={`mr-2 ${
                      member.status === "Verified"
                        ? "fas fa-check-circle"
                        : member.status === "Rejected"
                        ? "fas fa-times-circle"
                        : "fas fa-clock"
                    }`}
                  ></i>
                  {member.status || "Pending"}
                </div>
              </div>
              <p className="text-gray-400 font-mono text-sm">
                Joined: {member.date}
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-700/50 p-4 rounded-lg text-center">
              <div className="text-blue-400 text-2xl font-bold font-mono">
                <i className="fas fa-star"></i>
              </div>
              <div className="text-white font-mono text-sm">Technical</div>
            </div>
            <div className="bg-gray-700/50 p-4 rounded-lg text-center">
              <div className="text-green-400 text-2xl font-bold font-mono">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="text-white font-mono text-sm">Active</div>
            </div>
            <div className="bg-gray-700/50 p-4 rounded-lg text-center">
              <div className="text-yellow-400 text-2xl font-bold font-mono">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="text-white font-mono text-sm">Student</div>
            </div>
            <div className="bg-gray-700/50 p-4 rounded-lg text-center">
              <div className="text-purple-400 text-2xl font-bold font-mono">
                <i className="fas fa-bolt"></i>
              </div>
              <div className="text-white font-mono text-sm">Available</div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Basic Information */}
            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600">
              <h3 className="text-blue-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-user mr-3"></i>
                basic_information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-600">
                  <span className="text-gray-400 font-mono">full_name:</span>
                  <span className="text-white font-mono">{member.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-600">
                  <span className="text-gray-400 font-mono">email:</span>
                  <a
                    href={`mailto:${member.email}`}
                    className="text-blue-400 font-mono hover:underline"
                  >
                    {member.email}
                  </a>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-600">
                  <span className="text-gray-400 font-mono">phone:</span>
                  <a
                    href={`tel:${member.phone}`}
                    className="text-green-400 font-mono hover:underline"
                  >
                    {member.phone}
                  </a>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-400 font-mono">
                    date_of_birth:
                  </span>
                  <span className="text-white font-mono">{member.dob}</span>
                </div>
              </div>
            </div>

            {/* Current Education */}
            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600">
              <h3 className="text-yellow-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-university mr-3"></i>
                current_education
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-600">
                  <span className="text-gray-400 font-mono">college:</span>
                  <span className="text-white font-mono">{member.college}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-400 font-mono">branch:</span>
                  <span className="text-white font-mono">{member.branch}</span>
                </div>
              </div>
            </div>

            {/* Education Details */}
            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 lg:col-span-2">
              <h3 className="text-green-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-graduation-cap mr-3"></i>
                educational_background
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-600/30 p-4 rounded-lg">
                  <h4 className="text-green-300 font-mono mb-3 flex items-center">
                    <i className="fas fa-code-branch mr-2"></i>
                    10th_grade
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-mono">board:</span>
                      <span className="text-white font-mono">
                        {member.tenthBoard}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-mono">marks:</span>
                      <span className="text-white font-mono">
                        {member.tenthMarks}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-600/30 p-4 rounded-lg">
                  <h4 className="text-blue-300 font-mono mb-3 flex items-center">
                    <i className="fas fa-code-branch mr-2"></i>
                    12th_grade
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-mono">board:</span>
                      <span className="text-white font-mono">
                        {member.twelfthBoard}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400 font-mono">marks:</span>
                      <span className="text-white font-mono">
                        {member.twelfthMarks}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Social */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600">
              <h3 className="text-orange-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-laptop-code mr-3"></i>
                technical_skills
              </h3>
              <div className="bg-gray-600/30 p-4 rounded-lg">
                <p className="text-white text-sm font-mono leading-relaxed">
                  {member.skills}
                </p>
              </div>
            </div>

            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600">
              <h3 className="text-purple-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-share-alt mr-3"></i>
                social_profiles
              </h3>
              <div className="space-y-3">
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-gray-600/30 rounded-lg hover:bg-gray-600/50 transition-colors group"
                  >
                    <div className="flex items-center">
                      <i className="fab fa-github mr-3 text-gray-300 text-lg"></i>
                      <span className="text-white font-mono">GitHub</span>
                    </div>
                    <i className="fas fa-external-link-alt text-gray-400 group-hover:text-blue-400 transition-colors"></i>
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-gray-600/30 rounded-lg hover:bg-gray-600/50 transition-colors group"
                  >
                    <div className="flex items-center">
                      <i className="fab fa-linkedin mr-3 text-blue-400 text-lg"></i>
                      <span className="text-white font-mono">LinkedIn</span>
                    </div>
                    <i className="fas fa-external-link-alt text-gray-400 group-hover:text-blue-400 transition-colors"></i>
                  </a>
                )}
                {member.instagram && (
                  <div className="flex items-center justify-between p-3 bg-gray-600/30 rounded-lg">
                    <div className="flex items-center">
                      <i className="fab fa-instagram mr-3 text-pink-400 text-lg"></i>
                      <span className="text-white font-mono">
                        {member.instagram}
                      </span>
                    </div>
                  </div>
                )}
                {!member.github && !member.linkedin && !member.instagram && (
                  <div className="text-gray-500 font-mono text-center py-4">
                    No social profiles provided
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Reason & Additional Info */}
          {member.reason && (
            <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600 mb-6">
              <h3 className="text-cyan-400 font-mono text-lg mb-4 flex items-center">
                <i className="fas fa-comment mr-3"></i>
                motivation
              </h3>
              <div className="bg-gray-600/30 p-4 rounded-lg">
                <p className="text-white text-sm italic leading-relaxed">
                  "{member.reason}"
                </p>
              </div>
            </div>
          )}

          {/* Contact Information */}
          <div className="bg-gray-700/50 p-6 rounded-lg border border-gray-600">
            <h3 className="text-red-400 font-mono text-lg mb-4 flex items-center">
              <i className="fas fa-address-card mr-3"></i>
              contact_information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center justify-center p-3 bg-blue-600/20 text-blue-400 rounded-lg hover:bg-blue-600/30 transition-colors group font-mono"
              >
                <i className="fas fa-envelope mr-2"></i>
                Send Email
                <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
              </a>
              <a
                href={`https://wa.me/${member.whatsapp?.replace(/-/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center p-3 bg-green-600/20 text-green-400 rounded-lg hover:bg-green-600/30 transition-colors group font-mono"
              >
                <i className="fab fa-whatsapp mr-2"></i>
                WhatsApp
                <i className="fas fa-external-link-alt ml-2 transform group-hover:scale-110 transition-transform"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Modal Footer with Back Button */}
        <div className="bg-gray-900 px-6 py-4 border-t border-blue-500/30 sticky bottom-0">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
            <div className="text-gray-400 font-mono text-sm">
              Press{" "}
              <kbd className="px-2 py-1 bg-gray-700 rounded text-xs">ESC</kbd>{" "}
              to close
            </div>
            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors flex items-center space-x-2 font-mono"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Back to Members
              </button>
              <button
                onClick={() => window.print()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 font-mono"
              >
                <i className="fas fa-print mr-2"></i>
                Print Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

// Keyboard hook for ESC key
const useEscapeKey = (callback) => {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        callback();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [callback]);
};

export default function CurrentMembers() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);

  // Add ESC key support to close modal
  useEscapeKey(() => {
    if (selectedMember) {
      setSelectedMember(null);
    }
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        "https://69137468f34a2ff1170c0814.mockapi.io/TECH_RECRUITMENT"
      );
      setData(res.data.reverse());
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load team members. Please check your connection.");
      toast.error("Failed to load team members!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleRetry = () => {
    fetchData();
  };

  const handleRefresh = () => {
    fetchData();
    toast.success("Refreshing team members list...");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-blue-500/30">
          <TerminalHeader dataLength={data.length} />

          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                <p className="text-gray-400 mt-4 font-mono">
                  > loading_team_members...
                </p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <div className="text-red-400 text-lg mb-4 font-mono">
                  > {error}
                </div>
                <button
                  onClick={handleRetry}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-mono"
                >
                  <i className="fas fa-redo mr-2"></i>
                  retry
                </button>
              </div>
            ) : data.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 text-lg mb-4 font-mono">
                  > no_team_members_found
                </div>
                <p className="text-gray-500 font-mono">
                  // be_the_first_to_join
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.map((member) => (
                  <MemberCard
                    key={member.id}
                    member={member}
                    onClick={setSelectedMember}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Refresh Button */}
          <div className="px-6 py-4 border-t border-gray-700 bg-gray-900/50">
            <div className="flex justify-between items-center">
              <div className="text-gray-400 font-mono text-sm">
                {data.length} members found
              </div>
              <button
                onClick={handleRefresh}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 font-mono text-sm disabled:opacity-50"
              >
                <i className="fas fa-sync-alt"></i>
                <span>refresh_data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Member Detail Modal */}
      <MemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </div>
  );
}
