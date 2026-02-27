import React from "react";
import { FaInstagramSquare, FaFacebookSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Contact() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <div className="relative h-64 bg-[url('https://wallpaperaccess.com/full/329583.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full">
          <h1 className="text-5xl font-extrabold tracking-wide drop-shadow-lg">Contact Us</h1>
          <p className="mt-3 text-lg text-gray-300">We’d love to hear from you!</p>
        </div>
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        
        {/* Contact Form */}
        <div className="bg-gray-800 rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <form className="space-y-5">
            <div>
              <label className="block mb-2 text-sm font-medium">Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Your Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium">Your Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:ring-2 focus:ring-green-500 outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-green-600 hover:bg-green-700 transition font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-3xl font-bold">Reach Us At</h2>
          <p className="text-gray-300">
            Have questions about movies, reviews, or partnerships?  
            Get in touch with our team — we’ll get back to you soon!
          </p>
          <div>
            <p className="mb-2"><span className="font-semibold">Email:</span> support@cinesnob.com</p>
            <p className="mb-2"><span className="font-semibold">Phone:</span> +91 98765 43210</p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-6 mt-4 text-3xl">
            <FaInstagramSquare className="hover:text-pink-500 cursor-pointer transition" />
            <FaXTwitter className="hover:text-blue-400 cursor-pointer transition" />
            <FaFacebookSquare className="hover:text-blue-600 cursor-pointer transition" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
