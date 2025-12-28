import React, {useState} from "react";
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  ChatIcon,
  PencilAltIcon,
} from "@heroicons/react/solid";
import { useFormik } from "formik";
import axios from 'axios'
function ContactComponent() {

  const [message , setMessage] = useState(null)

  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
    onSubmit:async (values , {resetForm}) => {
      try {
        // const submit = await axios.post(`/api/contact-us`,values, {
        //   headers: {
        //     "Content-Type": "application/json",
        //     "Access-Control-Allow-Origin": "*",
        //     "Access-Control-Allow-Methods": "GET, OPTIONS, POST, PUT",
        //   },
        // });

        const formData = new FormData();
        formData.append("access_key", `${process.env.NEXT_PUBLIC_API_KEY}`);
        formData.append("first_name", `${values.first_name}`);
        formData.append("last_name", `${values.last_name}`);
        formData.append("email", `${values.email}`);
        formData.append("phone", `${values.phone}`);
        formData.append("subject", `${values.subject}`);
        formData.append("message", `${values.message}`);
        const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      resetForm();
      setMessage('The Form Has Been Submitted!')
    }
        
       
        
       
        
      } catch (error) {
        
        let errorMessage = 'Unknown Error'
        if (error.response) {
          // Request made and server responded
          
          errorMessage = error.response.data.message
        } else if (error.request) {
          // The request was made but no response was received
          
          errorMessage = 'No Response From Server'
        } else {
          // Something happened in setting up the request that triggered an Error
          
          errorMessage = error.message
        } 
       
        setMessage(errorMessage)
        console.log(error)
        
      }
    },
  });
  return (
    <div className="p-6 w-full md:w-auto">
      
      <form onSubmit={formik.handleSubmit}>
        <div className="gap-4 grid grid-cols-1 lg:grid-cols-2 flex-wrap justify-center">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2  focus:shadow-outline">
              <UserIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
           
            <input
              type="text"
              name="first_name"
              id="first_name"
              required
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] "
              placeholder="First Name"
              value={formik.values.first_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2  focus:shadow-outline">
              <UserIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="last_name"
              id="last_name"
              required
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] "
              placeholder="Last Name"
              value={formik.values.last_name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        <div className="mt-4 gap-4 grid grid-cols-1 md:grid-cols-2 flex-wrap justify-center">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2  focus:shadow-outline">
              <MailIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="email"
              name="email"
              id="email"
              required
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] "
              placeholder="Email Address"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2  focus:shadow-outline">
              <PhoneIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="tel"
              name="phone"
              id="phone"
              required
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] "
              placeholder="Phone No"
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col col-span-2">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2  focus:shadow-outline">
              <PencilAltIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <input
              type="text"
              name="subject"
              id="subject"
              required
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3] "
              placeholder="Subject"
              value={formik.values.subject}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col col-span-2">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute mt-2 left-0 flex items-center pl-2  focus:shadow-outline">
              <ChatIcon className="h-5 w-5 text-[#8021a3]" />
            </span>
            <textarea
              placeholder="Message"
              maxLength="500"
              rows="4"
              type="text"
              id="message"
              name="message"
              className="form-input w-full  py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#8021a3] focus:border-[#8021a3]  "
              required
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
        </div>
       {
        message ? (
          <div className="flex justify-center pt-2 font-medium">
            <p >{message}</p>
          </div>
        ) : (null)
       }

        <div className="flex justify-center py-4">
          <button
            type="submit"
            className="transition duration-500  w-full rounded h-12 outline  outline-2  text-[#8021a3] font-bold hover:bg-[#8021a3] hover:text-white text-center"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactComponent;
