import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
          <p className="text-gray-600 mt-2">
            We'd love to hear from you. Get in touch with us today.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="bg-white rounded-xl p-8 text-center">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="font-bold text-lg mb-2">Phone</h3>
            <p className="text-gray-600">+1 (555) 123-4567</p>
            <p className="text-gray-600 text-sm">Mon-Fri, 9am-6pm EST</p>
          </div>

          <div className="bg-white rounded-xl p-8 text-center">
            <div className="text-5xl mb-4">📧</div>
            <h3 className="font-bold text-lg mb-2">Email</h3>
            <p className="text-gray-600">support@novastore.com</p>
            <p className="text-gray-600 text-sm">
              We'll respond within 24 hours
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 text-center">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="font-bold text-lg mb-2">Address</h3>
            <p className="text-gray-600">123 Commerce Street</p>
            <p className="text-gray-600 text-sm">Digital City, DC 10001</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell us more..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-black focus:outline-none resize-none"
                ></textarea>
              </div>

              <button type="submit" className="w-full btn-primary">
                Send Message
              </button>
            </form>
          </div>

          {/* FAQ or Additional Info */}
          <div className="bg-white rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  What are your business hours?
                </h4>
                <p className="text-gray-600 text-sm">
                  We're available Monday to Friday, 9am to 6pm EST. Weekend
                  support available for urgent matters.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  How long do refunds take?
                </h4>
                <p className="text-gray-600 text-sm">
                  Refunds are processed within 5-7 business days after we
                  receive your return.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Do you ship internationally?
                </h4>
                <p className="text-gray-600 text-sm">
                  Yes, we ship to over 100 countries. Shipping costs and times
                  vary by location.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  Is my information secure?
                </h4>
                <p className="text-gray-600 text-sm">
                  Absolutely. We use industry-leading encryption to protect your
                  personal and payment information.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
