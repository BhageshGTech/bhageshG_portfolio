

import "./home.css"
import { Link } from "react-router-dom";
import heroImg from "../assets/bhagesh1.jpg";

function Home(){
    return (
        
<section className="hero-section">
    <div className="container">
    <div className="hero  ">
        <div className="hero-content   ">
            <p>Hello I'm</p>
            <h1>Bhagesh Gurabasagol</h1>
            <h2 className="mb-3">Fornt end Developer</h2>
            <p>I build responsive  modern and User-friendly web applictions using react.js, javascript,HTML,CSS, and javascript.passionate about creating clean UI interface</p>
          
          <button id="project" className="project btn btn-outline-info  ">
<Link className="nav-link active " to="/project">
                            Projects
                          </Link>
          </button>
            
        </div>
        <div className="hero-profile">
             <img src={heroImg} alt="Logo" width="300" height="300"/>
        </div>
    </div>
    </div>
</section>

    )
}
export default Home;