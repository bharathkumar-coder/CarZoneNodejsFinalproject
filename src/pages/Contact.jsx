import { useState, useRef } from "react";

function Contact() {
  const inputRef = useRef();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      message: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      alert(
        "Please fill all fields"
      );

      inputRef.current.focus();
      return;
    }

    alert(
      "Message submitted successfully!"
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <br />

      <form onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <textarea
          rows="5"
          name="message"
          placeholder="Enter Message"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;