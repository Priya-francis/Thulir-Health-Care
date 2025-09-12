import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../Navbar.css";
export default function ProfileDropdown({ user }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload(); 
  };

  return (
    <div className="dropdown">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" // default profile pic
        alt="Profile"
        className="profile-pic"
        onClick={() => setOpen(!open)}
        style={{ cursor: "pointer", width: "35px", borderRadius: "50%" }}
      />
      {open && (
        <div className="dropdown-content">
          <div className="user-info">
            <p><b>Username:{user.name}</b></p>
            <p>Mailid:{user.mail}</p>
          </div>
          <hr />
          <button onClick={() => navigate("/orders")}>Order Summary</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
}

