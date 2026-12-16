
import { useState } from "react";
import "./App.css";

function App() {
  const [success, setSuccess] = useState(false);

  const products = [
    {
      name: "Robotics Kits",
      image: "🤖",
      description: "Learn to build and program robots."
    },
    {
      name: "STEM Lab Kits",
      image: "🔬",
      description: "Learn science through practical experiments."
    },
    {
      name: "School Robotics Lab Setup",
      image: "🏫",
      description: "Complete robotics lab solutions for schools."
    },
    {
      name: "Vedic Maths",  
      image: "🧮",
      description: "Learn fast calculation techniques."
    },
    {
      name: "Python Coding",
      image: "🐍",
      description: "Learn Python programming from scratch."
    },
    {
      name: "Design & Animations",
      image: "🎨",
      description: "Learn design and animation skills."
    }
  ];

  function handleSubmit(e) {
    e.preventDefault();
    setSuccess(true);
    e.target.reset();
  }

  return (
    <div>

      {/* Navbar */}
      <nav>
        <h2>Tinkro Labs</h2>

        <div className="links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h1>Empowering Young Minds</h1>
        <p>We are a leading skill training institute with interactive teaching methods and skill-focused approach that ensures every student excels in academics and beyond.</p>

        <a href="#products" className="btn">
          Explore Products
        </a>

        <a href="#contact" className="btn">
          Contact Us
        </a>
      </section>

      {/* Products Section */}
      <section id="products">
        <h2>Our Products</h2>

        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.name}>
              <div className="image">{product.image}</div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <a href="#contact" className="btn">
                Enquire Now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2>About Us</h2>
        <p>
          Tinkro Labs is an educational technology company.
          We help students learn robotics, science and
          technology through practical learning.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Name"
            required
          />

          <input
            type="email"
            placeholder="Enter Email"
            required
          />

          <input
            type="tel"
            placeholder="Enter Mobile Number"
            pattern="[0-9]{10}"
            title="Enter 10 digit mobile number"
            required
          />

          <textarea
            placeholder="Enter Message"
            required
          />

          <button type="submit" className="btn">
            Submit
          </button>

          {success && (
            <p className="success">
              Form submitted successfully!
            </p>
          )}
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Tinkro Labs. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
