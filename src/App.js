import { useState, useRef } from "react";
import "./App.css";

const PROFILES = [
  { id: 1, name: "Priya Kamble", age: 26, gender: "Female", religion: "Hindu", caste: "Mahar", community: "SC", city: "Pune", district: "Pune", education: "B.Sc Nursing", occupation: "Nurse", height: "5'4\"", maritalStatus: "Never Married", father: "Ramesh Kamble (Govt. Employee)", mother: "Sunita Kamble (Homemaker)", siblings: "1 Brother", contact: "9876543210", about: "I am a simple, family-oriented girl who values traditions. I love cooking and reading. Looking for a well-settled, understanding life partner.", photo: "https://randomuser.me/api/portraits/women/44.jpg" },
  { id: 2, name: "Rahul Mane", age: 29, gender: "Male", religion: "Hindu", caste: "Mali", community: "OBC", city: "Nashik", district: "Nashik", education: "B.E. Civil", occupation: "Civil Engineer", height: "5'10\"", maritalStatus: "Never Married", father: "Suresh Mane (Farmer)", mother: "Lata Mane (Homemaker)", siblings: "2 Sisters", contact: "9823456789", about: "I am a hardworking engineer settled in Nashik. I believe in mutual respect and love in a relationship. Hobbies include cricket and travelling.", photo: "https://randomuser.me/api/portraits/men/32.jpg" },
  { id: 3, name: "Sneha Jadhav", age: 24, gender: "Female", religion: "Hindu", caste: "Jadhav", community: "OBC", city: "Aurangabad", district: "Chhatrapati Sambhajinagar", education: "M.A. Marathi", occupation: "Teacher", height: "5'3\"", maritalStatus: "Never Married", father: "Vijay Jadhav (Retired)", mother: "Rekha Jadhav (Homemaker)", siblings: "1 Sister", contact: "9765432100", about: "I am a school teacher with a passion for literature. Simple living, high thinking is my motto. I want a caring and respectful partner.", photo: "https://randomuser.me/api/portraits/women/68.jpg" },
  { id: 4, name: "Akash Shinde", age: 31, gender: "Male", religion: "Hindu", caste: "Shinde", community: "SC", city: "Solapur", district: "Solapur", education: "MBA Finance", occupation: "Bank Officer", height: "5'8\"", maritalStatus: "Never Married", father: "Datta Shinde (Business)", mother: "Anita Shinde (Teacher)", siblings: "1 Brother", contact: "9812345678", about: "Working as a bank officer with stable income. Family is my priority. I enjoy music and long drives. Looking for a supportive life partner.", photo: "https://randomuser.me/api/portraits/men/54.jpg" },
  { id: 5, name: "Kavita Pawar", age: 27, gender: "Female", religion: "Hindu", caste: "Pawar", community: "OBC", city: "Kolhapur", district: "Kolhapur", education: "B.Com", occupation: "Accountant", height: "5'5\"", maritalStatus: "Never Married", father: "Ganesh Pawar (Shopkeeper)", mother: "Meena Pawar (Homemaker)", siblings: "2 Brothers", contact: "9834567890", about: "I am a chartered accountant working in a private firm. I love my family and enjoy cultural events. Seeking a well-educated, kind-hearted partner.", photo: "https://randomuser.me/api/portraits/women/22.jpg" },
  { id: 6, name: "Nikhil Salve", age: 28, gender: "Male", religion: "Hindu", caste: "Mahar", community: "SC", city: "Nagpur", district: "Nagpur", education: "B.Tech IT", occupation: "Software Developer", height: "5'9\"", maritalStatus: "Never Married", father: "Prakash Salve (Police)", mother: "Vandana Salve (Nurse)", siblings: "1 Sister", contact: "9867890123", about: "IT professional working in Nagpur. I am an ambitious, fun-loving person who respects all. I enjoy tech, cooking, and travelling with family.", photo: "https://randomuser.me/api/portraits/men/76.jpg" },
  { id: 7, name: "Pooja Gaikwad", age: 25, gender: "Female", religion: "Hindu", caste: "Gaikwad", community: "SC", city: "Satara", district: "Satara", education: "B.Sc Computer Science", occupation: "Data Analyst", height: "5'2\"", maritalStatus: "Never Married", father: "Anil Gaikwad (Govt. Employee)", mother: "Sushma Gaikwad (Homemaker)", siblings: "1 Brother", contact: "9845671230", about: "I work as a data analyst and love technology. I am cheerful, ambitious, and family-focused. Looking for a sincere, educated life partner.", photo: "https://randomuser.me/api/portraits/women/55.jpg" },
  { id: 8, name: "Rohit More", age: 30, gender: "Male", religion: "Hindu", caste: "More", community: "OBC", city: "Thane", district: "Thane", education: "M.Com", occupation: "Business Owner", height: "5'11\"", maritalStatus: "Never Married", father: "Shankar More (Retired)", mother: "Asha More (Homemaker)", siblings: "2 Brothers", contact: "9811234567", about: "I run a small business in Thane. I am responsible, goal-oriented, and value family bonding. Hobbies: reading, gym, social work.", photo: "https://randomuser.me/api/portraits/men/41.jpg" },
  { id: 9, name: "Satish Shende", age: 30, gender: "Male", religion: "Hindu", caste: "Shende", city: "Pune", district: "Pune", education: "B.E. Petrochemical", occupation: "Petrochemical Engineer", height: "5'9\"", maritalStatus: "Never Married", father: "Dilip Shende (Depot Controller)", mother: "Sangita Shende (Homemaker)", siblings: "Chetan Shende", contact: "0000000100", about: "Very very intelligent.", photo: "./photos/satish-shende.jpg" },
];

