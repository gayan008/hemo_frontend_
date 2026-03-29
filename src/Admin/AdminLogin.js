/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { login_page } from "../project_scripts/login_db";
import Dashboard from "./Dashboard";
import { Link, Route, Routes } from "react-router-dom";
import "../hemo.css";

function HemoLogoSVG({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="hg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e63946" />
          <stop offset="100%" stopColor="#9b111e" />
        </linearGradient>
      </defs>
      <path d="M20 3C20 3 7 16.5 7 25.5C7 32.9 12.9 39 20 39C27.1 39 33 32.9 33 25.5C33 16.5 20 3 20 3Z" fill="url(#hg2)" />
      <path d="M14 18.5L14 30M14 24L26 24M26 18.5L26 30" stroke="rgba(255,255,255,0.93)" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export default function AdminLogin({ loggin_info }) {
  const [loggedIn, setLoggedin] = useState(false);

  async function adminLoad() {
    var res = await login_page();
    if (res) {
      setLoggedin(true);
    }
  }

  useEffect(() => {
    const handleBackButton = (e) => {
      e.preventDefault();
    };
    window.history.pushState(null, "", window.location.href);
    window.addEventListener("popstate", handleBackButton);
    return () => {
      window.removeEventListener("popstate", handleBackButton);
    };
  }, []);

  return (
    <>
      {loggedIn ? (
        <Dashboard />
      ) : (
        <div className="hemo-form-wrap page-content">
          <div className="hemo-form-bg-orb hemo-form-bg-orb-1" />
          <div className="hemo-form-bg-orb hemo-form-bg-orb-2" />
          
          <div className="hemo-form-card" data-aos="fade-up" data-aos-duration="1000">
            <Link to="/" className="hemo-form-logo">
              <HemoLogoSVG size={32} />
              <span className="hemo-logotype">Hemo Admin</span>
            </Link>
            <div className="hemo-form-header">
              <h1 className="hemo-form-title">System Dashboard</h1>
              <p className="hemo-form-sub">Restricted access area. Authenticate to manage users and requests.</p>
            </div>
            
            <form onSubmit={(e) => { e.preventDefault(); adminLoad(); }} className="hemo-modern-form">
              <div className="hemo-field">
                <label className="hemo-label" htmlFor="username">Admin Username/Email *</label>
                <input 
                  type="text" id="login-id" className="hemo-input" 
                  placeholder="Enter admin username" required
                />
              </div>
              <div className="hemo-field" style={{ marginBottom: "2rem" }}>
                <label className="hemo-label" htmlFor="password">Administrator Password *</label>
                <input 
                  type="password" id="Login-Password" className="hemo-input" 
                  placeholder="Enter admin password" required
                />
              </div>
              
              <button 
                id="login-button" 
                type="submit" 
                className="hemo-form-submit"
              >
                🔐 Authenticate Access
              </button>
            </form>
            
            <div className="hemo-form-divider">GO BACK</div>
            <div className="hemo-form-link">
              Return to <Link to="/">Public Website</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
