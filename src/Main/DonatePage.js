import React, { useState } from "react";
import { Link } from "react-router-dom";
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

export default function DonateNew() {
  const [formData, setFormData] = useState({ donation_date: "", request_id: "" });

  return (
    <div className="hemo-form-wrap page-content">
      <div className="hemo-form-bg-orb hemo-form-bg-orb-1" />
      <div className="hemo-form-bg-orb hemo-form-bg-orb-2" />
      
      <div className="hemo-form-card" data-aos="zoom-in" data-aos-duration="800">
        <Link to="/" className="hemo-form-logo">
          <HemoLogoSVG size={32} />
          <span className="hemo-logotype">Hemo</span>
        </Link>
        
        <div className="hemo-form-header">
          <h1 className="hemo-form-title">Pledge a Donation</h1>
          <p className="hemo-form-sub">
            Schedule a date to donate blood, or fulfill a specific emergency request near you.
          </p>
        </div>
        
        <form onSubmit={(e) => e.preventDefault()} className="hemo-modern-form">
          <div className="hemo-field">
            <label className="hemo-label" htmlFor="donation_date">Planned Donation Date *</label>
            <input type="date" id="donation_date" className="hemo-input" required 
              value={formData.donation_date} onChange={e=>setFormData({...formData, donation_date: e.target.value})} />
          </div>

          <div className="hemo-field" style={{ marginTop: "1.5rem" }}>
            <label className="hemo-label" htmlFor="request_id">Fulfill Specific Request</label>
            <p style={{ fontSize:"0.75rem", color:"var(--text-600)", marginBottom:"0.5rem" }}>
              Are you answering an SOS call? Select the patient request you wish to match (Optional).
            </p>
            <div className="hemo-select-wrapper">
              <select id="request_id" className="hemo-input hemo-select" 
                value={formData.request_id} onChange={e=>setFormData({...formData, request_id: e.target.value})}>
                <option value="">-- General Donation (No target) --</option>
                <option value="req_123">John Doe (A+) - Jaffna Teaching Hospital</option>
                <option value="req_456">Urgent Alert (O-) - Colombo General</option>
                <option value="req_789">Anonymous (B+) - Kandy National</option>
              </select>
            </div>
          </div>

          <div className="hemo-info-box" data-aos="fade-up" data-aos-delay="200" style={{ marginTop: "2rem" }}>
            ❤️ <strong>Thank you.</strong> Your identity as the donor is securely logged from your active session.
          </div>

          <button type="submit" className="hemo-form-submit" data-aos="fade-up" data-aos-delay="300">
            <span style={{ marginRight: '8px' }}>🩸</span> Confirm Pledge
          </button>
        </form>
      </div>
    </div>
  );
}
