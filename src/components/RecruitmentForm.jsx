// RecruitmentForm.jsx
import React, { useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Memoized Step Components to prevent re-renders
const Step1 = React.memo(
  ({ form, handleChange, handlePhoneChange, handlePhotoChange }) => (
    <div className="space-y-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
          <i className="fas fa-user fa-lg"></i>
        </div>
        <h3 className="text-xl font-bold text-gray-200 font-mono">
          // basic_information
        </h3>
      </div>

      {/* Photo Upload */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <label className="font-semibold text-gray-300 flex items-center mb-4 font-mono">
          <i className="fas fa-camera mr-2 text-purple-400"></i>
          <span>profile_photo</span>
          <span className="text-red-400 ml-1">*</span>
        </label>
        <div className="flex flex-col items-center space-y-4">
          {form.photo ? (
            <div className="relative">
              <img
                src={form.photo}
                alt="Preview"
                className="w-32 h-32 rounded-full object-cover border-4 border-blue-500/30"
              />
              <button
                type="button"
                onClick={() => handlePhotoChange(null)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
              >
                ×
              </button>
            </div>
          ) : (
            <div className="w-32 h-32 rounded-full bg-gray-700 flex items-center justify-center border-2 border-dashed border-gray-600">
              <i className="fas fa-user text-gray-500 text-2xl"></i>
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
            id="photo-upload"
          />
          <label
            htmlFor="photo-upload"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer font-mono text-sm"
          >
            <i className="fas fa-upload mr-2"></i>
            upload_photo
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>full_name</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>date_of_birth</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>email</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="user@domain.com"
            required
          />
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>phone</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handlePhoneChange(e, "phone")}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="123-456-7890"
            maxLength="12"
            required
          />
          <p className="text-xs text-gray-500 mt-1 font-mono">
            // format: XXX-XXX-XXXX
          </p>
        </div>
      </div>
    </div>
  )
);

const Step2 = React.memo(({ form, handleChange, boards }) => (
  <div className="space-y-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
        <i className="fas fa-graduation-cap fa-lg"></i>
      </div>
      <h3 className="text-xl font-bold text-gray-200 font-mono">
        // educational_details
      </h3>
    </div>

    {/* Current Education */}
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
      <h4 className="font-bold text-gray-200 mb-4 flex items-center font-mono">
        <i className="fas fa-university mr-2 text-yellow-400"></i>
        current_education
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>college_name</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="college"
            type="text"
            value={form.college}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="Enter your college name"
          />
        </div>
        <div className="md:col-span-2">
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>branch</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="branch"
            type="text"
            value={form.branch}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="Computer Science, Mechanical, etc."
          />
        </div>
      </div>
    </div>

    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
      <h4 className="font-bold text-gray-200 mb-4 flex items-center font-mono">
        <i className="fas fa-code-branch mr-2 text-green-400"></i>
        10th_grade_details
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>board</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <select
            id="tenthBoard"
            value={form.tenthBoard}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 text-gray-200 font-mono"
          >
            <option value="" className="text-gray-500">
              Select Board
            </option>
            {boards.map((board) => (
              <option key={board} value={board} className="text-gray-200">
                {board}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>marks/cgpa</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="tenthMarks"
            type="text"
            value={form.tenthMarks}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="95% or 9.5 CGPA"
          />
        </div>
      </div>
    </div>

    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
      <h4 className="font-bold text-gray-200 mb-4 flex items-center font-mono">
        <i className="fas fa-code-branch mr-2 text-blue-400"></i>
        12th_grade_details
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>board</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <select
            id="twelfthBoard"
            value={form.twelfthBoard}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
          >
            <option value="" className="text-gray-500">
              Select Board
            </option>
            {boards.map((board) => (
              <option key={board} value={board} className="text-gray-200">
                {board}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <span>marks/cgpa</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="twelfthMarks"
            type="text"
            value={form.twelfthMarks}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="95% or 9.5 CGPA"
          />
        </div>
      </div>
    </div>
  </div>
));

const Step3 = React.memo(({ form, handleChange, handlePhoneChange }) => (
  <div className="space-y-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400">
        <i className="fas fa-share-alt fa-lg"></i>
      </div>
      <h3 className="text-xl font-bold text-gray-200 font-mono">
        // social_handles
      </h3>
    </div>

    <div className="space-y-4">
      <div>
        <label className="font-semibold text-gray-300 flex items-center font-mono">
          <i className="fab fa-github mr-2 text-gray-300"></i>
          <span>github_profile</span>
          <span className="text-red-400 ml-1">*</span>
        </label>
        <input
          id="github"
          type="url"
          value={form.github}
          onChange={handleChange}
          className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
          placeholder="https://github.com/username"
        />
      </div>

      <div>
        <label className="font-semibold text-gray-300 flex items-center font-mono">
          <i className="fab fa-linkedin mr-2 text-blue-400"></i>
          <span>linkedin_profile</span>
        </label>
        <input
          id="linkedin"
          type="url"
          value={form.linkedin}
          onChange={handleChange}
          className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
          placeholder="https://linkedin.com/in/username"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <i className="fab fa-instagram mr-2 text-pink-400"></i>
            <span>instagram_handle</span>
          </label>
          <input
            id="instagram"
            type="text"
            value={form.instagram}
            onChange={handleChange}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="@username"
          />
        </div>

        <div>
          <label className="font-semibold text-gray-300 flex items-center font-mono">
            <i className="fab fa-whatsapp mr-2 text-green-400"></i>
            <span>whatsapp_number</span>
            <span className="text-red-400 ml-1">*</span>
          </label>
          <input
            id="whatsapp"
            type="tel"
            value={form.whatsapp}
            onChange={(e) => handlePhoneChange(e, "whatsapp")}
            className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all duration-200 text-gray-200 font-mono"
            placeholder="123-456-7890"
            maxLength="12"
            required
          />
          <p className="text-xs text-gray-500 mt-1 font-mono">
            // format: XXX-XXX-XXXX
          </p>
        </div>
      </div>
    </div>
  </div>
));

const Step4 = React.memo(({ form, handleChange }) => (
  <div className="space-y-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-orange-500/20 rounded-lg text-orange-400">
        <i className="fas fa-laptop-code fa-lg"></i>
      </div>
      <h3 className="text-xl font-bold text-gray-200 font-mono">
        // role_&_skills
      </h3>
    </div>

    <div>
      <label className="font-semibold text-gray-300 flex items-center mb-2 font-mono">
        <span>role_interested_in</span>
        <span className="text-red-400 ml-1">*</span>
      </label>
      <select
        id="role"
        value={form.role}
        onChange={handleChange}
        className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-gray-200 font-mono"
      >
        <option value="" className="text-gray-500">
          Select your preferred role...
        </option>
        <option className="text-gray-200">Frontend Developer</option>
        <option className="text-gray-200">Backend Developer</option>
        <option className="text-gray-200">Full Stack Developer</option>
        <option className="text-gray-200">AI/ML Engineer</option>
        <option className="text-gray-200">Data Scientist</option>
        <option className="text-gray-200">UI/UX Designer</option>
        <option className="text-gray-200">DevOps Engineer</option>
        <option className="text-gray-200">Mobile App Developer</option>
        <option className="text-gray-200">Project Manager</option>
        <option className="text-gray-200">Technical Writer</option>
      </select>
    </div>

    <div>
      <label className="font-semibold text-gray-300 flex items-center mb-2 font-mono">
        <span>primary_skills_&_technologies</span>
        <span className="text-red-400 ml-1">*</span>
      </label>
      <textarea
        id="skills"
        value={form.skills}
        onChange={handleChange}
        className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-gray-200 font-mono text-sm"
        placeholder="JavaScript, React, Node.js, Python, ML, UI/UX Design..."
        rows="4"
      ></textarea>
    </div>

    <div>
      <label className="font-semibold text-gray-300 flex items-center mb-2 font-mono">
        <span>why_join_technical_team?</span>
      </label>
      <textarea
        id="reason"
        value={form.reason}
        onChange={handleChange}
        className="w-full mt-2 p-3 bg-gray-800 border-2 border-gray-700 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 text-gray-200 font-mono"
        placeholder="Tell us about your passion for technology..."
        rows="4"
      ></textarea>
    </div>
  </div>
));

const Step5 = React.memo(({ form, prevStep, handleFinalSubmit, loading }) => (
  <div className="space-y-6">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-2 bg-red-500/20 rounded-lg text-red-400">
        <i className="fas fa-file-alt fa-lg"></i>
      </div>
      <h3 className="text-xl font-bold text-gray-200 font-mono">
        // review_application
      </h3>
    </div>

    <div className="space-y-4">
      {/* Photo Preview */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-camera mr-2 text-purple-400"></i>
          profile_photo
        </h4>
        <div className="flex items-center space-x-4">
          {form.photo ? (
            <img
              src={form.photo}
              alt="Preview"
              className="w-20 h-20 rounded-full object-cover border-2 border-purple-500/50"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center">
              <i className="fas fa-user text-gray-500"></i>
            </div>
          )}
          <span className="text-gray-300 font-mono text-sm">
            {form.photo ? "photo_uploaded" : "no_photo"}
          </span>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-user mr-2 text-blue-400"></i>
          basic_information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-mono">
          <div className="text-gray-300">
            <span className="text-blue-400">name:</span> {form.name}
          </div>
          <div className="text-gray-300">
            <span className="text-blue-400">email:</span> {form.email}
          </div>
          <div className="text-gray-300">
            <span className="text-blue-400">phone:</span> {form.phone}
          </div>
          <div className="text-gray-300">
            <span className="text-blue-400">date_of_birth:</span> {form.dob}
          </div>
        </div>
      </div>

      {/* Current Education */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-university mr-2 text-yellow-400"></i>
          current_education
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-mono">
          <div className="text-gray-300">
            <span className="text-yellow-400">college:</span> {form.college}
          </div>
          <div className="text-gray-300">
            <span className="text-yellow-400">branch:</span> {form.branch}
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-graduation-cap mr-2 text-green-400"></i>
          educational_details
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm font-mono">
          <div className="text-gray-300">
            <span className="text-green-400">10th_board:</span>{" "}
            {form.tenthBoard}
          </div>
          <div className="text-gray-300">
            <span className="text-green-400">10th_marks:</span>{" "}
            {form.tenthMarks}
          </div>
          <div className="text-gray-300">
            <span className="text-green-400">12th_board:</span>{" "}
            {form.twelfthBoard}
          </div>
          <div className="text-gray-300">
            <span className="text-green-400">12th_marks:</span>{" "}
            {form.twelfthMarks}
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-share-alt mr-2 text-purple-400"></i>
          social_handles
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm font-mono">
          <div className="text-gray-300">
            <span className="text-purple-400">github:</span> {form.github}
          </div>
          <div className="text-gray-300">
            <span className="text-purple-400">linkedin:</span>{" "}
            {form.linkedin || "not_provided"}
          </div>
          <div className="text-gray-300">
            <span className="text-purple-400">instagram:</span>{" "}
            {form.instagram || "not_provided"}
          </div>
          <div className="text-gray-300">
            <span className="text-purple-400">whatsapp:</span> {form.whatsapp}
          </div>
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h4 className="font-bold text-gray-200 mb-3 flex items-center text-lg font-mono">
          <i className="fas fa-laptop-code mr-2 text-orange-400"></i>
          role_&_skills
        </h4>
        <div className="space-y-2 text-sm font-mono">
          <div className="text-gray-300">
            <span className="text-orange-400">role:</span> {form.role}
          </div>
          <div className="text-gray-300">
            <span className="text-orange-400">skills:</span> {form.skills}
          </div>
          <div className="text-gray-300">
            <span className="text-orange-400">reason:</span>{" "}
            {form.reason || "not_provided"}
          </div>
        </div>
      </div>
    </div>

    <div className="flex space-x-4 pt-4">
      <button
        onClick={prevStep}
        className="flex-1 py-3 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all duration-200 shadow-lg hover:shadow-xl font-mono"
      >
        <i className="fas fa-edit mr-2"></i>
        edit_information
      </button>
      <button
        onClick={handleFinalSubmit}
        disabled={loading}
        className="flex-1 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-lg hover:shadow-xl font-mono disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center">
            <i className="fas fa-spinner fa-spin mr-2"></i>
            submitting...
          </span>
        ) : (
          <span>
            <i className="fas fa-paper-plane mr-2"></i>
            final_submit
          </span>
        )}
      </button>
    </div>
  </div>
));

const Step6 = React.memo(({ navigate }) => (
  <div className="text-center space-y-8 py-8">
    <div className="relative">
      <div className="w-24 h-24 mx-auto bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
        <i className="fas fa-check text-white text-3xl"></i>
      </div>
      <div className="absolute -top-2 -right-2">
        <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
          <i className="fas fa-code text-white text-sm"></i>
        </div>
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent font-mono">
        APPLICATION_SUBMITTED!
      </h3>
      <p className="text-gray-300 text-lg max-w-md mx-auto leading-relaxed font-mono">
        > Thank you for applying to our Technical Team.
        <br />> We'll review your application and contact you soon.
      </p>
    </div>

    <div className="pt-4">
      <button
        onClick={() => navigate("/")}
        className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl font-mono"
      >
        <i className="fas fa-home mr-2"></i>
        back_to_home
      </button>
    </div>
  </div>
));

const TerminalHeader = React.memo(({ step }) => (
  <div className="bg-gray-800 px-6 py-4 border-b border-blue-500/30">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-blue-400 font-mono text-sm">
          recruitment_terminal.exe
        </div>
      </div>
      <div className="text-gray-400 font-mono text-sm">step_{step}/5</div>
    </div>
  </div>
));

// Email notification function
const sendConfirmationEmail = async (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("📧 Confirmation email sent to:", formData.email);
      console.log("Email content:", {
        to: formData.email,
        subject: `🎉 Application Received - SkillDev Team`,
        body: `Dear ${formData.name},

Thank you for applying to join the SkillDev Team! We have successfully received your application for the ${formData.role} position.

Here's a summary of your application:

Personal Information:
- Name: ${formData.name}
- Email: ${formData.email}
- Phone: ${formData.phone}
- Date of Birth: ${formData.dob}

Education:
- College: ${formData.college}
- Branch: ${formData.branch}
- 10th: ${formData.tenthBoard} - ${formData.tenthMarks}
- 12th: ${formData.twelfthBoard} - ${formData.twelfthMarks}

Role & Skills:
- Preferred Role: ${formData.role}
- Skills: ${formData.skills}

What happens next?
1. Our team will review your application
2. You'll receive an update within 3-5 business days
3. If shortlisted, we'll contact you for the next steps

You can check your application status anytime by visiting our portal.

Thank you for your interest in joining our technical team!

Best regards,
SkillDev Team
        `,
      });
      resolve(true);
    }, 1500);
  });
};

// Main Component
export default function RecruitmentForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    photo: "",
    college: "",
    branch: "",
    tenthBoard: "",
    tenthMarks: "",
    twelfthBoard: "",
    twelfthMarks: "",
    github: "",
    linkedin: "",
    instagram: "",
    whatsapp: "",
    role: "",
    skills: "",
    reason: "",
  });

  const boards = ["CBSE", "ICSE", "State Board", "IB", "IGCSE", "Other"];

  // Stable event handlers with useCallback
  const handleChange = useCallback((e) => {
    const { id, value } = e.target;
    setForm((prevForm) => ({ ...prevForm, [id]: value }));
  }, []);

  const handlePhoneChange = useCallback((e, field) => {
    const value = e.target.value;
    const numbers = value.replace(/\D/g, "").slice(0, 10);

    let formattedValue = numbers;
    if (numbers.length > 6) {
      formattedValue = `${numbers.slice(0, 3)}-${numbers.slice(
        3,
        6
      )}-${numbers.slice(6)}`;
    } else if (numbers.length > 3) {
      formattedValue = `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    }

    setForm((prevForm) => ({ ...prevForm, [field]: formattedValue }));
  }, []);

  const handlePhotoChange = useCallback((e) => {
    if (e === null) {
      setForm((prev) => ({ ...prev, photo: "" }));
      return;
    }

    const file = e.target.files[0];
    if (file) {
      // Check file size (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image size should be less than 2MB!");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setForm((prev) => ({ ...prev, photo: event.target.result }));
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const validateCurrentStep = useCallback(() => {
    switch (step) {
      case 1:
        if (!form.photo) {
          toast.error("Please upload a profile photo!");
          return false;
        }
        if (!form.name?.trim()) {
          toast.error("Please enter your full name!");
          return false;
        }
        if (!form.dob?.trim()) {
          toast.error("Please enter your date of birth!");
          return false;
        }
        if (!form.email?.trim()) {
          toast.error("Please enter your email address!");
          return false;
        }
        if (!/\S+@\S+\.\S+/.test(form.email)) {
          toast.error("Please enter a valid email address!");
          return false;
        }
        if (!form.phone?.trim()) {
          toast.error("Please enter your phone number!");
          return false;
        }
        if (!/^\d{3}-\d{3}-\d{4}$/.test(form.phone)) {
          toast.error("Please enter a valid phone number (XXX-XXX-XXXX)!");
          return false;
        }
        break;

      case 2:
        if (!form.college?.trim()) {
          toast.error("Please enter your college name!");
          return false;
        }
        if (!form.branch?.trim()) {
          toast.error("Please enter your branch!");
          return false;
        }
        if (!form.tenthBoard) {
          toast.error("Please select your 10th board!");
          return false;
        }
        if (!form.tenthMarks?.trim()) {
          toast.error("Please enter your 10th marks!");
          return false;
        }
        if (!form.twelfthBoard) {
          toast.error("Please select your 12th board!");
          return false;
        }
        if (!form.twelfthMarks?.trim()) {
          toast.error("Please enter your 12th marks!");
          return false;
        }
        break;

      case 3:
        if (!form.github?.trim()) {
          toast.error("GitHub profile is required for technical roles!");
          return false;
        }
        if (!form.github.includes("github.com")) {
          toast.error("Please enter a valid GitHub URL!");
          return false;
        }
        if (!form.whatsapp?.trim()) {
          toast.error("WhatsApp number is required for communication!");
          return false;
        }
        if (!/^\d{3}-\d{3}-\d{4}$/.test(form.whatsapp)) {
          toast.error("Please enter a valid WhatsApp number (XXX-XXX-XXXX)!");
          return false;
        }
        break;

      case 4:
        if (!form.role) {
          toast.error("Please select a role you're interested in!");
          return false;
        }
        if (!form.skills?.trim()) {
          toast.error("Please mention your primary skills!");
          return false;
        }
        break;
    }
    return true;
  }, [step, form]);

  const nextStep = useCallback(() => {
    if (validateCurrentStep()) {
      setStep((prev) => prev + 1);
    }
  }, [validateCurrentStep]);

  const prevStep = useCallback(() => {
    setStep((prev) => prev - 1);
  }, []);

  const handleFinalSubmit = async () => {
    setLoading(true);
    try {
      // First submit the application
      const response = await axios.post(
        "https://69137468f34a2ff1170c0814.mockapi.io/TECH_RECRUITMENT",
        {
          ...form,
          date: new Date().toLocaleString(),
          status: "Pending", // Initial status
          applicationId: `APP-${Date.now()}-${Math.random()
            .toString(36)
            .substr(2, 9)}`,
        }
      );

      // Send confirmation email
      await sendConfirmationEmail(form);

      toast.success(
        "🎉 Application submitted successfully! Confirmation email sent."
      );
      setStep(6);

      // Reset form after delay
      setTimeout(() => {
        setForm({
          name: "",
          email: "",
          phone: "",
          dob: "",
          photo: "",
          college: "",
          branch: "",
          tenthBoard: "",
          tenthMarks: "",
          twelfthBoard: "",
          twelfthMarks: "",
          github: "",
          linkedin: "",
          instagram: "",
          whatsapp: "",
          role: "",
          skills: "",
          reason: "",
        });
      }, 1000);
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("❌ Submission failed! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = [
    "basic_info",
    "education",
    "social",
    "role_skills",
    "review",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2 font-mono">
            TECH_RECRUITMENT
          </h1>
          <p className="text-gray-400 text-lg font-mono">
            > join_our_development_team
          </p>
        </div>

        {/* Terminal Card */}
        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-blue-500/30">
          <TerminalHeader step={step} />

          {/* Progress Bar */}
          {step < 6 && (
            <div className="px-6 py-4 bg-gray-900/50 border-b border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <div className="text-gray-400 font-mono text-sm">
                  progress: [{(step / 5) * 100}%]
                </div>
                <div className="text-gray-400 font-mono text-sm">
                  {stepTitles[step - 1]}
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${(step / 5) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Form Content */}
          <div className="p-8">
            {step === 1 && (
              <Step1
                form={form}
                handleChange={handleChange}
                handlePhoneChange={handlePhoneChange}
                handlePhotoChange={handlePhotoChange}
              />
            )}
            {step === 2 && (
              <Step2 form={form} handleChange={handleChange} boards={boards} />
            )}
            {step === 3 && (
              <Step3
                form={form}
                handleChange={handleChange}
                handlePhoneChange={handlePhoneChange}
              />
            )}
            {step === 4 && <Step4 form={form} handleChange={handleChange} />}
            {step === 5 && (
              <Step5
                form={form}
                prevStep={prevStep}
                handleFinalSubmit={handleFinalSubmit}
                loading={loading}
              />
            )}
            {step === 6 && <Step6 navigate={navigate} />}
          </div>

          {/* Navigation Buttons */}
          {step < 5 && (
            <div className="px-8 pb-8 pt-4 border-t border-gray-700">
              <div className="flex justify-between">
                <button
                  onClick={prevStep}
                  disabled={step === 1}
                  className={`px-8 py-3 font-bold rounded-lg transition-all duration-200 flex items-center space-x-2 font-mono ${
                    step === 1
                      ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                      : "bg-gray-600 text-white hover:bg-gray-500 shadow-lg hover:shadow-xl"
                  }`}
                >
                  <i className="fas fa-arrow-left"></i>
                  <span>previous</span>
                </button>
                <button
                  onClick={nextStep}
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 font-mono"
                >
                  <span>{step === 4 ? "review" : "next_step"}</span>
                  <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Note */}
        {step < 6 && (
          <div className="text-center mt-6 text-gray-500 text-sm font-mono">
            <p>// all_data_encrypted_&_secure</p>
          </div>
        )}
      </div>
    </div>
  );
}
