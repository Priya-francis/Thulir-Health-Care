import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import Swal from "sweetalert2";
import axios from "axios";
import "./Testimonials.css";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  
  useEffect(() => {
    axios.get("https://thulir-backend-1.onrender.com/testimonial/getall")
      .then(res => setTestimonials(res.data.Doc))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRating = (rating) => {
    setFormData({ ...formData, rating });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("https://thulir-backend-1.onrender.com/testimonial/create", formData);

   
    setTestimonials([...testimonials, res.data.Doc]);

    Swal.fire({
      icon: "success",
      title: "Thank you!",
      text: "Your testimonial has been submitted.",
      timer: 2000,
      showConfirmButton: false,
    });

    setFormData({ name: "", review: "", rating: 0 });
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);

    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
    });
  }
};

  return (
    <section className="testimonials-section">
      <h1 className="testimonials-title">What Our Patients Say</h1>

      {/* Form */}
      <form className="testimonial-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <textarea
          name="review"
          placeholder="Write your review"
          value={formData.review}
          onChange={handleChange}
          required
        />
        
        <div className="rating-input">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              onClick={() => handleRating(i + 1)}
              className={i < formData.rating ? "star filled clickable" : "star clickable"}
            />
          ))}
        </div>

        <button type="submit">Submit</button>
      </form>

  
      <div className="testimonials-grid">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <div className="stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className={i < t.rating ? "star filled" : "star"} />
              ))}
            </div>
            <p className="review">“{t.review}”</p>
            <h3 className="author">- {t.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
