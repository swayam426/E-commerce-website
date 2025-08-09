import React from 'react';
import { useCart } from '../contexts/CartContext';
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowLeft, FaCreditCard } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleQuantityChange = (product, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(product, product.selectedSize, product.selectedColor);
    } else {
      updateQuantity(product, product.selectedSize, product.selectedColor, newQuantity);
    }
  };

  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shopping Cart</h1>
          <div className="text-center py-16">
            <motion.div 
              className="text-gray-400 text-8xl mb-6"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              🛒
            </motion.div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 text-lg">Looks like you haven't added any items yet.</p>
            <motion.a
              href="/products"
              className="cart-empty-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaShoppingBag className="mr-2" />
              Start Shopping
            </motion.a>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <span className="text-lg text-gray-600">
            {cartItems.reduce((total, item) => total + item.quantity, 0)} items
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {cartItems.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="cart-item-card"
                >
                  <div className="cart-item-image-container">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-item-image"
                    />
                    <div className="cart-item-badge">
                      {item.selectedSize && item.selectedColor ? 
                        `${item.selectedSize} • ${item.selectedColor}` : 
                        item.selectedSize || item.selectedColor || 'One Size'
                      }
                    </div>
                  </div>
                  
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>

                  <div className="cart-quantity-controls">
                    <motion.button
                      onClick={() => handleQuantityChange(item, item.quantity - 1)}
                      className="quantity-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaMinus size={12} />
                    </motion.button>
                    <span className="quantity-display">{item.quantity}</span>
                    <motion.button
                      onClick={() => handleQuantityChange(item, item.quantity + 1)}
                      className="quantity-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaPlus size={12} />
                    </motion.button>
                  </div>

                  <div className="cart-item-total">
                    <p className="cart-item-total-price">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                    <motion.button
                      onClick={() => removeFromCart(item, item.selectedSize, item.selectedColor)}
                      className="remove-item-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Remove item"
                    >
                      <FaTrash size={14} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <motion.button
                onClick={clearCart}
                className="clear-cart-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaTrash className="mr-2" />
                Clear Cart
              </motion.button>
              
              <motion.a
                href="/products"
                className="continue-shopping-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaArrowLeft className="mr-2" />
                Continue Shopping
              </motion.a>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div 
              className="order-summary-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="order-summary-title">Order Summary</h2>

              <div className="order-summary-details">
                <div className="summary-row">
                  <span>Subtotal ({cartItems.reduce((total, item) => total + item.quantity, 0)} items)</span>
                  <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className="shipping-free">Free</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-total">
                  <span>Total</span>
                  <span>₹{calculateTotal().toLocaleString('en-IN')}</span>
                </div>
              </div>

              <motion.button 
                className="checkout-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaCreditCard className="mr-2" />
                Proceed to Checkout
              </motion.button>

              <div className="secure-checkout-note">
                <div className="security-badge">🔒</div>
                <span>Secure checkout powered by SSL encryption</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Cart;
