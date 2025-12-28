import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowSmDownIcon, ArrowSmRightIcon } from "@heroicons/react/solid";

function Navbar() {
  const [navbar, setNavbar] = useState(false);
  const [serviceButton, setServiceButton] = useState(false);

  return (
    <nav className="w-full h-auto bg-white shadow text-black sticky top-0 z-50">
      <div className="justify-between px-4 mx-auto lg:max-w-7xl md:items-center md:flex md:px-8">
        <div>
          <div className="flex items-center justify-between py-3 md:py-1 md:block">
            <Link href="/">
              <div className="cursor-pointer">
                <Image
                  className="object-contain"
                  src="/virtual-try/logo.png"
                  width={100}
                  height={50}
                  alt=""
                />
              </div>
            </Link>

            <div className="md:hidden">
              <button
                className="p-2 text-gray-700 rounded-md outline-none focus:border-gray-400 focus:border"
                onClick={() => setNavbar(!navbar)}
              >
                {navbar ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 "
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 "
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        <div>
          <div
            className={`flex-1 justify-self-center md:whitespace-nowrap pb-3 mt-8 md:block md:pb-0 md:mt-0 md:text-mdsm:text-sm font-medium  ${
              navbar ? "block" : "hidden"
            }`}
          >
            <ul className="items-center justify-center space-y-8 md:flex md:space-x-6 md:space-y-0">
              {/* <li className="md:hidden  hover:text-[#F36B22]">
                <div className="relative text-gray-600 focus-within:text-gray-400">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                    <button type="submit" className="p-1  focus:shadow-outline">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        className="w-6 h-6"
                      >
                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                      </svg>
                    </button>
                  </span>
                  <input
                    type="search"
                    name="q"
                    className=" w-full py-2 text-sm text-white  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#F36B22] focus:border-[#F36B22]  dark:placeholder-gray-400 dark: dark:focus:ring-[#F36B22] dark:focus:border-[#F36B22]"
                    placeholder="Search..."
                  />
                </div>
              </li> */}
              <li className="  hover:text-[#8021a3]">
                <Link href="/">HOME</Link>
              </li>
              {/* <li className=" hover:text-[#8021a3]">
                <Link href="/About">ABOUT US</Link>
              </li> */}

              <li className=" hover:text-[#8021a3]">
                <Link href="/Services">SERVICES</Link>
              </li>

              <li className="relative group hover:text-[#8021a3]">
                <div className="hidden md:flex">
                  <Link href="/products">PRODUCTS</Link>
                  <ArrowSmDownIcon width={20} />
                </div>

                <div
                  className="absolute hidden md:w-auto group-hover:flex transform transition-all  hover:translate-y-3
         flex-col bg-white drop-shadow-lg text-sm tracking-widest"
                >
                  <Link href="/products/tryon-glasses">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#8021a3]">
                      TryOn Glasses
                    </div>
                  </Link>
                  {/* <Link href="/Services/content-management-system">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      CONTENT MANAGEMENT SYSTEM
                    </div>
                  </Link>
                  <Link href="/Services/custom-software-development">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      CUSTOM SOFTWARE DEVELOPMENT
                    </div>
                  </Link>
                  <Link href="/Services/data-science">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      DATA SCIENCE
                    </div>
                  </Link>
                  <Link href="/Services/devops-tools-integration">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      DEVOPS TOOLS INTEGRATION
                    </div>
                  </Link>
                  <Link href="/Services/machine-learning-and-ai">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      MACHINE LEARNING AND AI
                    </div>
                  </Link>
                  <Link href="/Services/mobile-app-development">
                    <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                      MOBILE APP DEVELOPMENT
                    </div>
                  </Link> */}
                </div>
              </li>

              <li className="flex justify-between items-center md:hidden">
                <button>
                  <Link href="/products">PRODUCTS</Link>
                </button>
                <button>
                  {serviceButton ? (
                    <ArrowSmDownIcon
                      onClick={() => setServiceButton(!serviceButton)}
                      width={30}
                    />
                  ) : (
                    <ArrowSmRightIcon
                      onClick={() => setServiceButton(!serviceButton)}
                      width={30}
                    />
                  )}
                </button>
              </li>
              <div
                className={` ${serviceButton ? "flex flex-col " : "hidden"}`}
              >
                <Link href="/products/tryon-glasses">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#8021a3]">
                    TryOn Glasses
                  </div>
                </Link>
                {/* <Link href="/Services/content-management-system">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    CONTENT MANAGEMENT SYSTEM
                  </div>
                </Link>
                <Link href="/Services/custom-software-development">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    CUSTOM SOFTWARE DEVELOPMENT
                  </div>
                </Link>
                <Link href="/Services/data-science">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    DATA SCIENCE
                  </div>
                </Link>
                <Link href="/Services/devops-tools-integration">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    DEVOPS TOOLS INTEGRATION
                  </div>
                </Link>
                <Link href="/Services/machine-learning-and-ai">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    MACHINE LEARNING AND AI
                  </div>
                </Link>
                <Link href="/Services/mobile-app-development">
                  <div className="px-5 py-3 hover:bg-gray-200 cursor-pointer text-[#032E42] hover:text-[#F36B22]">
                    MOBILE APP DEVELOPMENT
                  </div>
                </Link> */}
              </div>

              {/* <li className=" hover:text-[#F36B22]">
                <Link href="/Blogs/">BLOG</Link>
              </li> */}
              <li className=" hover:text-[#8021a3]">
                <Link href="/Blog">BLOG</Link>
              </li>
              <li className=" hover:text-[#8021a3]">
                <Link href="/Contact">CONTACT US</Link>
              </li>
            </ul>
          </div>
        </div>
        {/* <div className="hidden space-x-2 md:inline-block ml-5">
          <div className="relative text-gray-600 focus-within:text-gray-400">
            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
              <button type="submit" className="p-1  focus:shadow-outline">
                <svg
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  className="w-6 h-6"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
            </span>
            <input
              type="search"
              name="q"
              className="w-full py-2 text-sm text-black  pl-10 pr-5   focus:text-gray-900 bg-gray-50 rounded-lg border outline-none border-gray-300 sm:text-sm focus:ring-[#F36B22] focus:border-[#F36B22]   "
              placeholder="Search..."
            />
          </div>
        </div> */}
      </div>
    </nav>
  );
}

export default Navbar;
