import React, { useState, useEffect } from 'react';
import { Search, MapPin, Clock, Star, Phone, MessageCircle, ChevronDown, Filter, Users, Zap, Shield, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthProvider } from '../contexts/AuthContext';

const WORKERS = [
  { id: 1, name: 'John Doe', service: 'Medical Helper', category: 'medical', rating: 4.5, reviews: 23, location: 'Dhaka, Bangladesh', available: true, responseTime: '5 min', avatar: 'JD', color: '#3b82f6', jobs: 142 },
  { id: 2, name: 'Alice Smith', service: 'Home Services', category: 'home', rating: 5.0, reviews: 45, location: 'Dhaka, Bangladesh', available: true, responseTime: '3 min', avatar: 'AS', color: '#10b981', jobs: 238 },
  { id: 3, name: 'Robert Johnson', service: 'Technical Support', category: 'technical', rating: 4.0, reviews: 18, location: 'Dhaka, Bangladesh', available: false, responseTime: '10 min', avatar: 'RJ', color: '#f59e0b', jobs: 89 },
  { id: 4, name: 'Fatima Rahman', service: 'Cleaning Services', category: 'home', rating: 4.8, reviews: 32, location: 'Chittagong, Bangladesh', available: true, responseTime: '7 min', avatar: 'FR', color: '#ec4899', jobs: 175 },
  { id: 5, name: 'Karim Ahmed', service: 'Electrical Repair', category: 'mechanical', rating: 4.6, reviews: 28, location: 'Dhaka, Bangladesh', available: true, responseTime: '4 min', avatar: 'KA', color: '#8b5cf6', jobs: 203 },
  { id: 6, name: 'Sara Khan', service: 'Plumbing', category: 'mechanical', rating: 4.7, reviews: 36, location: 'Sylhet, Bangladesh', available: false, responseTime: '12 min', avatar: 'SK', color: '#06b6d4', jobs: 119 },
  { id: 7, name: 'David Lee', service: 'Transportation', category: 'transport', rating: 4.3, reviews: 61, location: 'Dhaka, Bangladesh', available: true, responseTime: '6 min', avatar: 'DL', color: '#f97316', jobs: 311 },
  { id: 8, name: 'Nadia Islam', service: 'Medical Helper', category: 'medical', rating: 4.9, reviews: 54, location: 'Dhaka, Bangladesh', available: true, responseTime: '2 min', avatar: 'NI', color: '#14b8a6', jobs: 267 },
  { id: 9, name: 'Arif Hossain', service: 'AC Repair', category: 'technical', rating: 4.4, reviews: 41, location: 'Rajshahi, Bangladesh', available: false, responseTime: '15 min', avatar: 'AH', color: '#e11d48', jobs: 98 },
];

const SERVICE_TYPES = [
  { value: '', label: 'All Services', icon: '🌐' },
  { value: 'medical', label: 'Medical', icon: '🏥' },
  { value: 'mechanical', label: 'Mechanical', icon: '🔧' },
  { value: 'home', label: 'Home Services', icon: '🏠' },
  { value: 'technical', label: 'Technical Support', icon: '💻' },
  { value: 'transport', label: 'Transportation', icon: '🚗' },
  { value: 'other', label: 'Other', icon: '📦' },
];

