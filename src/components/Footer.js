import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>StyleHub</h3>
          <p>Your premier destination for trendy and affordable fashion. Discover the latest styles in men's and women's clothing.</p>
          <div className="social-links">
            <button type="button" aria-label="Facebook"><FaFacebook /></button>
            <button type="button" aria-label="Twitter"><FaTwitter /></button>
            <button type="button" aria-label="Instagram"><FaInstagram /></button>
            <button type="button" aria-label="LinkedIn"><FaLinkedin /></button>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Shop All</Link></li>
            <li><Link to="/products?category=men">Men's Clothing</Link></li>
            <li><Link to="/products?category=women">Women's Clothing</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li><button type="button">Contact Us</button></li>
            <li><button type="button">Shipping Info</button></li>
            <li><button type="button">Returns & Exchanges</button></li>
            <li><button type="button">Size Guide</button></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Company</h3>
          <ul>
            <li><button type="button">About Us</button></li>
            <li><button type="button">Careers</button></li>
            <li><button type="button">Privacy Policy</button></li>
            <li><button type="button">Terms of Service</button></li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 StyleHub. All rights reserved. Made with ❤️ for fashion lovers.</p>
      </div>

      <style jsx>{`
        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section li {
          margin-bottom: 0.5rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: #34495e;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .social-links a:hover {
          background: #667eea;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
};

export default Footer; 