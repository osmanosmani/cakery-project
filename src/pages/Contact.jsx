import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Your message has been sent!");
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <main className="contact-page">
      <section className="contact-section">
        <h1>Contact Us</h1>
        <p>We would love to help you with your cupcake and cake orders.</p>

        <div className="contact-info">
          <div className="contact-card">
            <h3>Mobile</h3>
            <p>+593 98 575 0248</p>
          </div>

          <div className="contact-card">
            <h3>Email</h3>
            <p>infomunamii@gmail.com</p>
          </div>

          <div className="contact-card">
            <h3>Website</h3>
            <p>
              <a
                href="https://munamiicakery.ecwid.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit Our Shop
              </a>
            </p>
          </div>

          <div className="contact-card">
            <h3>Opening Hours</h3>
            <p>Tuesday to Saturday</p>
            <p>9:00 a.m. - 2:00 p.m.</p>
          </div>

          <div className="contact-card">
            <h3>Order Information</h3>
            <p>Orders should be placed at least 2 days in advance.</p>
            <p>Delivery is available with additional cost.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="hero-btn">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;