const DISTRICTS = ["All", "Pune", "Nashik", "Chhatrapati Sambhajinagar", "Solapur", "Kolhapur", "Nagpur", "Satara", "Thane"];
const GENDERS = ["All", "Male", "Female"];
const NAV_LINKS = ["Home", "Browse", "Create Profile", "Contact"];

function Navbar({ page, setPage }) {
  const [menu, setMenu] = useState(false);
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo" onClick={() => setPage("Home")}>
          <span className="logo-icon">🪷</span>
          <div>
            <p className="brand-name">MahaMilan</p>
            <p className="brand-tagline">Maharashtra Matrimony</p>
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
            <span className="logo-icon">🪷</span>
            <p className="footer-brand-name">MahaMilan</p>
          </div>
          <p className="footer-desc">A trusted matrimony platform for backward-class communities in Maharashtra. We connect families with respect and dignity.</p>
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
          <p className="footer-info">🕐 Mon–Sat: 10am – 6pm</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 MahaMilan Matrimony. All rights reserved. | Made with ❤️ for Maharashtra
      </div>
    </footer>
  );
}

function ProfileCard({ profile, onClick }) {
  return (
    <div onClick={() => onClick(profile)} className="profile-card">
      <div className="profile-card-img-wrap">
        <img src={profile.photo} alt={profile.name} className="profile-card-img" />
        <span className={`badge ${profile.gender === "Female" ? "badge-female" : "badge-male"}`}>{profile.gender}</span>
      </div>
      <div className="profile-card-body">
        <h3 className="profile-card-name">{profile.name}</h3>
        <p className="profile-card-meta">{profile.age} yrs • {profile.height} • {profile.maritalStatus}</p>
        <div>
          <p className="profile-card-detail">🎓 {profile.education}</p>
          <p className="profile-card-detail">💼 {profile.occupation}</p>
          <p className="profile-card-detail">📍 {profile.city}, {profile.district}</p>
          <p className="profile-card-detail">🕌 {profile.caste} · {profile.religion}</p>
        </div>
        <button className="btn-view-profile">View Profile</button>
      </div>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <p className="hero-label">🪷 Welcome to MahaMilan</p>
        <h1 className="hero-title">Find Your <span>Life Partner</span><br />With Trust & Dignity</h1>
        <p className="hero-subtitle">A dedicated matrimony platform for backward-class communities in Maharashtra. Connecting hearts, respecting families.</p>
        <div className="hero-actions">
          <button onClick={() => setPage("Create Profile")} className="btn-primary">+ Create Profile</button>
          <button onClick={() => setPage("Browse")} className="btn-secondary">Browse Profiles →</button>
        </div>
        <div className="hero-stats">
          {[["500+", "Profiles"], ["12+", "Districts"], ["200+", "Matches"], ["100%", "Free"]].map(([n, l]) => (
            <div key={l} className="stat-item">
              <p className="stat-number">{n}</p>
              <p className="stat-label">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div className="section">
        <div className="section-inner">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Simple steps to find your partner</p>
          <div className="how-grid">
            {[["📝", "Create Profile", "Register and fill in your details, upload your photo and family info."], ["🔍", "Browse & Filter", "Search profiles by age, city, community, and more."], ["💬", "Show Interest", "Connect with matching profiles and take the next step together."]].map(([icon, title, desc]) => (
              <div key={title} className="how-card">
                <span className="how-card-icon">{icon}</span>
                <h3 className="how-card-title">{title}</h3>
                <p className="how-card-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Profiles */}
      <div className="featured-section">
        <div className="featured-inner">
          <h2 className="section-title">Featured Profiles</h2>
          <p className="section-subtitle">Recently joined members</p>
          <div className="profiles-grid">
            {PROFILES.slice(0, 4).map(p => (
              <ProfileCard key={p.id} profile={p} onClick={() => {}} />
            ))}
          </div>
          <div className="see-all-wrap">
            <button onClick={() => setPage("Browse")} className="btn-primary">See All Profiles →</button>
          </div>
        </div>
      </div>

      {/* Why Us */}
      <div className="section">
        <div className="section-inner">
          <h2 className="section-title">Why Choose MahaMilan?</h2>
          <p className="section-subtitle"> </p>
          <div className="why-grid">
            {[["🔒", "Safe & Trusted", "Verified profiles with contact details"], ["🏘️", "Community Focus", "Dedicated to backward-class communities"], ["📱", "Mobile Friendly", "Works perfectly on any device"], ["💯", "100% Free", "No hidden charges ever"]].map(([icon, title, desc]) => (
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
  const [ageMin, setAgeMin] = useState("");
  const [ageMax, setAgeMax] = useState("");

  const filtered = PROFILES.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.occupation.toLowerCase().includes(search.toLowerCase()) || p.caste.toLowerCase().includes(search.toLowerCase());
    const matchGender = gender === "All" || p.gender === gender;
    const matchDistrict = district === "All" || p.district === district;
    const matchAge = (!ageMin || p.age >= Number(ageMin)) && (!ageMax || p.age <= Number(ageMax));
    return matchSearch && matchGender && matchDistrict && matchAge;
  });

  return (
    <div className="browse-page">
      <h2 className="browse-title">Browse Profiles</h2>
      <p className="browse-count">{filtered.length} profiles found</p>

      <div className="filters-card">
        <div className="filters-grid">
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search name, job..." className="filter-input filter-search-wide" />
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
        </div>
        <div className="clear-filters-row">
          <button onClick={() => { setSearch(""); setGender("All"); setDistrict("All"); setAgeMin(""); setAgeMax(""); }} className="clear-filters-btn">Clear Filters</button>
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
              <h2 className="detail-name">{profile.name}</h2>
              <p className="detail-meta">{profile.age} yrs • {profile.height} • {profile.maritalStatus}</p>
              <div className="detail-badges">
                <span className="badge-inline badge-blue">{profile.gender}</span>
                <span className="badge-inline badge-green">{profile.caste}</span>
              </div>
            </div>
          </div>

          <div className="detail-sections">
            <div>
              <h3 className="detail-section-title">Personal Details</h3>
              {[["Religion", profile.religion], ["Caste", profile.caste], ["Age", `${profile.age} years`], ["Height", profile.height], ["Marital Status", profile.maritalStatus]].map(([k, v]) => (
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

const REQUIRED_FIELDS = ["name", "age", "gender", "religion", "caste", "district", "education", "occupation", "contact"];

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
  const [form, setForm] = useState({ name: "", age: "", gender: "", religion: "", caste: "", city: "", district: "", education: "", occupation: "", height: "", maritalStatus: "", father: "", mother: "", siblings: "", contact: "", about: "" });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef();

  const validate = () => {
    const e = {};
    REQUIRED_FIELDS.forEach(f => { if (!form[f]) e[f] = "This field is required"; });
    if (form.contact && !/^\d{10}$/.test(form.contact)) e.contact = "Enter a valid 10-digit number";
    if (form.age && (form.age < 18 || form.age > 60)) e.age = "Age must be between 18 and 60";
    return e;
  };

  const handlePhoto = e => {
    const file = e.target.files[0];
    if (file) { setPhoto(file); setPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  };

  if (submitted) return (
    <div className="success-page">
      <div className="success-icon">🎉</div>
      <h2 className="success-title">Profile Created!</h2>
      <p className="success-msg">Your profile has been submitted successfully. Our team will verify and publish it shortly.</p>
      <button onClick={() => setSubmitted(false)} className="btn-primary">Create Another Profile</button>
    </div>
  );

  return (
    <div className="create-page">
      <h2 className="page-title">Create Your Profile</h2>
      <p className="page-subtitle">Fill in your details to get started. Fields marked with <span className="required-star">*</span> are required.</p>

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

      <div className="form-card">
        <h3 className="form-card-title">Personal Information</h3>
        <div className="form-grid">
          <FormField label="Full Name" field="name" placeholder="e.g. Priya Kamble" form={form} setForm={setForm} errors={errors} />
          <FormField label="Age" field="age" type="number" placeholder="e.g. 25" form={form} setForm={setForm} errors={errors} />
          <FormField label="Gender" field="gender" options={["Male", "Female"]} form={form} setForm={setForm} errors={errors} />
          <FormField label="Height" field="height" placeholder="e.g. 5'4&quot;" form={form} setForm={setForm} errors={errors} />
          <FormField label="Marital Status" field="maritalStatus" options={["Never Married", "Divorced", "Widowed"]} form={form} setForm={setForm} errors={errors} />
          <FormField label="Religion" field="religion" options={["Hindu", "Muslim", "Christian", "Buddhist", "Jain", "Other"]} form={form} setForm={setForm} errors={errors} />
          <FormField label="Caste" field="caste" placeholder="e.g. Mahar, Matang, Mali..." form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">Location</h3>
        <div className="form-grid">
          <FormField label="City" field="city" placeholder="e.g. Pune" form={form} setForm={setForm} errors={errors} />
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
          <FormField label="Father's Name & Occupation" field="father" placeholder="e.g. Ramesh Kamble (Farmer)" form={form} setForm={setForm} errors={errors} />
          <FormField label="Mother's Name & Occupation" field="mother" placeholder="e.g. Sunita Kamble (Homemaker)" form={form} setForm={setForm} errors={errors} />
          <FormField label="Siblings" field="siblings" placeholder="e.g. 1 Brother, 2 Sisters" form={form} setForm={setForm} errors={errors} />
          <FormField label="Contact Number" field="contact" type="tel" placeholder="10-digit mobile number" form={form} setForm={setForm} errors={errors} />
        </div>
      </div>

      <div className="form-card">
        <h3 className="form-card-title">About the Candidate</h3>
        <FormField label="Write a short introduction" field="about" type="textarea" placeholder="Describe yourself, your interests, and what you're looking for in a partner..." form={form} setForm={setForm} errors={errors} />
      </div>

      <button onClick={handleSubmit} className="btn-primary btn-full" style={{ padding: "1rem", fontSize: "1rem" }}>Submit Profile →</button>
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
          {[["📧", "Email", "nimbalkarpv@gmail.com"], ["📞", "Phone", "+91 83903 34950"], ["📍", "Address", "Market Yard, Bibvewadi, Near Swargate ST Stand, Pune"], ["🕐", "Working Hours", "Monday – Saturday: 10am to 6pm"], ["💬", "WhatsApp", "+91 83903 34950"]].map(([icon, label, val]) => (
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
