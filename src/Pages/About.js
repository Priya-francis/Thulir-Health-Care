// import clinicImage from "../images/siddha-clinic.jpg"; // replace with your own image path
import "./About.css";
import aboutimg from "../images/about.jpg"

export default function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        
        <div className="about-image">
          <img src={aboutimg} alt="Siddha Clinic" /> 
        </div>

        
        <div className="about-content">
          <h1>About Our Siddha Clinic</h1>
          <p>
            At Thulir Health Care, we believe that true healing comes from restoring the
            natural balance of the body, mind, and spirit. For over 10 years, our
            experienced practitioners have been offering authentic Siddha treatments,
            rooted in the ancient Tamil system of medicine.
          </p>
          <p>
            Siddha medicine focuses on the harmony of the three humors—Vatha, Pitha,
            and Kapha—using herbal remedies, dietary practices, yoga, and lifestyle
            guidance. Our clinic specializes in treating chronic illnesses, improving
            immunity, and promoting holistic wellness.
          </p>
          <p>
            Our peaceful environment, compassionate care, and traditional therapies
            make Thulir Health Care a trusted destination for those seeking natural healing
            and inner balance. Let us guide you on your journey towards vibrant health
            and wellbeing.
          </p>
        </div>
      </div>
    </section>
  );
}
