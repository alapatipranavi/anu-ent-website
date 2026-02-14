import { useNavigate } from "react-router-dom";
import "./Home.css";
import { FaEarListen } from "react-icons/fa6";
import { GiMedicalDrip } from "react-icons/gi";
import { MdOutlineMedicalServices } from "react-icons/md";
import doctor from "../assets/doctor.jpeg";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-text">
          <h1>Complete Care for Ear, Nose & Throat</h1>
          <p>
            Professional and compassionate ENT care with modern
            treatment facilities. Your health and comfort are our priority.
          </p>

          <button
            className="btn"
            onClick={() => navigate("/appointment")}
          >
            Book Appointment
          </button>
        </div>

        <div className="hero-image">
          <img src={doctor} alt="Dr. Anusha Buddana" />
        </div>
      </div>


      {/* FEATURED SERVICES */}
      <section className="featured-services">
        <h2>Our Key Services</h2>

        <div className="service-cards">

          <div className="service-card">
            <FaEarListen className="service-icon" />
            <h3>Ear Cleaning</h3>
            <p>Safe and professional ear cleaning procedures.</p>
          </div>

          <div className="service-card">
            <GiMedicalDrip className="service-icon" />
            <h3>Wax Removal</h3>
            <p>Advanced painless ear wax removal treatment.</p>
          </div>

          <div className="service-card">
            <MdOutlineMedicalServices className="service-icon" />
            <h3>Endoscopy</h3>
            <p>Modern diagnostic ENT endoscopy services.</p>
          </div>

        </div>

        <div className="view-btn">
          <button onClick={() => navigate("/services")}>
            View All Services
          </button>
        </div>
      </section>


      {/* TESTIMONIALS SECTION */}
      <section className="testimonials">
        <h2>What Our Patients Say</h2>

        <div className="testimonial-grid">

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              Treatment was very good. Doctor explained everything clearly
              and made me feel comfortable. The procedure was painless.
            </p>
            <span>–A.Surya Kumari</span>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              Very friendly and professional approach. Clear guidance and
              proper treatment provided. Highly satisfied.
            </p>
            <span>–Ch.Rahul</span>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>
              Excellent care and smooth experience. Staff were supportive
              and treatment was handled with great care.
            </p>
            <span>– P.Lakshmi</span>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;
