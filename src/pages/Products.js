import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSearch, FaStar } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';
import axios from 'axios';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const { addToCart } = useCart();

  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        let url = '/api/products';
        const params = new URLSearchParams();
        
        if (category) params.append('category', category);
        if (subcategory) params.append('subcategory', subcategory);
        if (searchTerm) params.append('search', searchTerm);
        
        if (params.toString()) {
          url += `?${params.toString()}`;
        }
        
        const response = await axios.get(url);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, [category, subcategory, searchTerm]);

  useEffect(() => {
    if (category) {
      setSelectedCategory(category);
    }
    if (subcategory) {
      setSelectedSubcategory(subcategory);
    }
  }, [category, subcategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    // The search will trigger automatically via useEffect when searchTerm changes
  };

  const handleCategoryFilter = (cat) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('');
    setSearchParams({ category: cat });
  };

  const handleSubcategoryFilter = (subcat) => {
    setSelectedSubcategory(subcat);
    setSearchParams({ category: selectedCategory, subcategory: subcat });
  };

  const handleAddToCart = (product) => {
    // For demo purposes, we'll use default size and color
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product, defaultSize, defaultColor, 1);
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
        <div>Loading products...</div>
      </div>
    );
  }

  return (
    <div className="products">
      <div className="products-content">
        <motion.h1
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {category ? `${category.charAt(0).toUpperCase() + category.slice(1)}'s Clothing` : 'All Products'}
        </motion.h1>

        {/* Search Bar */}
        <div className="search-container">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-icon">
              <FaSearch />
            </button>
          </form>
        </div>

        {/* Category Filters */}
        <div className="filters">
          <button
            className={`filter-btn ${!selectedCategory ? 'active' : ''}`}
            onClick={() => {
              setSelectedCategory('');
              setSelectedSubcategory('');
              setSearchParams({});
            }}
          >
            All
          </button>
          <button
            className={`filter-btn ${selectedCategory === 'men' ? 'active' : ''}`}
            onClick={() => handleCategoryFilter('men')}
          >
            Men
          </button>
          <button
            className={`filter-btn ${selectedCategory === 'women' ? 'active' : ''}`}
            onClick={() => handleCategoryFilter('women')}
          >
            Women
          </button>
        </div>

        {/* Subcategory Filters */}
        {selectedCategory && (
          <div className="subcategory-filters">
            <button
              className={`filter-btn ${!selectedSubcategory ? 'active' : ''}`}
              onClick={() => {
                setSelectedSubcategory('');
                setSearchParams({ category: selectedCategory });
              }}
            >
              All {selectedCategory}
            </button>
            {selectedCategory === 'men' && (
              <>
                <button
                  className={`filter-btn ${selectedSubcategory === 't-shirts' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('t-shirts')}
                >
                  T-Shirts
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'jeans' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('jeans')}
                >
                  Jeans
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'jackets' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('jackets')}
                >
                  Jackets
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'polo-shirts' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('polo-shirts')}
                >
                  Polo Shirts
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'pants' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('pants')}
                >
                  Pants
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'hoodies' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('hoodies')}
                >
                  Hoodies
                </button>
              </>
            )}
            {selectedCategory === 'women' && (
              <>
                <button
                  className={`filter-btn ${selectedSubcategory === 'dresses' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('dresses')}
                >
                  Dresses
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'jeans' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('jeans')}
                >
                  Jeans
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'blouses' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('blouses')}
                >
                  Blouses
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'sweaters' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('sweaters')}
                >
                  Sweaters
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'pants' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('pants')}
                >
                  Pants
                </button>
                <button
                  className={`filter-btn ${selectedSubcategory === 'tank-tops' ? 'active' : ''}`}
                  onClick={() => handleSubcategoryFilter('tank-tops')}
                >
                  Tank Tops
                </button>
              </>
            )}
          </div>
        )}

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="product-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                </Link>
                <div className="product-info">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="product-name">{product.name}</h3>
                  </Link>
                                  <div className="product-price">
                  <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
                  {product.originalPrice > product.price && (
                    <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                  <div className="product-rating">
                    <div className="stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="reviews">({product.reviews})</span>
                  </div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .subcategory-filters {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .subcategory-filters .filter-btn {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }

        .star {
          color: #ddd;
          margin-right: 2px;
        }

        .star.filled {
          color: #ffd700;
        }

        .search-container form {
          position: relative;
        }

        .search-container button {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .subcategory-filters {
            justify-content: center;
          }
          
          .subcategory-filters .filter-btn {
            padding: 0.4rem 0.8rem;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Products; 