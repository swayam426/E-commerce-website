import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
        // Set default selections
        if (response.data.sizes.length > 0) {
          setSelectedSize(response.data.sizes[0]);
        }
        if (response.data.colors.length > 0) {
          setSelectedColor(response.data.colors[0]);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProduct();
  }, [id]);

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      setError('Please select both size and color');
      return;
    }
    
    addToCart(product, selectedSize, selectedColor, quantity);
    setError('');
    // Show success message or redirect to cart
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FaStar
          key={i}
          className={i <= rating ? 'star filled' : 'star'}
        />
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="loading">
        <div>Loading product...</div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-state">
        <h3>Product not found</h3>
        <p>{error || 'The product you are looking for does not exist.'}</p>
        <button onClick={() => navigate('/products')} className="back-btn">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        {/* Product Image */}
        <motion.div
          className="product-detail-image-container"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-detail-image"
          />
        </motion.div>

        {/* Product Information */}
        <motion.div
          className="product-detail-info"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <button onClick={() => navigate(-1)} className="back-button">
            <FaArrowLeft /> Back
          </button>

          <h1>{product.name}</h1>
          
                        <div className="product-detail-price">
                <span className="product-detail-current-price">₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice > product.price && (
                  <span className="product-detail-original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>

          <div className="product-detail-rating">
            <div className="stars">
              {renderStars(product.rating)}
            </div>
            <span className="reviews">({product.reviews} reviews)</span>
          </div>

          <p className="product-detail-description">{product.description}</p>

          {/* Size Selection */}
          <div className="product-options">
            <div className="option-group">
              <label className="option-label">Size</label>
              <div className="option-buttons">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`option-btn ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="option-group">
              <label className="option-label">Color</label>
              <div className="option-buttons">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    className={`option-btn ${selectedColor === color ? 'selected' : ''}`}
                    onClick={() => setSelectedColor(color)}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="option-group">
              <label className="option-label">Quantity</label>
              <div className="quantity-selector">
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="quantity-display">{quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            className="add-to-cart-detail-btn"
            onClick={handleAddToCart}
            disabled={!selectedSize || !selectedColor}
          >
                            Add to Cart - ₹{(product.price * quantity).toLocaleString('en-IN')}
          </button>

          <div className="product-detail-features">
            <div className="feature">
              <span className="feature-icon">🚚</span>
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🔄</span>
              <span>30-day return policy</span>
            </div>
            <div className="feature">
              <span className="feature-icon">🛡️</span>
              <span>Quality guarantee</span>
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .product-detail-image-container {
          position: relative;
        }

        .back-button {
          background: none;
          border: none;
          color: #667eea;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          padding: 0.5rem;
          border-radius: 8px;
          transition: background-color 0.3s ease;
        }

        .back-button:hover {
          background-color: #f8f9fa;
        }

        .product-detail-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .star {
          color: #ddd;
          margin-right: 2px;
        }

        .star.filled {
          color: #ffd700;
        }

        .reviews {
          color: #666;
          font-size: 0.9rem;
        }

        .error-message {
          background: #ffe6e6;
          color: #d63031;
          padding: 0.75rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border: 1px solid #fab1a0;
        }

        .product-detail-features {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e9ecef;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          color: #666;
        }

        .feature-icon {
          font-size: 1.2rem;
        }

        .error-state {
          text-align: center;
          padding: 3rem;
          color: #666;
        }

        .error-state h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: #333;
        }

        .back-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          margin-top: 1rem;
          transition: background-color 0.3s ease;
        }

        .back-btn:hover {
          background: #5a6fd8;
        }

        @media (max-width: 768px) {
          .product-detail-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetail; 