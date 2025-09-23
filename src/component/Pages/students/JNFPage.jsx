import React, { useState } from "react";
export default function JNFPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    jobTitle: "",
    jobType: "",
    stipend: "",
    ctc: "",
    location: "",
    eligibility: "",
    selectionProcess: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    // TODO: integrate with Django backend using fetch/axios
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md border">
        <h1 className="text-2xl font-bold text-slate-800 mb-6 text-center">
          Job Notification Form (JNF)
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Company Details */}
          <div>
            <label className="block text-sm font-medium mb-1">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3 text-sm"
            />
          </div>

          {/* Job Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Job Title</label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3 text-sm"
            />
          </div>

          {/* Job Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Job Type</label>
            <select
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
              required
              className="w-full rounded-lg border p-3 text-sm"
            >
              <option value="">Select</option>
              <option value="Internship">Internship</option>
              <option value="Full-time">Full-time</option>
              <option value="PPO">Pre-Placement Offer</option>
            </select>
          </div>

          {/* Stipend / CTC */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Stipend</label>
              <input
                type="text"
                name="stipend"
                value={formData.stipend}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">CTC (if full-time)</label>
              <input
                type="text"
                name="ctc"
                value={formData.ctc}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium mb-1">Job Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-lg border p-3 text-sm"
            />
          </div>

          {/* Eligibility */}
          <div>
            <label className="block text-sm font-medium mb-1">Eligibility Criteria</label>
            <textarea
              name="eligibility"
              value={formData.eligibility}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border p-3 text-sm"
            />
          </div>

          {/* Selection Process */}
          <div>
            <label className="block text-sm font-medium mb-1">Selection Process</label>
            <textarea
              name="selectionProcess"
              value={formData.selectionProcess}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border p-3 text-sm"
            />
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Contact Person</label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className="w-full rounded-lg border p-3 text-sm"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
            >
              Submit JNF
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
