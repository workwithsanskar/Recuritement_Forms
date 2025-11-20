// SuggestionBox.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const TerminalHeader = React.memo(({ suggestionCount }) => (
  <div className="bg-gray-800 px-6 py-4 border-b border-blue-500/30">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-blue-400 font-mono text-sm">
          suggestion_box.exe
        </div>
      </div>
      <div className="text-gray-400 font-mono text-sm">
        suggestions: {suggestionCount}
      </div>
    </div>
  </div>
));

const SuggestionForm = React.memo(({ onSubmit, loading }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: "project-idea",
    title: "",
    description: "",
    priority: "medium",
    category: "technical",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  const suggestionTypes = [
    {
      value: "project-idea",
      label: "💡 Project Idea",
      description: "Share a new project idea",
    },
    {
      value: "improvement",
      label: "🚀 Improvement",
      description: "Suggest improvements to existing projects",
    },
    {
      value: "technical-issue",
      label: "🐛 Technical Issue",
      description: "Report a technical problem",
    },
    {
      value: "feature-request",
      label: "⭐ Feature Request",
      description: "Request a new feature",
    },
    {
      value: "team-process",
      label: "⚙️ Team Process",
      description: "Improve team workflows",
    },
    {
      value: "learning-resource",
      label: "📚 Learning Resource",
      description: "Share helpful resources",
    },
    { value: "other", label: "🔮 Other", description: "Any other suggestions" },
  ];

  const categories = [
    {
      value: "technical",
      label: "Technical",
      color: "bg-blue-500/20 text-blue-400",
    },
    {
      value: "design",
      label: "Design",
      color: "bg-purple-500/20 text-purple-400",
    },
    {
      value: "management",
      label: "Management",
      color: "bg-green-500/20 text-green-400",
    },
    {
      value: "learning",
      label: "Learning",
      color: "bg-yellow-500/20 text-yellow-400",
    },
    {
      value: "community",
      label: "Community",
      color: "bg-pink-500/20 text-pink-400",
    },
  ];

  const priorities = [
    { value: "low", label: "Low", color: "bg-gray-500/20 text-gray-400" },
    { value: "medium", label: "Medium", color: "bg-blue-500/20 text-blue-400" },
    { value: "high", label: "High", color: "bg-orange-500/20 text-orange-400" },
    { value: "urgent", label: "Urgent", color: "bg-red-500/20 text-red-400" },
  ];

  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-blue-500/30 mb-6">
      <h3 className="text-xl font-bold text-white font-mono mb-4 flex items-center">
        <i className="fas fa-lightbulb mr-3 text-yellow-400"></i>
        submit_suggestion
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
              <span>your_name</span>
              <span className="text-red-400 ml-1">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
              <span>email</span>
              <span className="text-gray-400 ml-1">(optional)</span>
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
              placeholder="your@email.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
              <span>suggestion_type</span>
              <span className="text-red-400 ml-1">*</span>
            </label>
            <select
              id="type"
              value={form.type}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
              required
            >
              {suggestionTypes.map((type) => (
                <option
                  key={type.value}
                  value={type.value}
                  className="text-gray-200"
                >
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
              <span>category</span>
              <span className="text-red-400 ml-1">*</span>
            </label>
            <select
              id="category"
              value={form.category}
              onChange={handleChange}
              className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
              required
            >
              {categories.map((cat) => (
                <option
                  key={cat.value}
                  value={cat.value}
                  className="text-gray-200"
                >
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
            <span>priority</span>
          </label>
          <div className="flex flex-wrap gap-2 mt-2">
            {priorities.map((priority) => (
              <label
                key={priority.value}
                className="flex items-center cursor-pointer"
              >
                <input
                  type="radio"
                  name="priority"
                  value={priority.value}
                  checked={form.priority === priority.value}
                  onChange={handleChange}
                  className="hidden"
                />
                <span
                  className={`px-3 py-2 rounded-lg font-mono text-sm transition-all ${
                    form.priority === priority.value
                      ? priority.color + " border-2 border-current"
                      : "bg-gray-700 text-gray-400 border-2 border-gray-600 hover:bg-gray-600"
                  }`}
                >
                  {priority.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
            <span>suggestion_title</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
            placeholder="Brief title of your suggestion..."
            required
          />
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono text-sm">
            <span>detailed_description</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <textarea
            id="description"
            value={form.description}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
            placeholder="Describe your suggestion in detail. Include benefits, implementation ideas, etc."
            rows="6"
            required
          ></textarea>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 font-mono disabled:opacity-50"
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                <span>submitting...</span>
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane"></i>
                <span>submit_suggestion</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
});

const SuggestionCard = React.memo(({ suggestion, onVote, onStatusUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTypeIcon = (type) => {
    const icons = {
      "project-idea": "💡",
      improvement: "🚀",
      "technical-issue": "🐛",
      "feature-request": "⭐",
      "team-process": "⚙️",
      "learning-resource": "📚",
      other: "🔮",
    };
    return icons[type] || "💡";
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      "under-review": "bg-blue-500/20 text-blue-400 border-blue-500/30",
      approved: "bg-green-500/20 text-green-400 border-green-500/30",
      implemented: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      rejected: "bg-red-500/20 text-red-400 border-red-500/30",
    };
    return colors[status] || colors.pending;
  };

  const getPriorityColor = (priority) => {
    const colors = {
      low: "text-gray-400",
      medium: "text-blue-400",
      high: "text-orange-400",
      urgent: "text-red-400",
    };
    return colors[priority] || colors.medium;
  };

  const getCategoryColor = (category) => {
    const colors = {
      technical: "bg-blue-500/20 text-blue-400",
      design: "bg-purple-500/20 text-purple-400",
      management: "bg-green-500/20 text-green-400",
      learning: "bg-yellow-500/20 text-yellow-400",
      community: "bg-pink-500/20 text-pink-400",
    };
    return colors[category] || colors.technical;
  };

  return (
    <div
      className={`bg-gray-800 rounded-xl border transition-all duration-300 suggestion-card ${
        isExpanded ? "border-blue-500/50" : "border-gray-700"
      }`}
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="text-2xl suggestion-icon">
              {getTypeIcon(suggestion.type)}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-mono">
                {suggestion.title}
              </h3>
              <div className="flex flex-wrap gap-2 mt-1">
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium font-mono status-badge ${getStatusColor(
                    suggestion.status
                  )}`}
                >
                  {suggestion.status.replace("-", " ")}
                </span>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium font-mono ${getCategoryColor(
                    suggestion.category
                  )}`}
                >
                  {suggestion.category}
                </span>
                <span
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium font-mono priority-indicator priority-${
                    suggestion.priority
                  } ${getPriorityColor(
                    suggestion.priority
                  )} border border-current/30`}
                >
                  <i className="fas fa-fire mr-1"></i>
                  {suggestion.priority}
                </span>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-gray-400 font-mono text-sm">
              {new Date(suggestion.date).toLocaleDateString()}
            </div>
            <div className="text-gray-500 font-mono text-xs mt-1">
              by {suggestion.name || "Anonymous"}
            </div>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {suggestion.description}
        </p>

        {isExpanded && (
          <div className="mt-4 p-4 bg-gray-700/30 rounded-lg border border-gray-600 suggestion-description">
            <h4 className="text-cyan-400 font-mono text-sm mb-2">
              Full Description:
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {suggestion.description}
            </p>

            {suggestion.email && (
              <div className="mt-3 pt-3 border-t border-gray-600">
                <div className="text-gray-400 font-mono text-sm">
                  <i className="fas fa-envelope mr-2"></i>
                  Contact: {suggestion.email}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onVote(suggestion.id)}
              className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors font-mono text-sm vote-animation"
            >
              <i className="fas fa-thumbs-up"></i>
              <span>({suggestion.votes || 0})</span>
            </button>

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
          </div>

          {/* Admin actions - would be conditional based on user role */}
          <div className="flex space-x-2">
            <select
              value={suggestion.status}
              onChange={(e) => onStatusUpdate(suggestion.id, e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-1 text-white font-mono text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="pending">Pending</option>
              <option value="under-review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="implemented">Implemented</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
});

export default function SuggestionBox() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const fetchSuggestions = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://69137468f34a2ff1170c0814.mockapi.io/SUGGESTIONS"
      );
      setSuggestions(res.data.reverse());
    } catch (err) {
      console.error("Fetch error:", err);
      // If the endpoint doesn't exist, use mock data
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const handleSubmitSuggestion = async (formData) => {
    try {
      setSubmitting(true);

      const newSuggestion = {
        ...formData,
        date: new Date().toISOString(),
        status: "pending",
        votes: 0,
        id: Date.now().toString(), // Temporary ID for mock API
      };

      // In a real app, you would POST to your API
      await axios.post(
        "https://69137468f34a2ff1170c0814.mockapi.io/SUGGESTIONS",
        newSuggestion
      );

      toast.success("🎉 Suggestion submitted successfully!");

      // Reset form by reloading the component state
      fetchSuggestions();
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("❌ Failed to submit suggestion!");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (suggestionId) => {
    const suggestion = suggestions.find((s) => s.id === suggestionId);
    if (!suggestion) return;

    try {
      const updatedSuggestion = {
        ...suggestion,
        votes: (suggestion.votes || 0) + 1,
      };

      await axios.put(
        `https://69137468f34a2ff1170c0814.mockapi.io/SUGGESTIONS/${suggestionId}`,
        updatedSuggestion
      );

      setSuggestions((prev) =>
        prev.map((s) => (s.id === suggestionId ? updatedSuggestion : s))
      );

      toast.success("👍 Vote recorded!");
    } catch (err) {
      console.error("Vote error:", err);
      toast.error("❌ Failed to record vote!");
    }
  };

  const handleStatusUpdate = async (suggestionId, newStatus) => {
    try {
      const suggestion = suggestions.find((s) => s.id === suggestionId);
      const updatedSuggestion = {
        ...suggestion,
        status: newStatus,
      };

      await axios.put(
        `https://69137468f34a2ff1170c0814.mockapi.io/SUGGESTIONS/${suggestionId}`,
        updatedSuggestion
      );

      setSuggestions((prev) =>
        prev.map((s) => (s.id === suggestionId ? updatedSuggestion : s))
      );

      toast.success(`✅ Status updated to ${newStatus}`);
    } catch (err) {
      console.error("Status update error:", err);
      toast.error("❌ Failed to update status!");
    }
  };

  // Filter and sort suggestions
  const filteredSuggestions = suggestions.filter((suggestion) => {
    if (filter === "all") return true;
    return suggestion.status === filter;
  });

  const sortedSuggestions = [...filteredSuggestions].sort((a, b) => {
    switch (sortBy) {
      case "newest":
        return new Date(b.date) - new Date(a.date);
      case "oldest":
        return new Date(a.date) - new Date(b.date);
      case "most-votes":
        return (b.votes || 0) - (a.votes || 0);
      case "least-votes":
        return (a.votes || 0) - (b.votes || 0);
      default:
        return new Date(b.date) - new Date(a.date);
    }
  });

  const statusCounts = {
    all: suggestions.length,
    pending: suggestions.filter((s) => s.status === "pending").length,
    "under-review": suggestions.filter((s) => s.status === "under-review")
      .length,
    approved: suggestions.filter((s) => s.status === "approved").length,
    implemented: suggestions.filter((s) => s.status === "implemented").length,
    rejected: suggestions.filter((s) => s.status === "rejected").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-blue-500/30">
          <TerminalHeader suggestionCount={suggestions.length} />

          <div className="p-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6 suggestion-stats">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div
                  key={status}
                  className={`p-3 rounded-lg border text-center cursor-pointer transition-all ${
                    filter === status
                      ? "bg-blue-500/20 border-blue-500/50 text-blue-400"
                      : "bg-gray-700/50 border-gray-600 text-gray-400 hover:bg-gray-700"
                  }`}
                  onClick={() => setFilter(status)}
                >
                  <div className="text-xl font-bold font-mono">{count}</div>
                  <div className="text-xs font-mono capitalize">
                    {status.replace("-", " ")}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 suggestion-grid">
              {/* Suggestion Form */}
              <div className="lg:col-span-1">
                <SuggestionForm
                  onSubmit={handleSubmitSuggestion}
                  loading={submitting}
                />

                {/* Quick Stats */}
                <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                  <h4 className="text-white font-mono text-sm mb-3">
                    💡 Suggestion Tips
                  </h4>
                  <ul className="text-gray-400 text-xs space-y-2">
                    <li>• Be specific and detailed in your description</li>
                    <li>• Include benefits and implementation ideas</li>
                    <li>• Consider technical feasibility</li>
                    <li>• Check for similar suggestions first</li>
                    <li>• Vote on suggestions you support</li>
                  </ul>
                </div>
              </div>

              {/* Suggestions List */}
              <div className="lg:col-span-2">
                <div className="flex flex-wrap gap-4 items-center justify-between mb-6 suggestion-filters">
                  <h3 className="text-xl font-bold text-white font-mono">
                    Community Suggestions ({sortedSuggestions.length})
                  </h3>

                  <div className="flex space-x-2 suggestion-actions">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="most-votes">Most Votes</option>
                      <option value="least-votes">Least Votes</option>
                    </select>

                    <button
                      onClick={fetchSuggestions}
                      disabled={loading}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2 font-mono text-sm disabled:opacity-50"
                    >
                      <i className="fas fa-sync-alt"></i>
                      <span>Refresh</span>
                    </button>
                  </div>
                </div>

                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    <p className="text-gray-400 mt-4 font-mono">
                      > loading_suggestions...
                    </p>
                  </div>
                ) : sortedSuggestions.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-lg mb-4 font-mono">
                      > no_suggestions_found
                    </div>
                    <p className="text-gray-500 font-mono">
                      {filter === "all"
                        ? "// be_the_first_to_suggest"
                        : `// no_${filter}_suggestions`}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sortedSuggestions.map((suggestion) => (
                      <SuggestionCard
                        key={suggestion.id}
                        suggestion={suggestion}
                        onVote={handleVote}
                        onStatusUpdate={handleStatusUpdate}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
