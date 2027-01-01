
import React, { useState } from "react";
import "./ProfilePopup.css";
import bhagesh from "../assets/bhagesh1.jpg"

function ProfilePopup() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Navbar Profile Icon */}
      <img
        src={bhagesh}
        alt="My Profile"
        className="profile-icon"
       
        onClick={() => setIsOpen(true)}
         style={{ height: "50px", width:"50px" }}
      />

      {/* Popup Modal */}
      {isOpen && (
        <div
          className="photo-overlay"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="photo-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn btn btn-close text-dark"
              onClick={() => setIsOpen(false)}
            >
              
            </button>

            <img
              src={bhagesh}
              alt="Full Profile"
              className="full-photo"
            />

            <h2>Your Name</h2>
            <p>Bhagesh Gurabasagol |Freelancer</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProfilePopup;
