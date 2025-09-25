import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-secondary-Bg text-black pt-20 pb-5 ">
      <div className="section-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-8">
        {/* logo & details */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4">
            <Link to="/">Panto</Link>
          </h2>
          <p className="md:mr-22">
            The advantage of hiring a workspace with us is that givees you
            comfortable service and all-around facilities.
          </p>
        </div>
        {/* services div */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary">Services</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                Campaigns
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                Branding
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                Email Marketing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary">Furniture</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                Beds
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                Chair
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700 hover:text-primary">
                All
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4 text-primary">Follow Us</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-700  flex items-center gap-2">
                <FaFacebookF />{" "}
                <span className="hover:text-primary">Facebook</span>
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700  flex items-center gap-2">
                <FaTwitter />{" "}
                <span className="hover:text-primary">Twitter</span>
              </Link>
            </li>
            <li>
              <Link to="/" className="text-gray-700  flex items-center gap-2">
                <FaInstagram />{" "}
                <span className="hover:text-primary">Instagram</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* copyright section */}
      <div className="mt-12 section-container flex flex-col sm:flex-row sm:justify-between sm:items-center sm:text-center gap-4 text-left text-black border-t border-gray-300 pt-4">
        <p className="text-gray-400">Copyright &copy; {new Date().getFullYear()}</p>
        <div className="text-gray-400 space-x-8">
          <Link to='/'>Terms & Contidions</Link>
          <Link to='/'>Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
