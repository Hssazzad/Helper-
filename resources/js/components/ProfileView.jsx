import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { AuthProvider } from '../contexts/AuthContext';
import { Camera } from 'lucide-react';

// ═══════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════
const styles = `
  * { box-sizing: border-box; margin: 0; padding: 0; }

  .pw { max-width: 780px; padding: 1.5rem 1rem; font-family: sans-serif; margin: 0 auto; }

  .hero {
    background: #fff;
    border: 0.5px solid #e5e5e5;
    border-radius: 12px;
    padding: 1.5rem;
    display: flex;
    gap: 1.25rem;
    align-items: flex-start;
    margin-bottom: 1rem;
  }

  .av-wrap { position: relative; flex-shrink: 0; }
  .av {
    width: 88px; height: 88px;
    border-radius: 50%;
    background: #B5D4F4;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; font-weight: 500; color: #0C447C;
    overflow: hidden;
  }
  .av img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }

  .dot {
    position: absolute; bottom: 4px; right: 4px;
    width: 14px; height: 14px; border-radius: 50%;
    background: #639922; border: 2px solid #fff;
  }

  .hi { flex: 1; }
  .hname { font-size: 20px; font-weight: 500; color: #111; margin-bottom: 4px; }
  .htitle { font-size: 13px; color: #666; margin-bottom: 8px; }

  .badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .badge { font-size: 11px; padding: 3px 10px; border-radius: 20px; font-weight: 500; }
  .bg  { background: #EAF3DE; color: #3B6D11; }
  .bb  { background: #E6F1FB; color: #185FA5; }
  .ba  { background: #FAEEDA; color: #854F0B; }
  .bgr { background: #F1EFE8; color: #5F5E5A; }
  .br  { background: #FCEBEB; color: #A32D2D; }

  .stats { display: flex; gap: 1rem; flex-wrap: wrap; }
  .si {
    display: flex; flex-direction: column; align-items: center;
    background: #f5f5f2; border-radius: 8px;
    padding: 8px 14px; min-width: 64px;
  }
  .sn { font-size: 18px; font-weight: 500; color: #111; }
  .sl { font-size: 11px; color: #666; margin-top: 2px; }

  .row-actions { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap; }

  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
  .card { background: #fff; border: 0.5px solid #e5e5e5; border-radius: 12px; padding: 1.25rem; }
  .full { grid-column: 1 / -1; }

  .slabel {
    font-size: 11px; font-weight: 500; color: #888;
    text-transform: uppercase; letter-spacing: .06em; margin-bottom: 10px;
  }

  .irow {
    display: flex; justify-content: space-between; align-items: center;
    padding: 6px 0; border-bottom: 0.5px solid #e5e5e5; font-size: 13px;
  }
  .irow:last-child { border-bottom: none; }
  .ik { color: #666; }
  .iv { color: #111; font-weight: 500; }

  .btn {
    background: #f5f5f2; border: 0.5px solid #ccc; border-radius: 8px;
    padding: 6px 14px; font-size: 12px; color: #111;
    cursor: pointer; font-family: sans-serif; text-decoration: none; display: inline-block;
  }
  .btn:hover { background: #fff; }
  .btn:disabled { opacity: 0.6; cursor: not-allowed; }
  .btn-green  { background: #EAF3DE !important; border-color: #C0DD97 !important; color: #3B6D11 !important; }
  .btn-red    { background: #FCEBEB !important; border-color: #F7C1C1 !important; color: #A32D2D !important; }
  .btn-blue   { background: #E6F1FB !important; border-color: #b5d4f4 !important; color: #185FA5 !important; }
  .btn-logout { background: #FCEBEB !important; border-color: #F7C1C1 !important; color: #A32D2D !important; }

  .avail-row { display: flex; gap: 8px; margin-bottom: 12px; }
  .avail-row .btn { flex: 1; text-align: center; }

  .daygrid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
  .day { border-radius: 8px; padding: 6px 4px; text-align: center; font-size: 11px; border: 0.5px solid #e5e5e5; }
  .day.on  { background: #EAF3DE; border-color: #C0DD97; color: #3B6D11; }
  .day.off { background: #f5f5f2; color: #aaa; }
  .dn { font-weight: 500; display: block; }
  .dt { font-size: 10px; margin-top: 2px; display: block; }

  .stags { display: flex; flex-wrap: wrap; gap: 6px; }
  .stag { background: #f5f5f2; border: 0.5px solid #e5e5e5; border-radius: 20px; padding: 4px 12px; font-size: 12px; color: #111; }

  .stars { display: flex; gap: 2px; align-items: center; margin-bottom: 6px; }
  .star { width: 12px; height: 12px; fill: #EF9F27; }
  .rbig { font-size: 28px; font-weight: 500; color: #111; }
  .rsub { font-size: 12px; color: #666; margin-top: 2px; }

  .rev { padding: 10px 0; border-bottom: 0.5px solid #e5e5e5; }
  .rev:last-child { border-bottom: none; }
  .ra { font-size: 13px; font-weight: 500; color: #111; }
  .rt { font-size: 12px; color: #666; margin-top: 3px; line-height: 1.5; }
  .rd { font-size: 11px; color: #aaa; margin-top: 2px; }

  .loading-screen { display: flex; align-items: center; justify-content: center; min-height: 300px; font-size: 14px; color: #666; }
  .no-data        { display: flex; align-items: center; justify-content: center; min-height: 300px; font-size: 14px; color: #999; }

  /* ── Edit form ── */
  .input-field {
    width: 100%; padding: 8px 12px;
    border: 0.5px solid #e5e5e5; border-radius: 6px;
    font-size: 14px; font-family: sans-serif; outline: none;
    transition: border-color 0.15s;
  }
  .input-field:focus   { border-color: #B5D4F4; }
  .input-field:disabled { background: #f5f5f5; color: #999; cursor: not-allowed; }

  .flabel { display: block; font-size: 12px; color: #666; margin-bottom: 5px; }
  .form-section { margin-bottom: 24px; }
  .form-grid    { display: grid; gap: 15px; }
  .col2         { grid-template-columns: 1fr 1fr; }

  /* ── Toast ── */
  .toast {
    position: fixed; top: 24px; right: 24px;
    padding: 12px 18px; border-radius: 8px;
    font-size: 13px; font-weight: 500;
    z-index: 9999; max-width: 320px;
    animation: toastIn 0.25s ease;
  }
  .toast-success { background: #EAF3DE; border: 0.5px solid #C0DD97; color: #3B6D11; }
  .toast-error   { background: #FCEBEB; border: 0.5px solid #F7C1C1; color: #A32D2D; }
  @keyframes toastIn {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;

// ═══════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════

const StarRow = ({ count = 5, dimLast = false }) => (
  <div className="stars" style={{ margin: '3px 0' }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} className="star" viewBox="0 0 12 12"
        style={dimLast && i === count - 1 ? { opacity: 0.35 } : {}}>
        <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9.2,11 6,9.5 2.8,11 3.5,7.5 1,5 4.5,4.5" />
      </svg>
    ))}
  </div>
);

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);
  return <div className={`toast toast-${type}`}>{message}</div>;
};

// CSRF helper for Sanctum cookie/session
const getCsrf = () =>
  decodeURIComponent(document.cookie.match(/XSRF-TOKEN=([^;]+)/)?.[1] || '');

// ═══════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════

const ProfileView = ({ isHelper = false, isEdit = false }) => {
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [avail,   setAvail]   = useState(true);
  const [photo,   setPhoto]   = useState(null);
  const [toast,   setToast]   = useState(null);

  const profileUrl = isHelper ? '/helper/profile' : '/user/profile';

  // ── Fetch logged-in user from Laravel ──
  useEffect(() => {
    fetch('/api/user', {
      headers:     { 'Accept': 'application/json' },
      credentials: 'include',
    })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // ── Photo preview ──
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  // ── Save to Laravel API ──
  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch('/sanctum/csrf-cookie', { credentials: 'include' });

      const res = await fetch(isHelper ? '/api/helper/profile' : '/api/user/profile', {
        method:      'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Accept':        'application/json',
          'X-XSRF-TOKEN':  getCsrf(),
        },
        body: JSON.stringify({
          name:     data.name     || '',
          phone:    data.phone    || '',
          address:  data.address  || '',
          city:     data.city     || '',
          division: data.division || '',
          country:  data.country  || '',
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        const msg = result.errors
          ? Object.values(result.errors)[0][0]
          : result.message || 'Update failed';
        setToast({ message: msg, type: 'error' });
        return;
      }

      setData(result.user);
      setToast({ message: 'Profile updated successfully!', type: 'success' });
      setTimeout(() => { window.location.href = profileUrl; }, 1500);

    } catch {
      setToast({ message: 'Something went wrong. Please try again.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const initials = data?.name
    ? data.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  // ── Loading / error screens ──
  if (loading) return (
    <AuthProvider><Navbar />
      <style>{styles}</style>
      <div className="loading-screen" style={{ paddingTop: 80 }}>Loading...</div>
    <Footer /></AuthProvider>
  );

  if (!data) return (
    <AuthProvider><Navbar />
      <style>{styles}</style>
      <div className="no-data" style={{ paddingTop: 80 }}>No data found</div>
    <Footer /></AuthProvider>
  );

  // ════════════════════════════════════════
  // EDIT VIEW
  // ════════════════════════════════════════
  if (isEdit) {
    return (
      <AuthProvider>
        <Navbar />
        <style>{styles}</style>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

        <div style={{ minHeight: 'calc(100vh - 140px)', paddingTop: 80 }}>
          <div className="pw">
            <div className="card">

              {/* Header */}
              <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 20, fontWeight: 500, color: '#111' }}>
                  Edit {isHelper ? 'Helper' : 'User'} Profile
                </h2>
                <p style={{ fontSize: 12, color: '#999', marginTop: 4 }}>
                  Changes will be saved to your account
                </p>
              </div>

              {/* Photo */}
              <div className="form-section">
                <div className="slabel">Profile Photo</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div className="av-wrap">
                    <div className="av" style={{ width: 80, height: 80, fontSize: 22 }}>
                      {photo ? <img src={photo} alt="avatar" /> : initials}
                    </div>
                    <label className="btn btn-blue" style={{
                      position: 'absolute', bottom: -6, right: -6,
                      cursor: 'pointer', padding: '4px 8px', fontSize: 10,
                      display: 'flex', alignItems: 'center', gap: 3,
                    }}>
                      <Camera size={12} /> Change
                      <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
                    </label>
                  </div>
                  <p style={{ fontSize: 12, color: '#888' }}>JPG, PNG supported. Max 2MB.</p>
                </div>
              </div>

              {/* Personal info */}
              <div className="form-section">
                <div className="slabel">Personal Information</div>
                <div className="form-grid">
                  <div>
                    <label className="flabel">Full Name</label>
                    <input className="input-field" type="text"
                      value={data.name || ''}
                      onChange={e => setData({ ...data, name: e.target.value })}
                      placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label className="flabel">Email (cannot be changed)</label>
                    <input className="input-field" type="email" value={data.email || ''} disabled />
                  </div>
                  <div>
                    <label className="flabel">Phone</label>
                    <input className="input-field" type="tel"
                      value={data.phone || ''}
                      onChange={e => setData({ ...data, phone: e.target.value })}
                      placeholder="e.g. 01XXXXXXXXX" />
                  </div>
                  <div>
                    <label className="flabel">Address</label>
                    <input className="input-field" type="text"
                      value={data.address || ''}
                      onChange={e => setData({ ...data, address: e.target.value })}
                      placeholder="Street address" />
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="form-section">
                <div className="slabel">Location</div>
                <div className="form-grid col2">
                  <div>
                    <label className="flabel">City</label>
                    <input className="input-field" type="text"
                      value={data.city || ''}
                      onChange={e => setData({ ...data, city: e.target.value })}
                      placeholder="e.g. Khulna" />
                  </div>
                  <div>
                    <label className="flabel">Division</label>
                    <input className="input-field" type="text"
                      value={data.division || ''}
                      onChange={e => setData({ ...data, division: e.target.value })}
                      placeholder="e.g. Khulna" />
                  </div>
                  <div>
                    <label className="flabel">Country</label>
                    <input className="input-field" type="text"
                      value={data.country || ''}
                      onChange={e => setData({ ...data, country: e.target.value })}
                      placeholder="e.g. Bangladesh" />
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 10, paddingTop: 16, borderTop: '0.5px solid #e5e5e5' }}>
                <a href={profileUrl} className="btn">Cancel</a>
                <button className="btn btn-green" onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>

            </div>
          </div>
        </div>
        <Footer />
      </AuthProvider>
    );
  }

  // ════════════════════════════════════════
  // PROFILE VIEW
  // ════════════════════════════════════════
  return (
    <AuthProvider>
      <Navbar />
      <style>{styles}</style>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ minHeight: 'calc(100vh - 140px)', paddingTop: 80 }}>
        <div className="pw">

          {/* Hero */}
          <div className="hero">
            <div className="av-wrap">
              <div className="av">{photo ? <img src={photo} alt="avatar" /> : initials}</div>
              <div className="dot" style={{ background: avail ? '#639922' : '#E24B4A' }} />
            </div>
            <div className="hi">
              <div className="row-actions">
                <div className="hname">{data.name}</div>
                <a href={`${profileUrl}/edit`} className="btn">Edit profile</a>
                <label className="btn btn-blue" style={{ cursor: 'pointer' }}>
                  Photo upload
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handlePhoto} />
                </label>
                <a href="/logout" className="btn btn-logout">Logout</a>
              </div>
              <div className="htitle">
                {data.role || 'Helper'}&nbsp;&bull;&nbsp;
                {[data.city, data.division].filter(Boolean).join(', ') || 'Location not set'}
              </div>
              <div className="badges">
                <span className={`badge ${avail ? 'bg' : 'ba'}`}>{avail ? 'Available now' : 'Busy'}</span>
                <span className="badge bb">Verified</span>
                <span className="badge ba">Top Rated</span>
                {data.phone && <span className="badge bgr">{data.phone}</span>}
              </div>
              <div className="stats">
                <div className="si"><span className="sn">148</span><span className="sl">Jobs done</span></div>
                <div className="si"><span className="sn">4.8</span><span className="sl">Rating</span></div>
                <div className="si"><span className="sn">97%</span><span className="sl">Success</span></div>
                <div className="si"><span className="sn">12 min</span><span className="sl">Avg response</span></div>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid2">

            {/* Personal info */}
            <div className="card">
              <div className="slabel">Personal info</div>
              <div className="irow"><span className="ik">Full name</span> <span className="iv">{data.name}</span></div>
              <div className="irow"><span className="ik">Email</span>     <span className="iv">{data.email}</span></div>
              <div className="irow"><span className="ik">Role</span>      <span className="iv">{data.role}</span></div>
              {data.phone    && <div className="irow"><span className="ik">Phone</span>    <span className="iv">{data.phone}</span></div>}
              {data.address  && <div className="irow"><span className="ik">Address</span>  <span className="iv">{data.address}</span></div>}
              {data.city     && <div className="irow"><span className="ik">City</span>     <span className="iv">{data.city}</span></div>}
              {data.division && <div className="irow"><span className="ik">Division</span> <span className="iv">{data.division}</span></div>}
              {data.country  && <div className="irow"><span className="ik">Country</span>  <span className="iv">{data.country}</span></div>}
            </div>

            {/* Availability */}
            <div className="card">
              <div className="slabel">Availability status</div>
              <div className="avail-row">
                <button className="btn btn-green" onClick={() => setAvail(true)}>Set available</button>
                <button className="btn btn-red"   onClick={() => setAvail(false)}>Set busy</button>
              </div>
              <div className="slabel">Weekly schedule</div>
              <div className="daygrid">
                {[
                  { d: 'Sat', t: '8am–8pm', on: true  },
                  { d: 'Sun', t: '8am–8pm', on: true  },
                  { d: 'Mon', t: '9am–6pm', on: true  },
                  { d: 'Tue', t: '9am–6pm', on: true  },
                  { d: 'Wed', t: '9am–6pm', on: true  },
                  { d: 'Thu', t: 'Off',     on: false },
                  { d: 'Fri', t: 'Off',     on: false },
                ].map(({ d, t, on }) => (
                  <div key={d} className={`day ${on ? 'on' : 'off'}`}>
                    <span className="dn">{d}</span>
                    <span className="dt">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="card full">
              <div className="slabel">Skills &amp; services</div>
              <div className="stags">
                {['Electrical Work','Plumbing','Carpentry','Painting','Home Repair',
                  'Installation','Maintenance','Emergency Services','Construction']
                  .map(s => <span key={s} className="stag">{s}</span>)}
              </div>
            </div>

            {/* Bio */}
            <div className="card full">
              <div className="slabel">Bio</div>
              <p style={{ fontSize: 13, color: '#666', lineHeight: 1.7 }}>
                Professional helper with expertise in electrical work, plumbing, and home repair services.
                Available for both emergency and scheduled maintenance work. Committed to providing
                quality service with quick response times. Experienced in residential and commercial projects.
              </p>
            </div>

            {/* Reviews */}
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
                <span className="rbig">4.8</span>
                <div>
                  <StarRow count={5} />
                  <div className="rsub">32 reviews</div>
                </div>
              </div>
              <div className="slabel">Recent reviews</div>
              <div className="rev">
                <div className="ra">Rahim Khan</div>
                <StarRow count={5} />
                <div className="rt">Excellent electrical work! Fixed our wiring issue quickly and professionally.</div>
                <div className="rd">March 2025</div>
              </div>
              <div className="rev">
                <div className="ra">Fatema Begum</div>
                <StarRow count={5} dimLast />
                <div className="rt">Great plumbing service. Arrived on time and solved the problem efficiently.</div>
                <div className="rd">Feb 2025</div>
              </div>
            </div>

            {/* Documents */}
            <div className="card">
              <div className="slabel">Documents</div>
              <div className="irow"><span className="ik">NID Card</span>         <span className="badge bg">Verified</span></div>
              <div className="irow"><span className="ik">Training cert.</span>   <span className="badge bg">Verified</span></div>
              <div className="irow"><span className="ik">Driving license</span>  <span className="badge ba">Pending</span></div>
              <div className="irow"><span className="ik">Background check</span> <span className="badge bg">Cleared</span></div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </AuthProvider>
  );
};

export default ProfileView;