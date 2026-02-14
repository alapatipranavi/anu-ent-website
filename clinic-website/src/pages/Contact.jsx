import "./Contact.css";

function Contact() {
  return (
    <div className="contact">

      <h1>Contact Us</h1>

      <div className="contact-container">

        {/* LEFT SIDE INFO */}
        <div className="contact-info">

          <h3>Clinic Name</h3>
          <p>Anu ENT & General Hospital</p>

          <h3>Doctor</h3>
          <p>Dr. Anusha Buddana, M.S., ENT</p>

          <h3>Consultation Timings</h3>
          <p>
            9:00 AM – 8:00 PM <br />
            <strong>Emergency Services: 24/7</strong>
          </p>

          <h3>Location</h3>
          <a
            href="https://maps.app.goo.gl/vBpUyWPnCNXnHkcH9?g_st=aw-address"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google Maps
          </a>

        </div>

        {/* RIGHT SIDE MAP */}
        <div className="contact-map">
          <iframe
            title="clinic-location"
            src="https://www.google.com/maps?q=Anu+ENT+%26+General+Hospital&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  );
}

export default Contact;
