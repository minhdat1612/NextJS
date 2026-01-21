"use client";
import { useState } from "react";
import Link from "next/link";
const PageHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">Brand</h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link
                href="/"
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
              >
                Home
              </Link>
              <Link
                href="/facebook"
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
              >
                facebook
              </Link>
              <Link
                href="/youtube"
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
              >
                Youtube
              </Link>
              <Link
                href="/tiktok"
                className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
              >
                tiktok
              </Link>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-blue-700 inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-800 focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
            >
              Home
            </Link>
            <Link
              href="/facebook"
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
            >
              <span className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium">
                Facebook
              </span>
            </Link>
            <Link
              href="/youtube"
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
            >
              Youtube
            </Link>
            <Link
              href="/tiktok"
              className="hover:bg-blue-700 block px-3 py-2 rounded-md text-base font-medium"
            >
              Tiktok
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
export default PageHeader;
