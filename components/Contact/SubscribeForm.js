import React, { useState } from 'react';
import { UserIcon, MailIcon, GlobeAltIcon, BriefcaseIcon } from '@heroicons/react/solid';
import axios from 'axios';

function SubscribeForm() {
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    websiteUrl: '',
    companyName: ''
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/subscribe', formData, {
        headers: { 'Content-Type': 'application/json' }
      });
      setMessage(res.data.message);
      setFormData({ email: '', name: '', websiteUrl: '', companyName: '' });
    } catch (error) {
      setMessage('There was an error, please try again.');
    }
  };

  return (
    <div className="p-6 w-full md:w-auto">
      <form onSubmit={handleSubmit}>
        <div className="gap-4 grid grid-cols-1 lg:grid-cols-2 flex-wrap justify-center">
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

          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <UserIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="name"
              required
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-4 gap-4 grid grid-cols-1 md:grid-cols-2 flex-wrap justify-center">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <GlobeAltIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="websiteUrl"
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Website URL"
              value={formData.websiteUrl}
              onChange={handleChange}
            />
          </div>

          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <BriefcaseIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="companyName"
              className="form-input w-full py-2 text-sm text-black pl-10 pr-5 bg-gray-50 rounded-lg border border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] outline-none"
              placeholder="Company Name"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>
        </div>

        {message && (
          <div className="flex justify-center pt-2 font-medium">
            <p>{message}</p>
          </div>
        )}

        <div className="flex justify-center py-4">
          <button
            type="submit"
            className="transition duration-500 w-full rounded h-12 outline outline-2 text-[#8021a3] font-bold hover:bg-[#8021a3] hover:text-white text-center"
          >
            Get Free Demo/Quote
          </button>
        </div>
      </form>
    </div>
  );
}

export default SubscribeForm;
