import React, { useState } from 'react';
import { UserIcon, MailIcon, GlobeAltIcon, BriefcaseIcon } from '@heroicons/react/solid';
import axios from 'axios';

function ZohoLeadForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    website: ''
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Map form data to Zoho required fields
    const zohoData = new FormData();
    zohoData.append('xnQsjsdp', process.env.NEXT_PUBLIC_ZOHO_xnQsjsdp); // Hidden value from Zoho
    zohoData.append('xmIwtLD', process.env.NEXT_PUBLIC_ZOHO_xmIwtLD);
    zohoData.append('actionType', 'TGVhZHM=');
    zohoData.append('returnURL', 'null'); // No redirect
    zohoData.append('First Name', formData.firstName);
    zohoData.append('Last Name', formData.lastName);
    zohoData.append('Email', formData.email);
    zohoData.append('Company', formData.company);
    zohoData.append('Website', formData.website);

    try {
      const response = await axios.post('https://crm.zoho.com/crm/WebToLeadForm', zohoData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage('Your details have been submitted successfully!');
      setFormData({ firstName: '', lastName: '', email: '', company: '', website: '' });
    } catch (error) {
      setMessage('There was an error submitting the form. Please try again.');
    }
  };

  return (
    <div className="p-6 w-full md:w-auto bg-white shadow-lg rounded-md">
      <form onSubmit={handleSubmit}>
        <div className="gap-4 grid grid-cols-1 lg:grid-cols-2 flex-wrap justify-center">
          {/* First Name */}
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <UserIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="firstName"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          {/* Last Name */}
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <UserIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="lastName"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-4 gap-4 grid grid-cols-1 md:grid-cols-2 flex-wrap justify-center">
          {/* Email */}
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <MailIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="email"
              name="email"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Company */}
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <BriefcaseIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="company"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Website */}
        <div className="mt-4">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <GlobeAltIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="website"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Website URL"
              value={formData.website}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Submission Message */}
        {message && (
          <div className="flex justify-center pt-4 font-medium text-[#8021a3]">
            <p>{message}</p>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-center py-4">
          <button
            type="submit"
            className="transition duration-500 w-full md:w-1/2 rounded h-12 outline outline-2 text-[#8021a3] font-bold hover:bg-[#8021a3] hover:text-white text-center"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default ZohoLeadForm;
