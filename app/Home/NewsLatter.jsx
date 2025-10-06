"use client";
import Image from "next/image";

export default function NewsletterSection() {
  return (
    <section className="bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto bg-white rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center">
        {/* Left Section */}
        <div className="p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
            Join our newsletter
          </h2>
          <p className="text-gray-600 mb-6">
            Get all latest information on events, sales and offers
          </p>

          {/* Email Input and Button */}
          <form className="flex flex-col sm:flex-row items-center mb-4">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full sm:w-auto flex-1 px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 mb-3 sm:mb-0 sm:mr-3"
            />
            <button
              type="submit"
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-medium transition"
            >
              Subscribe
            </button>
          </form>

          {/* Checkbox */}
          <div className="flex items-start text-sm text-gray-600">
            <input
              type="checkbox"
              id="agree"
              className="mr-2 mt-1 accent-green-600"
            />
            <label htmlFor="agree" className="leading-tight">
              I agree to the <span className="text-green-700 font-medium">terms and conditions</span> and the{" "}
              <span className="text-green-700 font-medium">privacy policy</span>
            </label>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full h-80 md:h-full">
          <Image
            src="/newsletter-lady.png" // replace with your image in /public
            alt="Newsletter illustration"
            fill
            className="object-cover md:object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
