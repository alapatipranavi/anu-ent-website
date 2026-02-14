import "./About.css";
import doctor from "../assets/doctor.jpeg";

function About() {
  return (
    <div className="about">
      <h1>About the Doctor</h1>

      <div className="about-container">

        {/* LEFT SIDE - IMAGE */}
        <div className="about-image">
          <img src={doctor} alt="Dr. Anusha Buddana" />
        </div>

        {/* RIGHT SIDE - TEXT */}
        <div className="about-text">
          <h2>Dr. Anusha Buddana</h2>
          <p><strong>Qualification:</strong> M.S., ENT</p>
          <p><strong>Experience:</strong> 9 Years</p>

          <p>
            Dr. Anusha Buddana is an experienced ENT specialist
            providing comprehensive care for ear, nose and throat
            conditions. She is dedicated to offering compassionate,
            patient-focused treatment with modern medical facilities.
          </p>

          <p>
            At Anu ENT & General Hospital, patients receive
            quality diagnosis, advanced treatment and emergency
            support whenever required.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;
