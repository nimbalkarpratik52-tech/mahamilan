import { useState, useRef } from "react";
import "./App.css";

const TRIBES = ["Bhil", "Gond", "Warli", "Mahadev Koli", "Kokna", "Thakur", "Pardhi", "Katkari", "Kolam", "Andh", "Halba", "Madia", "Oraon", "Korku", "Thakar", "Other"];
const DISTRICTS = ["All", "Pune", "Nashik", "Thane", "Palghar", "Nandurbar", "Dhule", "Jalgaon", "Gadchiroli", "Chandrapur", "Nagpur", "Amravati", "Yavatmal", "Raigad", "Sindhudurg"];
const GENDERS = ["All", "Male", "Female"];
const NAV_LINKS = ["Home", "Browse", "Create Profile", "Contact"];

const PROFILES = [
  { id: 1, name: "Anita Bhil", age: 24, gender: "Female", religion: "Hindu", tribe: "Bhil", subTribe: "Bhilala", gotra: "Vasava", city: "Nandurbar", district: "Nandurbar", education: "B.Ed", occupation: "Teacher", height: "5'3\"", maritalStatus: "Never Married", father: "Ramsingh Bhil (Farmer)", mother: "Kamla Bhil (Homemaker)", siblings: "2 Brothers", contact: "9876543210", about: "I am a school teacher from Nandurbar. I love working with children and believe in the power of education. Looking for a kind, educated life partner who respects tribal values.", photo: "https://randomuser.me/api/portraits/women/44.jpg", verified: true, certNumber: "ST/MH/2022/001234" },
  { id: 2, name: "Suresh Gond", age: 29, gender: "Male", religion: "Hindu", tribe: "Gond", subTribe: "Raj Gond", gotra: "Markam", city: "Gadchiroli", district: "Gadchiroli", education: "B.E. Civil", occupation: "Civil Engineer", height: "5'10\"", maritalStatus: "Never Married", father: "Tulsiram Gond (Govt. Employee)", mother: "Mandabai Gond (Homemaker)", siblings: "1 Sister", contact: "9823456789", about: "Working as a civil engineer in Gadchiroli. Proud of my Gond heritage. I enjoy nature, trekking, and community service. Seeking a partner who values traditions.", photo: "https://randomuser.me/api/portraits/men/32.jpg", verified: true, certNumber: "ST/MH/2021/005678" },
  { id: 3, name: "Reshma Warli", age: 26, gender: "Female", religion: "Hindu", tribe: "Warli", subTribe: "Warli", gotra: "Gavit", city: "Palghar", district: "Palghar", education: "M.A. Sociology", occupation: "Social Worker", height: "5'2\"", maritalStatus: "Never Married", father: "Damu Warli (Artisan)", mother: "Savitri Warli (Homemaker)", siblings: "1 Brother, 1 Sister", contact: "9765432100", about: "I am a social worker passionate about tribal welfare. My father is a renowned Warli artist. I value our cultural heritage deeply. Looking for a supportive, cultured partner.", photo: "https://randomuser.me/api/portraits/women/68.jpg", verified: true, certNumber: "ST/MH/2023/002345" },
  { id: 4, name: "Vikram Koli", age: 31, gender: "Male", religion: "Hindu", tribe: "Mahadev Koli", subTribe: "Mahadev Koli", gotra: "Jadhav", city: "Raigad", district: "Raigad", education: "MBA Finance", occupation: "Bank Manager", height: "5'8\"", maritalStatus: "Never Married", father: "Pandurang Koli (Fisherman)", mother: "Laxmi Koli (Homemaker)", siblings: "2 Brothers", contact: "9812345678", about: "Bank manager settled in Raigad. My family has deep roots in Mahadev Koli traditions. I enjoy sports, cooking, and spending time with family. Looking for a caring life partner.", photo: "https://randomuser.me/api/portraits/men/54.jpg", verified: true, certNumber: "ST/MH/2020/008765" },
  { id: 5, name: "Sunita Kokna", age: 25, gender: "Female", religion: "Hindu", tribe: "Kokna", subTribe: "Kokni", gotra: "Gavit", city: "Nashik", district: "Nashik", education: "B.Sc Nursing", occupation: "Nurse", height: "5'4\"", maritalStatus: "Never Married", father: "Bhimrao Kokna (Farmer)", mother: "Janabai Kokna (Homemaker)", siblings: "1 Sister", contact: "9834567890", about: "Working as a nurse in a government hospital. I come from a farming family and value hard work and simplicity. Seeking a well-settled, understanding partner.", photo: "https://randomuser.me/api/portraits/women/22.jpg", verified: false, certNumber: "" },
  { id: 6, name: "Ashok Thakur", age: 28, gender: "Male", religion: "Hindu", tribe: "Thakur", subTribe: "Thakar", gotra: "Bhoya", city: "Thane", district: "Thane", education: "B.Tech IT", occupation: "Software Developer", height: "5'9\"", maritalStatus: "Never Married", father: "Ganpat Thakur (Govt. Employee)", mother: "Suman Thakur (Teacher)", siblings: "1 Sister", contact: "9867890123", about: "IT professional working in Thane. I am proud of my tribal heritage and actively participate in community events. Hobbies include coding, music, and tribal dance.", photo: "https://randomuser.me/api/portraits/men/76.jpg", verified: true, certNumber: "ST/MH/2022/003456" },
  { id: 7, name: "Kavita Pardhi", age: 27, gender: "Female", religion: "Hindu", tribe: "Pardhi", subTribe: "Raj Pardhi", gotra: "Rathod", city: "Amravati", district: "Amravati", education: "B.Com", occupation: "Accountant", height: "5'5\"", maritalStatus: "Never Married", father: "Ramdas Pardhi (Business)", mother: "Shanta Pardhi (Homemaker)", siblings: "2 Brothers", contact: "9845671230", about: "Working as an accountant in a private firm. I love cultural events and traditional festivals. Seeking an educated, kind-hearted partner from the ST community.", photo: "https://randomuser.me/api/portraits/women/55.jpg", verified: true, certNumber: "ST/MH/2023/004567" },
  { id: 8, name: "Rajesh Katkari", age: 30, gender: "Male", religion: "Hindu", tribe: "Katkari", subTribe: "Katkari", gotra: "More", city: "Raigad", district: "Raigad", education: "M.Com", occupation: "Business Owner", height: "5'11\"", maritalStatus: "Never Married", father: "Namdev Katkari (Retired)", mother: "Parvati Katkari (Homemaker)", siblings: "1 Brother", contact: "9811234567", about: "I run a small business in Raigad. Committed to the upliftment of our Katkari community. Family values are my priority. Looking for a supportive life partner.", photo: "https://randomuser.me/api/portraits/men/41.jpg", verified: false, certNumber: "" },
  { id: 9, name: "Satish Shende", age: 30, gender: "Male", religion: "Hindu", tribe: "Gond", subTribe: "Raj Gond", gotra: "Shende", city: "Pune", district: "Pune", education: "B.E. Petrochemical", occupation: "Petrochemical Engineer", height: "5'9\"", maritalStatus: "Never Married", father: "Dilip Shende (Depot Controller)", mother: "Sangita Shende (Homemaker)", siblings: "Chetan Shende", contact: "0000000100", about: "Very very intelligent.", photo: "./photos/satish-shende.jpg", verified: false, certNumber: "" },
];

