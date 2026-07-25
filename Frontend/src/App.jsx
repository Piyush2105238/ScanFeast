import { Link } from "@tanstack/react-router";
import React from "react";
import {motion} from "motion/react";

const app = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gray-50 flex flex-col"
    >
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex justify-between items-center px-8 py-1 bg-white shadow"
      >
        <img className="ml-16 h-20 w-25 object-cover " src="logo.png"/>
        <div>
          <Link to="/login" className="text-blue-700 font-semibold mr-4">
            Login
          </Link>
          <Link
            to="/register"
            className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition"
          >
            Get Started
          </Link>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col md:flex-row items-center justify-center flex-1 text-center md:text-left px-4 gap-8 min-h-[75vh] md:min-h-[85vh] bg-blue-50"
      >
        {/* Left: Text */}
        <div className="flex-1 flex flex-col items-center md:items-start order-2 md:order-1 md:ml-16">
          <h1 className="text-5xl md:text-7xl font-extrabold text-blue-800 my-4">
            Revolutionize Restaurant Ordering
          </h1>
          <p className="text-lg md:text-2xl text-gray-700 mb-8">
            Seamless QR code ordering, real-time menu, secure payments, and
            powerful dashboard for restaurant owners.
          </p>
          <Link
            to="/register"
            className="bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow hover:bg-blue-800 transition"
          >
            Start Free Trial
          </Link>
        </div>
        {/* Right: Illustration */}
        <div className="flex-1 flex justify-center items-center mb-8 md:mb-0 order-1 md:order-2 relative">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 md:w-[32rem] md:h-[32rem] rounded-full bg-white/60 z-0"></div>
          <img
            src="/qr-menu-hero.png"
            alt="QR Menu Illustration"
            className="relative z-10 w-[22rem] h-[22rem] md:w-[28rem] md:h-[28rem] max-w-full object-contain rounded-full bg-transparent"
          />
        </div>
      </motion.section>

      {/* How It Works */}
      <section className="max-w-5xl mx-auto py-12 px-4">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-blue-700 mb-8 text-center"
        >
          How It Works
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-xl font-semibold mb-2">For Customers</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Scan the QR code on your table</li>
              <li>Browse menu by categories</li>
              <li>Add items to cart and place your order</li>
              <li>Pay securely via PhonePe, Paytm, and more</li>
              <li>Link expires after order for security</li>
            </ul>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <h3 className="text-xl font-semibold mb-2">
              For Restaurant Owners
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Create an account and set up your restaurant</li>
              <li>Generate QR codes for each table</li>
              <li>Manage categories and menu items</li>
              <li>View all orders and payment details in dashboard</li>
              <li>Integrate with payment gateways easily</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-blue-50 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-blue-700 mb-8 text-center"
          >
            Features
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              title="QR Code Ordering"
              desc="Unique QR for every table, secure and fast."
            />
            <FeatureCard
              title="Expiring Links"
              desc="Links expire after order for privacy and security."
            />
            <FeatureCard
              title="Menu Management"
              desc="Easy category and item management."
            />
            <FeatureCard
              title="Dashboard"
              desc="Track orders, tables, and payments in real time."
            />
            <FeatureCard
              title="Payment Integration"
              desc="Supports PhonePe, Paytm, and more."
            />
            <FeatureCard
              title="Scalable & Secure"
              desc="Built for performance, privacy, and reliability."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="bg-white py-6 text-center text-gray-500 mt-8 border-t"
      >
        &copy; {new Date().getFullYear()} ScanFeast. All rights reserved.
      </motion.footer>
    </motion.div>
  );
};

function FeatureCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-lg shadow p-6 flex flex-col items-center"
    >
      <h4 className="text-lg font-semibold text-blue-700 mb-2">{title}</h4>
      <p className="text-gray-600 text-center">{desc}</p>
    </motion.div>
  );
}

export default app;
