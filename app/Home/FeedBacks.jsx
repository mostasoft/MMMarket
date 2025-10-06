"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

export default function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating > 0 && feedback.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setRating(0);
        setFeedback("");
      }, 3000);
    }
  };

  return (
    <section className="bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 py-10">
      <div className="max-w-6xl mx-auto bg-white rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center shadow-lg">
        {/* Left Image */}
        <div className="relative w-full h-80 md:h-full order-1 md:order-1">
          <Image
            src="/feedback-illustration.png" // replace with your image in /public
            alt="Customer feedback illustration"
            fill
            className="object-cover md:object-contain"
            priority
          />
        </div>

        {/* Right Feedback Form */}
        <div className="p-8 md:p-12 order-2 md:order-2">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Share Your Feedback
          </h2>
          <p className="text-gray-600 mb-6 text-sm md:text-base">
            Your opinion matters! Help us improve your experience by sharing your honest thoughts.
          </p>

          {/* Rating Stars */}
          <div className="flex mb-4 space-x-1">
            {[...Array(5)].map((_, i) => {
              const current = i + 1;
              return (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setRating(current)}
                  onMouseEnter={() => setHover(current)}
                  onMouseLeave={() => setHover(null)}
                >
                  <FaStar
                    className={`text-2xl cursor-pointer transition-colors ${
                      current <= (hover || rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Feedback Input */}
          <form onSubmit={handleSubmit}>
            <textarea
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-700 text-sm transition mb-4 resize-none"
              rows="3"
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full md:w-auto bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white font-medium px-6 py-3 rounded-full text-sm shadow-md transition"
            >
              Submit Feedback
            </motion.button>
          </form>

          {/* Success Message */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="mt-4 text-green-600 text-sm font-medium"
              >
                🎉 Thank you for your feedback!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
