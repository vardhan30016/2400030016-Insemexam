function Contact() {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>Get in touch with us for any inquiries:</p>
      
      <div className="contact-info">
        <div className="contact-item">
          <h3>Email</h3>
          <p>contact@example.com</p>
        </div>
        <div className="contact-item">
          <h3>Phone</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        <div className="contact-item">
          <h3>Address</h3>
          <p>123 Learning Street<br />Knowledge City, Ed 45678</p>
        </div>
      </div>

      <form className="contact-form">
        <h3>Send us a message:</h3>
        <div className="form-group">
          <input type="text" placeholder="Your Name" />
        </div>
        <div className="form-group">
          <input type="email" placeholder="Your Email" />
        </div>
        <div className="form-group">
          <textarea placeholder="Your Message" rows="4"></textarea>
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;