import '../templates/contact.css'
function Contact(){

    const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted successfully!");
  };
    return(
         <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Contact Me</h2>
          <p className='text-dark'>
            Have a project in mind? Let's work together!
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-5">
            <div className="contact-info">
              <h3 className='text-white'>Let's Talk</h3>
              <p>
                I'm open to new opportunities, freelance projects,
                and collaborations.
              </p>

              <div className="contact-item">
                <span>✉</span>
                <div>
                  <h5 className='text-white'>Email</h5>
                  <p>bhageshgurabasagol@gmail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <span>⌖</span>
                <div>
                  <h5 className='text-white'>Location</h5>
                  <p>pune, India</p>
                </div>
              </div>

              <div className="contact-item">
                <span>↗</span>
                <div>
                  <h5 className='text-white'>Social</h5>
                  <p>GitHub · LinkedIn</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    aria-label="Your Name"
                    required
                  />
                </div>

                <div className="col-sm-6">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    aria-label="Your Email"
                    required
                  />
                </div>

                <div className="col-12">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                    aria-label="Subject"
                    required
                  />
                </div>

                <div className="col-12">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    aria-label="Your Message"
                    required
                  ></textarea>
                </div>

                <div className="col-12">
                  <button type="submit" className="contact-btn">
                    Send Message <span>↗</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
    )
}
export default Contact;