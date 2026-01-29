import React from "react";

export default function Cart() {
  const cartItems = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 129.99,
      quantity: 1,
      image: "https://via.placeholder.com/100x100?text=Headphones",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 299.99,
      quantity: 1,
      image: "https://via.placeholder.com/100x100?text=Watch",
    },
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const shipping = 10;
  const tax = (subtotal * 0.1).toFixed(2);
  const total = (subtotal + shipping + parseFloat(tax)).toFixed(2);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900">Shopping Cart</h1>
        </div>
      </section>

      {/* Cart Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl overflow-hidden">
              {cartItems.length > 0 ? (
                <div>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-6 border-b border-gray-200 hover:bg-gray-50 transition"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.name}
                        </h3>
                        <p className="text-lg font-bold text-black mt-2">
                          ${item.price}
                        </p>
                        <div className="flex items-center gap-3 mt-3">
                          <button className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100">
                            -
                          </button>
                          <span className="font-semibold">{item.quantity}</span>
                          <button className="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100">
                            +
                          </button>
                          <button className="ml-auto text-red-500 hover:text-red-700 text-sm font-medium">
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <p className="text-gray-600 text-lg mb-4">
                    Your cart is empty
                  </p>
                  <a href="/shop" className="btn-primary inline-block">
                    Continue Shopping
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24 h-fit">
              <h2 className="font-bold text-xl text-gray-900 mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">${shipping}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (10%)</span>
                  <span className="font-semibold">${tax}</span>
                </div>
              </div>

              <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
                <span>Total</span>
                <span className="text-black">${total}</span>
              </div>

              <button className="w-full btn-primary mb-3">
                Proceed to Checkout
              </button>
              <button className="w-full btn-secondary">
                Continue Shopping
              </button>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Free shipping</span> on orders
                  over $50
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
