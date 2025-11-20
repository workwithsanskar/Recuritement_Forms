// ApplicantsList.jsx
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
          applicants_database.exe
        </div>
      </div>
      <div className="text-gray-400 font-mono text-sm">
        records: {dataLength}
      </div>
    </div>
  </div>
));

export default function ApplicantsList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      setError("Failed to load applicants. Please check your connection.");
      toast.error("Failed to load applicants!");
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
    toast.success("Refreshing applicants list...");
  };

  const getStatusColor = (status) => {
    const colors = {
      Verified: "bg-green-500/20 text-green-400 border-green-500/30",
      Rejected: "bg-red-500/20 text-red-400 border-red-500/30",
      Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    };
    return colors[status] || colors.Pending;
  };

  const getStatusIcon = (status) => {
    const icons = {
      Verified: "fas fa-check-circle",
      Rejected: "fas fa-times-circle",
      Pending: "fas fa-clock",
    };
    return icons[status] || "fas fa-clock";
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
                  > loading_applicants...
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
                  > no_applications_found
                </div>
                <p className="text-gray-500 font-mono">
                  // be_the_first_to_apply
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-700">
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        photo
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        name
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        email
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        phone
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        college
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        role
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        status
                      </th>
                      <th className="p-4 text-left font-semibold text-gray-300 border-b border-gray-600 font-mono">
                        date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((app) => (
                      <tr
                        key={app.id}
                        className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors duration-150"
                      >
                        <td className="p-4">
                          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-600">
                            {app.photo ? (
                              <img
                                src={app.photo}
                                alt={app.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <i className="fas fa-user text-gray-400"></i>
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-medium text-gray-200 font-mono">
                            {app.name}
                          </div>
                        </td>
                        <td className="p-4">
                          <a
                            href={`mailto:${app.email}`}
                            className="text-blue-400 hover:underline font-mono text-sm"
                          >
                            {app.email}
                          </a>
                        </td>
                        <td className="p-4">
                          <a
                            href={`tel:${app.phone}`}
                            className="text-gray-300 font-mono"
                          >
                            {app.phone}
                          </a>
                        </td>
                        <td className="p-4">
                          <span className="text-gray-300 font-mono text-sm">
                            {app.college}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 font-mono">
                            {app.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-mono ${getStatusColor(
                              app.status || "Pending"
                            )}`}
                          >
                            <i
                              className={`mr-1 ${getStatusIcon(
                                app.status || "Pending"
                              )}`}
                            ></i>
                            {app.status || "Pending"}
                          </span>
                        </td>
                        <td className="p-4 text-sm text-gray-400 font-mono">
                          {app.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Refresh Button */}
          <div className="px-6 py-4 border-t border-gray-700 bg-gray-900/50">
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
  );
}
