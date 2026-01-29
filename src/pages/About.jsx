import React from "react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-gray-900">About NovaStore</h1>
          <p className="text-gray-600 mt-2">
            Redefining online shopping with quality, style, and innovation
          </p>
        </div>
      </section>

      {/* About Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="flex items-center">
            <img
              src="https://via.placeholder.com/500x400?text=About+NovaStore"
              alt="Our Story"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Founded in 2020, NovaStore was born from a simple vision: to
              create an online marketplace that combines premium quality
              products with an exceptional shopping experience. What started as
              a small startup has grown into a trusted platform serving
              customers worldwide.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              We believe that online shopping should be effortless, enjoyable,
              and rewarding. Every product in our catalog is carefully curated
              to ensure it meets our high standards for quality and value.
            </p>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Our Mission & Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">Quality</h3>
              <p className="text-gray-600">
                We only offer products that meet our rigorous quality standards.
                Your satisfaction is our priority.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">
                Sustainability
              </h3>
              <p className="text-gray-600">
                We're committed to environmental responsibility and ethical
                sourcing practices.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-lg text-gray-900 mb-3">
                Community
              </h3>
              <p className="text-gray-600">
                We believe in building strong relationships with our customers
                and supporting local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-r from-black to-gray-800 text-white rounded-2xl p-12 mb-16">
          <h2 className="text-3xl font-bold mb-12 text-center">
            By The Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500K+</div>
              <p className="text-gray-300">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <p className="text-gray-300">Products</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <p className="text-gray-300">Countries</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8★</div>
              <p className="text-gray-300">Average Rating</p>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO", icon: "👩‍💼" },
              { name: "Michael Chen", role: "CTO", icon: "👨‍💼" },
              {
                name: "Emily Rodriguez",
                role: "Head of Operations",
                icon: "👩‍💼",
              },
              { name: "David Park", role: "Customer Success Lead", icon: "👨‍💼" },
            ].map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl p-6 text-center"
              >
                <div className="text-5xl mb-4">{member.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-black text-sm font-semibold">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
