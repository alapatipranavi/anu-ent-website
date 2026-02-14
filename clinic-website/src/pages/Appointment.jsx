import { useState } from "react";
import "./Appointment.css";

function Appointment() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    problem: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, date, problem } = formData;

    // Phone validation
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);

    const formattedDate = new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const message = `
Hello Madam,

I would like to book an appointment at ANU ENT Clinic.

Patient Details:
• Name: ${name}
• Phone Number: ${phone}
• Preferred Date: ${formattedDate}
• Health Concern: ${problem}

Kindly confirm the appointment.

Thank you.
    `;

    const whatsappNumber = "919959660669"; // 🔥 Replace with real number

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setFormData({
        name: "",
        phone: "",
        date: "",
        problem: "",
      });
    }, 800);
  };

  // Prevent past date selection
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="appointment">
      <h1>Book an Appointment</h1>

      <form className="appointment-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="10-digit Phone Number"
          required
          maxLength="10"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Preferred Date</label>
        <input
          type="date"
          name="date"
          required
          min={today}
          value={formData.date}
          onChange={handleChange}
        />

        <textarea
          name="problem"
          placeholder="Describe Your Health Concern"
          rows="4"
          required
          value={formData.problem}
          onChange={handleChange}
        ></textarea>

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send via WhatsApp"}
        </button>

        {success && (
          <p className="success-message">
            Appointment request opened in WhatsApp successfully.
          </p>
        )}

      </form>
    </div>
  );
}

export default Appointment;
