import React from "react";
import { Link } from "react-router-dom";
import '../templates/Footer.css'

function Footer(){
    return(
       <footer className="footer" id="contact">
      <div className="container">
        <div className=" footer-content">
          <h2>MyPortfolio<span>.</span></h2>

          <p>
            Building creative and responsive web experiences.
          </p>

          <div className=" footer-links">
            <div>
              <h4 className="">Quick Links</h4>
           <Link className="nav-link active" to="/">
                           Home
                         </Link>
            <Link className="nav-link  active" to="/skills">
                            skills
                          </Link>
            <Link className="nav-link active" to="/project">
                            Projects
                          </Link>
            <Link className="nav-link  active" to="/Contact">
                            Contacts
                          </Link>
            
          </div>
          
          <div>
            <h4>Connect With Me</h4>
<div className="col footer-socials">
            <a href="https://github.com/BhageshGTech/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://linkedin.com/in/bhagesh-gurabasagol" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            
          </div>
          </div>
          </div>

          
        </div>

        
      
      <div className="footer-bottom">
          <p className="text-center">
            © {new Date("2027").getFullYear()} MyPortfolio. All rights reserved.
          </p>
         
        </div>
        </div>
    </footer>
    )
}

export default Footer;