function Navbar({ page, setPage }) {
  const [menu, setMenu] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => setPage("Home")}>
          <span className="logo-icon">🏔️</span>
          <div>
            <p className="brand-name">MahaMilan</p>
            <p className="brand-tagline">ST Matrimony Maharashtra</p>
          </div>
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l}>
              <button onClick={() => setPage(l)} className={`nav-btn${page === l ? " active" : ""}`}>{l}</button>
            </li>
          ))}
        </ul>
        <button className="hamburger-btn" onClick={() => setMenu(!menu)}>☰</button>
      </div>
      {menu && (
        <div className="mobile-menu">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => { setPage(l); setMenu(false); }} className={`mobile-nav-btn${page === l ? " active" : ""}`}>{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">
            <span className="logo-icon">🏔️</span>
            <p className="footer-brand-name">MahaMilan</p>
          </div>
          <p className="footer-desc">A trusted and verified matrimony platform exclusively for Scheduled Tribe (ST) communities in Maharashtra. Preserving heritage, connecting families.</p>
        </div>
        <div>
          <p className="footer-section-title">Quick Links</p>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => setPage(l)} className="footer-link">{l}</button>
          ))}
        </div>
        <div>
          <p className="footer-section-title">Contact Us</p>
          <p className="footer-info">📧 nimbalkarpv@gmail.com</p>
          <p className="footer-info">📞 +91 83903 34950</p>
          <p className="footer-info">📍 Market Yard, Bibvewadi, Near Swargate ST Stand, Pune</p>
          <p className="footer-info">🕐 Mon-Sat: 10am - 6pm</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 MahaMilan ST Matrimony. All rights reserved. | Made with ❤️ for Maharashtra's Tribal Communities
      </div>
    </footer>
  );
}

