import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useCart } from '../contexts/CartContext';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          StyleHub
        </Link>
        
        <nav className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul>
            <li>
              <Link to="/" className="nav-link" onClick={closeMobileMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="nav-link" onClick={closeMobileMenu}>
                Shop
              </Link>
            </li>
            <li>
              <Link to="/products?category=men" className="nav-link" onClick={closeMobileMenu}>
                Men
              </Link>
            </li>
            <li>
              <Link to="/products?category=women" className="nav-link" onClick={closeMobileMenu}>
                Women
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <div 
            className="cart-icon" 
            onClick={() => {
              navigate('/cart');
              closeMobileMenu();
            }}
          >
            <FaShoppingCart />
            {cartItemCount > 0 && (
              <span className="cart-count">{cartItemCount}</span>
            )}
          </div>
          
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMobileMenu}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            <nav className="mobile-nav">
              <ul>
                <li>
                  <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Shop
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=men" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Men
                  </Link>
                </li>
                <li>
                  <Link to="/products?category=women" className="mobile-nav-link" onClick={closeMobileMenu}>
                    Women
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}

      <style jsx>{`
        .header-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mobile-menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }

        .mobile-menu-content {
          position: fixed;
          top: 0;
          right: 0;
          width: 300px;
          height: 100vh;
          background: white;
          padding: 2rem;
          transform: translateX(0);
          transition: transform 0.3s ease;
        }

        .mobile-nav ul {
          list-style: none;
          padding: 0;
        }

        .mobile-nav li {
          margin-bottom: 1rem;
        }

        .mobile-nav-link {
          display: block;
          padding: 1rem;
          color: #333;
          text-decoration: none;
          font-weight: 500;
          border-radius: 8px;
          transition: background-color 0.3s ease;
        }

        .mobile-nav-link:hover {
          background-color: #f8f9fa;
        }

        @media (max-width: 768px) {
          .nav-menu {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};

export default Header; 