const URGENCY_LEVELS = [
  { value: '', label: 'Any Urgency', icon: '⚡', color: '#6b7280' },
  { value: 'low', label: 'Low Priority', icon: '🟢', color: '#10b981' },
  { value: 'medium', label: 'Medium', icon: '🟡', color: '#f59e0b' },
  { value: 'urgent', label: 'Urgent', icon: '🔴', color: '#ef4444' },
];

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= Math.round(rating) ? '#fbbf24' : 'none'} stroke={i <= Math.round(rating) ? '#fbbf24' : '#d1d5db'} strokeWidth="2">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function CustomSelect({ options, value, onChange, placeholder }) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.value === value) || options[0];

  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '11px 16px', borderRadius: 10, cursor: 'pointer',
          background: 'rgba(255,255,255,0.07)',
          border: open ? '1.5px solid rgba(99,179,237,0.7)' : '1.5px solid rgba(255,255,255,0.13)',
          boxShadow: open ? '0 0 0 3px rgba(99,179,237,0.13), 0 4px 24px rgba(0,0,0,0.18)' : '0 2px 8px rgba(0,0,0,0.13)',
          color: '#e2e8f0', transition: 'all 0.2s', backdropFilter: 'blur(8px)',
          gap: 10,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: "'DM Sans', sans-serif", fontSize: 14.5, fontWeight: 500 }}>
          <span style={{ fontSize: 16 }}>{selected.icon}</span>
          {selected.label}
        </span>
        <ChevronDown size={16} style={{ opacity: 0.6, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </div>
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0, zIndex: 100,
          background: 'linear-gradient(135deg, #1e293b 80%, #0f172a)',
          border: '1.5px solid rgba(255,255,255,0.13)', borderRadius: 12,
          boxShadow: '0 20px 60px rgba(0,0,0,0.45), 0 2px 12px rgba(0,0,0,0.3)',
          overflow: 'hidden', backdropFilter: 'blur(20px)',
          animation: 'dropIn 0.18s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
          {options.map((opt, i) => (
            <div
              key={opt.value}
              onClick={() => { onChange(opt.value); setOpen(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '11px 16px',
                cursor: 'pointer', fontSize: 14,
                background: opt.value === value ? 'rgba(99,179,237,0.15)' : 'transparent',
                color: opt.value === value ? '#93c5fd' : '#cbd5e1',
                borderLeft: opt.value === value ? '3px solid #3b82f6' : '3px solid transparent',
                fontFamily: "'DM Sans', sans-serif", fontWeight: opt.value === value ? 600 : 400,
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (opt.value !== value) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={e => { if (opt.value !== value) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 16 }}>{opt.icon}</span>
              {opt.label}
              {opt.color && <span style={{ marginLeft: 'auto', width: 8, height: 8, borderRadius: '50%', background: opt.color, boxShadow: `0 0 6px ${opt.color}` }} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WorkerCard({ worker, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? 'linear-gradient(135deg, rgba(30,41,59,0.98) 0%, rgba(15,23,42,0.98) 100%)'
          : 'linear-gradient(135deg, rgba(30,41,59,0.92) 0%, rgba(15,23,42,0.9) 100%)',
        border: hovered ? `1.5px solid ${worker.color}55` : '1.5px solid rgba(255,255,255,0.08)',
        borderRadius: 18, overflow: 'hidden', cursor: 'pointer',
        transform: hovered ? 'translateY(-6px) scale(1.015)' : 'translateY(0) scale(1)',
        transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.45), 0 0 0 1px ${worker.color}33, 0 8px 32px ${worker.color}22`
          : '0 4px 20px rgba(0,0,0,0.25)',
        backdropFilter: 'blur(20px)',
        animation: `fadeSlideUp 0.5s ease ${index * 0.07}s both`,
        position: 'relative',
      }}
    >
      {/* Top accent bar */}
      <div style={{
        height: 3, width: '100%',
        background: `linear-gradient(90deg, ${worker.color}, ${worker.color}88, transparent)`,
        opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s',
      }} />

      {/* Glow orb */}
      <div style={{
        position: 'absolute', top: -30, right: -30, width: 100, height: 100,
        borderRadius: '50%', background: worker.color,
        opacity: hovered ? 0.08 : 0.04, filter: 'blur(30px)',
        transition: 'opacity 0.3s', pointerEvents: 'none',
      }} />

      <div style={{ padding: '20px 22px 22px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 16, gap: 14 }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: `linear-gradient(135deg, ${worker.color}, ${worker.color}bb)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontWeight: 700, fontSize: 17,
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: `0 6px 20px ${worker.color}55`,
            }}>{worker.avatar}</div>
            <div style={{
              position: 'absolute', bottom: -3, right: -3, width: 14, height: 14,
              borderRadius: '50%', border: '2.5px solid #0f172a',
              background: worker.available ? '#10b981' : '#f59e0b',
              boxShadow: worker.available ? '0 0 8px #10b981' : '0 0 8px #f59e0b',
            }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 15.5, color: '#f1f5f9', marginBottom: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{worker.name}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12.5, color: worker.color, fontWeight: 600, letterSpacing: 0.3 }}>{worker.service}</div>
          </div>
          <div style={{
            padding: '4px 10px', borderRadius: 20, fontSize: 11.5, fontWeight: 700,
            background: worker.available ? 'rgba(16,185,129,0.15)' : 'rgba(245,158,11,0.15)',
            color: worker.available ? '#34d399' : '#fbbf24',
            border: `1px solid ${worker.available ? 'rgba(52,211,153,0.3)' : 'rgba(251,191,36,0.3)'}`,
            fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap',
          }}>
            {worker.available ? '● Online' : '● Busy'}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '9px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10.5, color: '#94a3b8', marginBottom: 4, letterSpacing: 0.5, textTransform: 'uppercase' }}>Rating</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <StarRating rating={worker.rating} />
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#fbbf24', fontFamily: "'DM Sans', sans-serif" }}>{worker.rating}</span>
            </div>
          </div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '9px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10.5, color: '#94a3b8', marginBottom: 4, letterSpacing: 0.5, textTransform: 'uppercase' }}>Jobs Done</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: '#e2e8f0' }}>{worker.jobs}</div>
          </div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: '9px 12px', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10.5, color: '#94a3b8', marginBottom: 4, letterSpacing: 0.5, textTransform: 'uppercase' }}>Response</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 700, color: '#e2e8f0' }}>{worker.responseTime}</div>
          </div>
        </div>

        {/* Location */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16, color: '#94a3b8', fontSize: 13 }}>
          <MapPin size={13} style={{ color: '#64748b' }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif" }}>{worker.location}</span>
          <span style={{ marginLeft: 'auto', fontSize: 11.5, color: '#475569' }}>{worker.reviews} reviews</span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '10px 0', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: `linear-gradient(135deg, ${worker.color}, ${worker.color}cc)`,
            color: '#fff', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13.5,
            boxShadow: `0 4px 14px ${worker.color}44`,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = `0 6px 20px ${worker.color}66`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = `0 4px 14px ${worker.color}44`; }}
          >
            <Phone size={14} />
            Contact
          </button>
          <button style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '10px 0', borderRadius: 10, cursor: 'pointer',
            background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)',
            color: '#94a3b8', fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13.5,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#e2e8f0'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#94a3b8'; }}
          >
            <MessageCircle size={14} />
            Message
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FindWorkers() {
  const [filters, setFilters] = useState({ serviceType: '', location: '', urgency: '' });
  const [loading, setLoading] = useState(false);
  const [workers, setWorkers] = useState(WORKERS);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    setLoading(true);
    setTimeout(() => {
      const filtered = WORKERS.filter(w => {
        const matchService = !filters.serviceType || w.category === filters.serviceType;
        const matchLocation = !filters.location || w.location.toLowerCase().includes(filters.location.toLowerCase());
        return matchService && matchLocation;
      });
      setWorkers(filtered);
      setLoading(false);
      setSearched(true);
    }, 700);
  };

  const statsData = [
    { icon: <Users size={20} />, label: 'Active Workers', value: '1,240+', color: '#3b82f6' },
    { icon: <Shield size={20} />, label: 'Verified Pros', value: '860+', color: '#10b981' },
    { icon: <Zap size={20} />, label: 'Avg Response', value: '< 5 min', color: '#f59e0b' },
    { icon: <TrendingUp size={20} />, label: 'Jobs Completed', value: '28K+', color: '#8b5cf6' },
  ];

  return (
    <AuthProvider>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #07102a 0%, #0a0f1e 40%, #070d1a 100%)',
        fontFamily: "'DM Sans', sans-serif",
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Background orbs */}
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)', animation: 'pulse-slow 8s ease-in-out infinite' }} />
          <div style={{ position: 'absolute', top: '30%', right: '-8%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 70%)', animation: 'pulse-slow 10s ease-in-out infinite 2s' }} />
          <div style={{ position: 'absolute', bottom: '5%', left: '20%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.07) 0%, transparent 70%)', animation: 'pulse-slow 12s ease-in-out infinite 4s' }} />
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `linear-gradient(rgba(148,163,184,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.03) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
        </div>

        <Navbar />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 1260, margin: '0 auto', padding: '48px 24px 80px' }}>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 48, animation: 'fadeSlideUp 0.6s ease both' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px',
              borderRadius: 40, background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.25)',
              marginBottom: 18,
            }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#3b82f6', boxShadow: '0 0 8px #3b82f6' }} />
              <span style={{ fontSize: 12.5, color: '#93c5fd', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>Professional Network</span>
            </div>
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 800,
              background: 'linear-gradient(135deg, #f1f5f9 30%, #93c5fd 70%, #c4b5fd)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              lineHeight: 1.1, marginBottom: 16,
            }}>
              Find Professional Workers
            </h1>
            <p style={{ fontSize: 17, color: '#64748b', maxWidth: 480, margin: '0 auto', lineHeight: 1.6 }}>
              Connect with verified, top-rated specialists in your area — fast.
            </p>
          </div>

          {/* Stats bar */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 36,
            animation: 'fadeSlideUp 0.6s ease 0.1s both',
          }}>
            {statsData.map((s, i) => (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14,
                backdropFilter: 'blur(12px)',
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>
                  {s.icon}
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#e2e8f0', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: '#475569', marginTop: 4 }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Filter Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(15,23,42,0.95) 0%, rgba(7,13,26,0.98) 100%)',
            border: '1.5px solid rgba(255,255,255,0.09)', borderRadius: 20,
            padding: '28px 32px', marginBottom: 40,
            boxShadow: '0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)',
            backdropFilter: 'blur(24px)',
            animation: 'fadeSlideUp 0.6s ease 0.15s both',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <Filter size={16} style={{ color: '#3b82f6' }} />
              <span style={{ fontSize: 13.5, fontWeight: 700, color: '#94a3b8', letterSpacing: 0.5, textTransform: 'uppercase' }}>Filter Workers</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 16, alignItems: 'end' }}>
              {/* Service Type */}
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: '#64748b', marginBottom: 8, letterSpacing: 0.4, textTransform: 'uppercase' }}>
                  Service Type
                </label>
                <CustomSelect options={SERVICE_TYPES} value={filters.serviceType} onChange={v => setFilters(f => ({ ...f, serviceType: v }))} />
              </div>

              {/* Location */}
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: '#64748b', marginBottom: 8, letterSpacing: 0.4, textTransform: 'uppercase' }}>
                  Location
                </label>
                <div style={{ position: 'relative' }}>
                  <MapPin size={15} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#475569', pointerEvents: 'none' }} />
                  <input
                    type="text"
                    value={filters.location}
                    onChange={e => setFilters(f => ({ ...f, location: e.target.value }))}
                    placeholder="Enter city or area..."
                    style={{
                      width: '100%', padding: '11px 16px 11px 38px',
                      background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.13)',
                      borderRadius: 10, color: '#e2e8f0', fontSize: 14.5,
                      fontFamily: "'DM Sans', sans-serif", outline: 'none',
                      transition: 'all 0.2s', backdropFilter: 'blur(8px)',
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(99,179,237,0.7)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,179,237,0.13)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.13)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
              </div>

              {/* Urgency */}
              <div>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: '#64748b', marginBottom: 8, letterSpacing: 0.4, textTransform: 'uppercase' }}>
                  Urgency Level
                </label>
                <CustomSelect options={URGENCY_LEVELS} value={filters.urgency} onChange={v => setFilters(f => ({ ...f, urgency: v }))} />
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                  padding: '11px 28px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  color: '#fff', fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 14.5,
                  boxShadow: '0 6px 20px rgba(59,130,246,0.4)',
                  transition: 'all 0.22s', whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 28px rgba(59,130,246,0.5)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(59,130,246,0.4)'; }}
              >
                <Search size={16} />
                Search
              </button>
            </div>
          </div>

          {/* Results Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div style={{ fontSize: 14.5, color: '#64748b', fontWeight: 500 }}>
              Showing <span style={{ color: '#93c5fd', fontWeight: 700 }}>{workers.length}</span> workers
              {filters.serviceType && <span> · <span style={{ color: '#c4b5fd' }}>{SERVICE_TYPES.find(s => s.value === filters.serviceType)?.label}</span></span>}
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['All', 'Available', 'Top Rated'].map((t, i) => (
                <button key={t} style={{
                  padding: '6px 14px', borderRadius: 8, border: i === 0 ? '1px solid rgba(59,130,246,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  background: i === 0 ? 'rgba(59,130,246,0.15)' : 'rgba(255,255,255,0.04)',
                  color: i === 0 ? '#93c5fd' : '#475569', fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                }}>{t}</button>
              ))}
            </div>
          </div>

          {/* Workers Grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{
                  height: 280, borderRadius: 18, background: 'linear-gradient(90deg, rgba(30,41,59,0.4) 25%, rgba(51,65,85,0.5) 50%, rgba(30,41,59,0.4) 75%)',
                  backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite',
                  border: '1.5px solid rgba(255,255,255,0.06)',
                }} />
              ))}
            </div>
          ) : workers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#475569' }}>
              <Users size={48} style={{ marginBottom: 16, opacity: 0.3 }} />
              <div style={{ fontSize: 18, fontWeight: 600, color: '#64748b', marginBottom: 8 }}>No workers found</div>
              <div style={{ fontSize: 14 }}>Try adjusting your filters</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 22 }}>
              {workers.map((worker, i) => (
                <WorkerCard key={worker.id} worker={worker} index={i} />
              ))}
            </div>
          )}
        </div>

        <Footer />
      </div>
    </AuthProvider>
  );
}
