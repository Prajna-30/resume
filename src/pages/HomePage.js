import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function HomePage(){

const navigate = useNavigate();

return(

<div className="home">

{/* HERO SECTION */}

<section className="hero">

<div className="hero-content">

<h1>
Create Your <span>Professional Resume</span> in Minutes
</h1>

<p>
Choose from modern templates, build your resume easily,
and download a professional PDF instantly.
</p>

<button
className="start-btn"
onClick={() => navigate("/login")}
>
Start Building
</button>

</div>

</section>


{/* HOW IT WORKS */}

{/* HOW IT WORKS */}

<section className="steps">

<h2>How It Works</h2>

<div className="steps-grid">

<div className="step-card">
<div className="step-number">1</div>
<div className="step-icon">📄</div>
<h3>Choose Template</h3>
<p>Select a modern professional resume design</p>
</div>

<div className="step-card">
<div className="step-number">2</div>
<div className="step-icon">✍️</div>
<h3>Fill Details</h3>
<p>Add education, skills, and projects</p>
</div>

<div className="step-card">
<div className="step-number">3</div>
<div className="step-icon">👀</div>
<h3>Preview Resume</h3>
<p>See changes instantly in real-time</p>
</div>

<div className="step-card">
<div className="step-number">4</div>
<div className="step-icon">⬇️</div>
<h3>Download PDF</h3>
<p>Export your resume professionally</p>
</div>

</div>

</section>

{/* FEATURES */}

<section className="features">

<h2>Everything You Need</h2>

<div className="feature-grid">

<div className="feature-card">
<div className="feature-icon">📄</div>
<h3>Multiple Templates</h3>
<p>Choose from professional resume designs</p>
</div>

<div className="feature-card">
<div className="feature-icon">⚡</div>
<h3>Live Preview</h3>
<p>See resume changes instantly while editing</p>
</div>

<div className="feature-card">
<div className="feature-icon">⬇️</div>
<h3>One-click PDF</h3>
<p>Download high quality ATS-friendly PDF</p>
</div>

<div className="feature-card">
<div className="feature-icon">💾</div>
<h3>Auto Save</h3>
<p>Your progress is saved automatically</p>
</div>

<div className="feature-card">
<div className="feature-icon">🎨</div>
<h3>Switch Templates</h3>
<p>Change templates without losing data</p>
</div>

<div className="feature-card">
<div className="feature-icon">📱</div>
<h3>Mobile Friendly</h3>
<p>Build resumes on phone, tablet or desktop</p>
</div>

</div>

</section>


{/* ABOUT US */}

<section className="about">

<div className="about-container">

<div className="about-text">

<h2>About ResumeForge</h2>

<p>
ResumeForge helps students and professionals create modern,
ATS-friendly resumes in minutes. Our platform provides
beautiful templates, real-time editing, and easy PDF downloads
to make resume building simple and efficient.
</p>

<p>
Whether you are applying for internships, jobs, or higher
education, ResumeForge helps you showcase your skills and
experience professionally.
</p>

</div>

<div className="about-image">

<img
src="https://images.unsplash.com/photo-1552664730-d307ca884978"
alt="team"
/>

</div>

</div>

</section>
{/* FOOTER */}

<footer className="footer">

<div className="footer-container">

<div className="footer-brand">

<h3>ResumeForge</h3>
<p>Build professional resumes in minutes.</p>

</div>

<div className="footer-links">

<h4>Quick Links</h4>

<p>Home</p>
<p>Templates</p>
<p>Features</p>
<p>Contact</p>

</div>

<div className="footer-contact">

<h4>Contact</h4>

<p>Email: support@resumeforge.com</p>
<p>Phone: +91 9876543210</p>

</div>

</div>

<div className="footer-bottom">

<p>© 2026 ResumeForge. All Rights Reserved.</p>

</div>

</footer>
</div>

)

}

export default HomePage