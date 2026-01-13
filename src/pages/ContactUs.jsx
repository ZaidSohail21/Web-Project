import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";

export default function ContactUs() {
  return (
    <>
    <Navbar />
    <section className="w-full bg-gray-50 py-24 px-4 flex flex-col items-center gap-16">

      {/* Heading */}
      <div className="max-w-3xl text-center flex flex-col gap-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900">
          Contact <span className="text-red-600">Us</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl">
          Have questions or need support? We’re here to help you with anything related to our Inventory Management System.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          <div className="flex items-start gap-4">
            <Mail className="w-6 h-6 text-red-600 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Email</h3>
              <p className="text-gray-500">support@inventorysystem.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="w-6 h-6 text-red-600 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Phone</h3>
              <p className="text-gray-500">+92 300 1234567</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="w-6 h-6 text-red-600 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900">Address</h3>
              <p className="text-gray-500">123 Business Road, Karachi, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="flex flex-col gap-6 bg-white p-8 rounded-xl shadow-lg">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-600 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-600 outline-none"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-600 outline-none resize-none h-32"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-full bg-red-600 text-white font-semibold hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </form>

      </div>
      
    </section>
    <Footer />
    </>
  );
}
