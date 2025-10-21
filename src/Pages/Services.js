import { useEffect, useState } from "react";
import axios from "axios";
import Carousel from "../Components/Carousel";

export default function Services() {
  const [servicesData, setServicesData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("https://thulir-backend-1.onrender.com/services/getall");
        setServicesData(res.data.Doc); 
      } catch (err) {
        console.error("Error fetching services:", err);
      } 
    };

    fetchServices();
  }, []);

  

  return (
    <section className="services-section">
      {servicesData.length > 0 ? (
        <Carousel items={servicesData} />   
      ) : (
        <p style={{ textAlign: "center", marginTop: "20px" }}>
          No services available
        </p>
      )}
    </section>
  );
}  

