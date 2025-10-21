import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import emailjs from "emailjs-com";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phoneno: "",
    query: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const templateParams = {
      name: formData.name,
      phoneno: formData.phoneno,
      query: formData.query,
    };

    try {
      
      await emailjs.send(
        "service_i5dom8b",   
        "template_h270wld",  
        templateParams,
        "tIXGPcVhOZvDumLeH"    
      );

     
      await axios.post("https://thulir-backend-1.onrender.com/contact/create", formData);

      Swal.fire({
        icon: "success",
        title: "Request Sent",
        text: "Your appointment request has been submitted!",
        timer: 2000,
        showConfirmButton: false,
      });

      setFormData({ name: "", phoneno: "", query: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong! Please try again.",
      });
    }
  };

  return (
    <section>
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Book An Appointment</h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phoneno"
          placeholder="Your Phone Number"
          value={formData.phoneno}
          onChange={handleChange}
          required
        />

        <textarea
          name="query"
          placeholder="Request a Solution"
          value={formData.query}       
          onChange={handleChange}
          required
        />

        <button type="submit">Send</button>
      </form>
    </section>
  );
}