function VerifiedBadge({ verified }) {
  if (!verified) return <span className="badge-unverified" title="Pending Verification">⏳ Pending</span>;
  return <span className="badge-verified" title="ST Certificate Verified">✅ Verified ST</span>;
}

function ProfileCard({ profile, onClick }) {
  return (
    <div onClick={() => onClick(profile)} className="profile-card">
      <div className="profile-card-img-wrap">
        <img src={profile.photo} alt={profile.name} className="profile-card-img" />
        <span className={`badge ${profile.gender === "Female" ? "badge-female" : "badge-male"}`}>{profile.gender}</span>
        {profile.verified && <span className="badge badge-verified-corner">✅ Verified</span>}
      </div>
      <div className="profile-card-body">
        <h3 className="profile-card-name">{profile.name}</h3>
        <p className="profile-card-meta">{profile.age} yrs • {profile.height} • {profile.maritalStatus}</p>
        <div>
          <p className="profile-card-detail">🏔️ {profile.tribe}{profile.subTribe ? ` (${profile.subTribe})` : ""}</p>
          <p className="profile-card-detail">🎓 {profile.education}</p>
          <p className="profile-card-detail">💼 {profile.occupation}</p>
          <p className="profile-card-detail">📍 {profile.city}, {profile.district}</p>
        </div>
        <button className="btn-view-profile">View Profile</button>
      </div>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      <div className="hero">
        <p className="hero-label">🏔️ Welcome to MahaMilan</p>
        <h1 className="hero-title">Find Your <span>Life Partner</span><br />Within Your Tribal Community</h1>
        <p className="hero-subtitle">A culturally respectful matrimony platform exclusively for Scheduled Tribe (ST) communities in Maharashtra. 100% verified profiles with caste certificate validation.</p>
        <div className="hero-actions">
          <button onClick={() => setPage("Create Profile")} className="btn-primary">+ Create Verified Profile</button>
          <button onClick={() => setPage("Browse")} className="btn-secondary">Browse Profiles →</button>
        </div>
        <div className="hero-stats">
          {[["500+", "ST Profiles"], ["15+", "Districts"], ["200+", "Matches"], ["✅", "Verified"]].map(([n, l]) => (
            <div key={l} className="stat-item">
              <p className="stat-number">{n}</p>
              <p className="stat-label">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Verification Trust Section */}
      <div className="section verification-section">
        <div className="section-inner">
          <h2 className="section-title">100% Verified ST Profiles</h2>
          <p className="section-subtitle">Every profile is verified through government-issued ST caste certificates</p>
          <div className="how-grid">
            {[
              ["📄", "Upload ST Certificate", "Submit your valid Scheduled Tribe caste certificate issued by the government authority."],
              ["🔍", "Admin Verification", "Our team verifies the certificate number and issuing authority against government records."],
              ["✅", "Get Verified Badge", "Once approved, your profile gets a verified badge ensuring trust and authenticity."]
            ].map(([icon, title, desc]) => (
              <div key={title} className="how-card">
                <span className="how-card-icon">{icon}</span>
                <h3 className="how-card-title">{title}</h3>
                <p className="how-card-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="section">
        <div className="section-inner">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Simple steps to find your partner</p>
          <div className="how-grid">
            {[
              ["📝", "Create Profile", "Register with your tribe, sub-tribe, gotra details and upload your ST caste certificate."],
              ["🔍", "Browse & Filter", "Search profiles by tribe, district, age, and more. Only verified ST profiles."],
              ["💬", "Show Interest", "Connect with matching profiles and take the next step together."]
            ].map(([icon, title, desc]) => (
              <div key={title} className="how-card">
                <span className="how-card-icon">{icon}</span>
                <h3 className="how-card-title">{title}</h3>
                <p className="how-card-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="featured-section">
        <div className="featured-inner">
          <h2 className="section-title">Featured Profiles</h2>
          <p className="section-subtitle">Recently verified members</p>
          <div className="profiles-grid">
            {PROFILES.filter(p => p.verified).slice(0, 4).map(p => (
              <ProfileCard key={p.id} profile={p} onClick={() => {}} />
            ))}
          </div>
          <div className="see-all-wrap">
            <button onClick={() => setPage("Browse")} className="btn-primary">See All Profiles →</button>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="section-inner">
          <h2 className="section-title">Why Choose MahaMilan?</h2>
          <p className="section-subtitle">Built exclusively for Maharashtra's tribal communities</p>
          <div className="why-grid">
            {[
              ["✅", "Verified Profiles", "Every profile verified with government ST caste certificate"],
              ["🏔️", "Tribal Focus", "Exclusively for Scheduled Tribe communities of Maharashtra"],
              ["🛡️", "Safe & Trusted", "Certificate number and issuing authority validated"],
              ["📱", "Mobile Friendly", "Works perfectly on any device"],
              ["🪶", "Cultural Respect", "Preserving tribal traditions, gotra & clan systems"],
              ["💯", "100% Free", "No hidden charges ever"]
            ].map(([icon, title, desc]) => (
              <div key={title} className="why-card">
                <span className="why-card-icon">{icon}</span>
                <h3 className="why-card-title">{title}</h3>
                <p className="why-card-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowsePage({ setDetailProfile, setPage }) {
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [district, setDistrict] = useState("All");
  const [tribe, setTribe] = useState("All");
  const [ageMin, setAgeMin] = useState("");
  const [ageMax, setAgeMax] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const filtered = PROFILES.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.occupation.toLowerCase().includes(search.toLowerCase()) || p.tribe.toLowerCase().includes(search.toLowerCase());
    const matchGender = gender === "All" || p.gender === gender;
    const matchDistrict = district === "All" || p.district === district;
    const matchTribe = tribe === "All" || p.tribe === tribe;
    const matchAge = (!ageMin || p.age >= Number(ageMin)) && (!ageMax || p.age <= Number(ageMax));
    const matchVerified = !verifiedOnly || p.verified;
    return matchSearch && matchGender && matchDistrict && matchTribe && matchAge && matchVerified;
  });

  return (
    <div className="browse-page">
      <h2 className="browse-title">Browse ST Profiles</h2>
      <p className="browse-count">{filtered.length} profiles found</p>

      <div className="filters-card">
        <div className="filters-grid">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search name, tribe, job..." className="filter-input filter-search-wide" />
          <select value={tribe} onChange={e => setTribe(e.target.value)} className="filter-select">
            <option value="All">All Tribes</option>
            {TRIBES.map(t => <option key={t}>{t}</option>)}
          </select>
          <select value={gender} onChange={e => setGender(e.target.value)} className="filter-select">
            {GENDERS.map(g => <option key={g}>{g}</option>)}
          </select>
          <select value={district} onChange={e => setDistrict(e.target.value)} className="filter-select">
            {DISTRICTS.map(d => <option key={d}>{d}</option>)}
          </select>
          <div className="age-range">
            <input value={ageMin} onChange={e => setAgeMin(e.target.value)} placeholder="Age Min" className="age-input" />
            <input value={ageMax} onChange={e => setAgeMax(e.target.value)} placeholder="Max" className="age-input" />
          </div>
          <label className="verified-filter">
            <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} />
            <span>Verified Only</span>
          </label>
        </div>
        <div className="clear-filters-row">
          <button onClick={() => { setSearch(""); setGender("All"); setDistrict("All"); setTribe("All"); setAgeMin(""); setAgeMax(""); setVerifiedOnly(false); }} className="clear-filters-btn">Clear Filters</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <p className="no-results-icon">🔍</p>
          <p className="no-results-title">No profiles found</p>
          <p className="no-results-sub">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="profiles-grid">
          {filtered.map(p => (
            <ProfileCard key={p.id} profile={p} onClick={profile => { setDetailProfile(profile); setPage("Detail"); }} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileDetailPage({ profile, setPage }) {
  const [interest, setInterest] = useState(false);
  if (!profile) return <div className="no-results"><p>No profile selected.</p></div>;
  return (
    <div className="detail-page">
      <button onClick={() => setPage("Browse")} className="back-btn">← Back to Browse</button>
      <div className="detail-card">
        <div className="detail-header-bg" />
        <div className="detail-header-body">
          <div className="detail-identity">
            <img src={profile.photo} alt={profile.name} className="detail-photo" />
            <div>
              <h2 className="detail-name">{profile.name} <VerifiedBadge verified={profile.verified} /></h2>
              <p className="detail-meta">{profile.age} yrs • {profile.height} • {profile.maritalStatus}</p>
              <div className="detail-badges">
                <span className="badge-inline badge-tribal">{profile.tribe}</span>
                <span className="badge-inline badge-blue">{profile.gender}</span>
                {profile.subTribe && <span className="badge-inline badge-green">{profile.subTribe}</span>}
              </div>
            </div>
          </div>

          {/* Verification Status */}
          <div className="verification-card" style={{ marginTop: "1.5rem" }}>
            <h3 className="detail-section-title">🛡️ Verification Status</h3>
            <div className={`verification-status ${profile.verified ? "status-verified" : "status-pending"}`}>
              <p className="verification-text">
                {profile.verified
                  ? "✅ ST Caste Certificate Verified"
                  : "⏳ Verification Pending - Certificate under review"}
              </p>
              {profile.verified && profile.certNumber && (
                <p className="cert-number">Certificate No: {profile.certNumber}</p>
              )}
            </div>
          </div>

          <div className="detail-sections">
            <div>
              <h3 className="detail-section-title">Tribal & Personal Details</h3>
              {[["Tribe", profile.tribe], ["Sub-Tribe", profile.subTribe || "N/A"], ["Gotra / Clan", profile.gotra || "N/A"], ["Religion", profile.religion], ["Age", `${profile.age} years`], ["Height", profile.height], ["Marital Status", profile.maritalStatus]].map(([k, v]) => (
                <div key={k} className="detail-row">
                  <span className="detail-row-label">{k}</span>
                  <span className="detail-row-value">{v}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 className="detail-section-title">Professional & Location</h3>
              {[["Education", profile.education], ["Occupation", profile.occupation], ["City", profile.city], ["District", profile.district]].map(([k, v]) => (
                <div key={k} className="detail-row">
                  <span className="detail-row-label">{k}</span>
                  <span className="detail-row-value">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <h3 className="detail-section-title">Family Details</h3>
            <div className="family-grid">
              {[["Father", profile.father], ["Mother", profile.mother], ["Siblings", profile.siblings]].map(([k, v]) => (
                <div key={k} className="family-card">
                  <p className="family-label">{k}</p>
                  <p className="family-value">{v}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "1.5rem" }}>
            <h3 className="detail-section-title">About the Candidate</h3>
            <p className="detail-about">{profile.about}</p>
          </div>

          <div className="detail-actions">
            <button onClick={() => setInterest(!interest)} className={`btn-interest ${interest ? "btn-interest-active" : "btn-interest-inactive"}`}>
              {interest ? "✅ Interest Sent!" : "💌 Send Interest"}
            </button>
            <a href={`tel:${profile.contact}`} className="btn-call">📞 {profile.contact}</a>
          </div>
        </div>
      </div>
    </div>
  );
}

const REQUIRED_FIELDS = ["name", "age", "gender", "religion", "tribe", "district", "education", "occupation", "contact"];

function FormField({ label, field, type = "text", options = null, placeholder = "", form, setForm, errors }) {
  const isRequired = REQUIRED_FIELDS.includes(field);
  return (
    <div className="form-field">
      <label className="form-label">{label} {isRequired && <span className="required-star">*</span>}</label>
      {options ? (
        <select value={form[field]} onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))} className={`form-select${errors[field] ? " error" : ""}`}>
          <option value="">Select {label}</option>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea value={form[field]} onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))} placeholder={placeholder} rows={4} className={`form-textarea${errors[field] ? " error" : ""}`} />
      ) : (
        <input type={type} value={form[field]} onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))} placeholder={placeholder} className={`form-input${errors[field] ? " error" : ""}`} />
      )}
      {errors[field] && <p className="field-error">{errors[field]}</p>}
    </div>
  );
}

function CreateProfilePage() {
  const [form, setForm] = useState({ name: "", age: "", gender: "", religion: "", tribe: "", subTribe: "", gotra: "", city: "", district: "", education: "", occupation: "", height: "", maritalStatus: "", father: "", mother: "", siblings: "", contact: "", about: "", certNumber: "", certAuthority: "" });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [certFile, setCertFile] = useState(null);
  const [certPreview, setCertPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef();
  const certRef = useRef();

  const validate = () => {
    const e = {};
    REQUIRED_FIELDS.forEach(f => { if (!form[f]) e[f] = "This field is required"; });
    if (form.contact && !/^\d{10}$/.test(form.contact)) e.contact = "Enter a valid 10-digit number";
    if (form.age && (form.age < 18 || form.age > 60)) e.age = "Age must be between 18 and 60";
    if (!certFile) e.cert = "ST Caste Certificate is required for verification";
    return e;
  };

  const handlePhoto = e => {
    const file = e.target.files[0];
    if (file) { setPhoto(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleCert = e => {
    const file = e.target.files[0];
    if (file) { setCertFile(file); setCertPreview(file.name); }
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  };

  if (submitted) return (
    <div className="success-page">
      <div className="success-icon">🎉</div>
      <h2 className="success-title">Profile Submitted!</h2>
      <p className="success-msg">Your profile and ST caste certificate have been submitted successfully. Our verification team will review your certificate and you will receive a verified badge once approved.</p>
      <div className="verification-notice">
        <p>📄 Certificate verification usually takes 24-48 hours</p>
        <p>✅ You will be notified once your profile is verified</p>
      </div>
      <button onClick={() => setSubmitted(false)} className="btn-primary">Create Another Profile</button>
    </div>
  );

  return (
    <div className="create-page">
      <h2 className="page-title">Create Your Verified Profile</h2>
      <p className="page-subtitle">Fill in your details and upload your ST caste certificate for verification. Fields marked with <span className="required-star">*</span> are required.</p>

      <div className="form-card">
        <h3 className="form-card-title">Profile Photo</h3>
        <div className="photo-upload-area">
          <div className="photo-preview">
            {preview ? <img src={preview} alt="preview" /> : <span className="photo-placeholder">📷</span>}
          </div>
          <div>
            <button onClick={() => fileRef.current.click()} className="upload-btn">Upload Photo</button>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
            <p className="upload-hint">JPG, PNG up to 5MB. Clear front-face photo preferred.</p>
          </div>
        </div>
      </div>

      <div className="form-card cert-card">
        <h3 className="form-card-title">🛡️ ST Caste Certificate Verification <span className="required-star">*</span></h3>
        <p className="cert-info">Upload your government-issued Scheduled Tribe caste certificate for profile verification. This ensures authenticity and trust.</p>
        <div className="cert-upload-area">
          <div className="cert-preview">
            {certPreview ? <span className="cert-file-name">📄 {certPreview}</span> : <span className="cert-placeholder">📄</span>}
          </div>
          <div>
            <button onClick={() => certRef.current.click()} className="upload-btn">Upload Certificate</button>
            <input ref={certRef} type="file" accept="image/*,.pdf" style={{ display: "none" }} onChange={handleCert} />
            <p className="upload-hint">JPG, PNG, PDF up to 10MB. Clear scan of original certificate.</p>
          </div>
        </div>
        {errors.cert && <p className="field-error">{errors.cert}</p>}
        <div className="form-grid" style={{ marginTop: "1rem" }}>
          <FormField label="Certificate Number" field="certNumber" placeholder="e.g. ST/MH/2023/001234" form={form} setForm={setForm} errors={errors} />
          <FormField label="Issuing Authority" field="certAuthority" placeholder="e.g. Collector Office, Pune" form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">Personal Information</h3>
        <div className="form-grid">
          <FormField label="Full Name" field="name" placeholder="e.g. Suresh Gond" form={form} setForm={setForm} errors={errors} />
          <FormField label="Age" field="age" type="number" placeholder="e.g. 25" form={form} setForm={setForm} errors={errors} />
          <FormField label="Gender" field="gender" options={["Male", "Female"]} form={form} setForm={setForm} errors={errors} />
          <FormField label="Height" field="height" placeholder="e.g. 5'9&quot;" form={form} setForm={setForm} errors={errors} />
          <FormField label="Marital Status" field="maritalStatus" options={["Never Married", "Divorced", "Widowed"]} form={form} setForm={setForm} errors={errors} />
          <FormField label="Religion" field="religion" options={["Hindu", "Muslim", "Christian", "Buddhist", "Jain", "Other"]} form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">🏔️ Tribal Identity</h3>
        <div className="form-grid">
          <FormField label="Tribe Name" field="tribe" options={TRIBES} form={form} setForm={setForm} errors={errors} />
          <FormField label="Sub-Tribe" field="subTribe" placeholder="e.g. Raj Gond, Bhilala..." form={form} setForm={setForm} errors={errors} />
          <FormField label="Gotra / Clan" field="gotra" placeholder="e.g. Markam, Vasava..." form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">Location</h3>
        <div className="form-grid">
          <FormField label="City" field="city" placeholder="e.g. Nashik" form={form} setForm={setForm} errors={errors} />
          <FormField label="District" field="district" options={DISTRICTS.filter(d => d !== "All")} form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">Education & Career</h3>
        <div className="form-grid">
          <FormField label="Education" field="education" placeholder="e.g. B.E., M.Com, B.Sc..." form={form} setForm={setForm} errors={errors} />
          <FormField label="Occupation" field="occupation" placeholder="e.g. Engineer, Teacher..." form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">Family Details</h3>
        <div className="form-grid">
          <FormField label="Father's Name & Occupation" field="father" placeholder="e.g. Ramsingh Bhil (Farmer)" form={form} setForm={setForm} errors={errors} />
          <FormField label="Mother's Name & Occupation" field="mother" placeholder="e.g. Kamla Bhil (Homemaker)" form={form} setForm={setForm} errors={errors} />
          <FormField label="Siblings" field="siblings" placeholder="e.g. 1 Brother, 2 Sisters" form={form} setForm={setForm} errors={errors} />
          <FormField label="Contact Number" field="contact" type="tel" placeholder="10-digit mobile number" form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">About the Candidate</h3>
        <FormField label="Write a short introduction" field="about" type="textarea" placeholder="Describe yourself, your tribal heritage, interests, and what you're looking for in a partner..." form={form} setForm={setForm} errors={errors} />
      </div>

      <button onClick={handleSubmit} className="btn-primary btn-full" style={{ padding: "1rem", fontSize: "1rem" }}>Submit Profile for Verification →</button>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const submit = () => { if (form.name && form.email && form.message) setSent(true); };
  return (
    <div className="contact-page">
      <h2 className="page-title">Contact Us</h2>
      <p className="page-subtitle">We're here to help. Reach out to us anytime.</p>
      <div className="contact-grid">
        <div className="contact-card">
          <h3 className="contact-card-title">Send a Message</h3>
          {sent ? (
            <div className="contact-success">
              <p className="contact-success-icon">✅</p>
              <p className="contact-success-title">Message Sent!</p>
              <p className="contact-success-msg">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <div className="contact-form-fields">
              {[["Full Name", "name", "text"], ["Email Address", "email", "email"], ["Phone Number", "phone", "tel"]].map(([l, f, t]) => (
                <div className="form-field" key={f}>
                  <label className="form-label">{l}</label>
                  <input type={t} value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })} className="form-input" />
                </div>
              ))}
              <div className="form-field">
                <label className="form-label">Message</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={4} className="form-textarea" />
              </div>
              <button onClick={submit} className="btn-primary btn-full">Send Message</button>
            </div>
          )}
        </div>
        <div className="contact-info-list">
          {[["📧", "Email", "nimbalkarpv@gmail.com"], ["📞", "Phone", "+91 83903 34950"], ["📍", "Address", "Market Yard, Bibvewadi, Near Swargate ST Stand, Pune"], ["🕐", "Working Hours", "Monday - Saturday: 10am to 6pm"], ["💬", "WhatsApp", "+91 83903 34950"]].map(([icon, label, val]) => (
            <div key={label} className="contact-info-item">
              <span className="contact-info-icon">{icon}</span>
              <div>
                <p className="contact-info-label">{label}</p>
                <p className="contact-info-value">{val}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("Home");
  const [detailProfile, setDetailProfile] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "Home": return <HomePage setPage={setPage} />;
      case "Browse": return <BrowsePage setDetailProfile={setDetailProfile} setPage={setPage} />;
      case "Create Profile": return <CreateProfilePage />;
      case "Detail": return <ProfileDetailPage profile={detailProfile} setPage={setPage} />;
      case "Contact": return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="app">
      <Navbar page={page} setPage={setPage} />
      <main className="main-content">{renderPage()}</main>
      <Footer setPage={setPage} />
    </div>
  );
}
