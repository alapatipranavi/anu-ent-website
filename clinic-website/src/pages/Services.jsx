import "./Services.css";

// Import your saved images
import img1 from "../assets/services/image1.jpg";
import img2 from "../assets/services/image2.webp";
import img3 from "../assets/services/image3.jpg";
import img4 from "../assets/services/image4.jpg";
import img5 from "../assets/services/image5.jpg";
import img6 from "../assets/services/image6.png";
import img7 from "../assets/services/image7.jpg";
import img8 from "../assets/services/image8.jpg";
import img9 from "../assets/services/image9.jpg";
import img10 from "../assets/services/image10.jpg";
import img11 from "../assets/services/image11.jpg";
import img12 from "../assets/services/image12.jpg";
import img13 from "../assets/services/image13.jpg";
import img14 from "../assets/services/image14.webp";

function Services() {

  const services = [
    {
      category: "Core ENT Services",
      items: [
        { title: "Consultation", price: 200, img: img1, desc: "Expert ENT consultation and diagnosis." },
        { title: "Ear Cleaning", price: 200, img: img2, desc: "Safe and professional ear cleaning procedures." },
        { title: "Wax Removal", price: 500, img: img3, desc: "Advanced painless ear wax removal treatment." },
        { title: "Endoscopy", price: 1000, img: img4, desc: "Modern diagnostic ENT endoscopy services." },
        { title: "Foreign Body Removal", price: 1000, img: img5, desc: "Safe removal of foreign objects from ear or nose." },
      ],
    },
    {
      category: "Procedures",
      items: [
        { title: "Ear Lobe Repair", price: 2000, img: img6, desc: "Professional cosmetic ear lobe repair procedures." },
        { title: "Ear / Nose Piercing", price: 500, img: img7, desc: "Safe and hygienic ear & nose piercing service." },
        { title: "Minor Dressing", price: 150, img: img11, desc: "Professional minor wound dressing care." },
        { title: "Major Dressing", price: 500, img: img12, desc: "Advanced wound care and dressing service." },
      ],
    },
    {
      category: "Facilities & Support",
      items: [
        { title: "Bed Charge", price: 600, img: img8, desc: "Comfortable in-patient bed facilities." },
        { title: "In Patient Room", price: 1000, img: img9, desc: "Private patient room with medical supervision." },
        { title: "Emergency OP", price: 500, img: img10, desc: "Immediate ENT care for urgent conditions." },
        { title: "Nebulization", price: 50, img: img13, desc: "Breathing treatment using medical nebulizer." },
        { title: "GRBS", price: 50, img: img14, desc: "Random Blood Sugar testing service." },
      ],
    },
  ];

  return (
    <div className="services">
      <h1>Our Services</h1>

      {services.map((section, index) => (
        <div key={index} className="category-section">

          <h2 className="category-title">{section.category}</h2>

          <div className="services-grid">
            {section.items.map((service, i) => (
              <div className="service-card" key={i}>
                <img src={service.img} alt={service.title} />
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <span className="price">₹{service.price}</span>
              </div>
            ))}
          </div>

        </div>
      ))}

    </div>
  );
}

export default Services;
