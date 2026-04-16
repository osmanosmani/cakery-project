import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { cupcakes } from "../data/products";
import heroCake from "../assets/images/hero-cake.jpg";
import homeAbout from "../assets/images/home-about.jpg";

function Home() {
  const featuredCupcakes = cupcakes.slice(0, 4);

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Delicious Cakes and Cupcakes for Every Occasion</h1>
            <p>
              Welcome to Munamii Cakery. We create beautiful cupcakes and elegant wedding
              cakes that make every celebration even more special.
            </p>
          <Link to="/products" className="hero-btn">
            View Products
          </Link>
        </div>

        <div className="hero-image">
        <img src={heroCake} alt="Munamii Cakery hero cake" />
      </div>
      </section>

      <section className="featured-section">
        <p className="featured-text">
          Discover some of our most loved cupcake flavors, perfect for birthdays,
          celebrations, and sweet everyday moments.
        </p>

        <div className="products-grid">
          {featuredCupcakes.map((product) => (
            <ProductCard
              key={product.id}
              image={product.image}
              title={product.title}
              price={product.price}
            />
          ))}
        </div>

        <div className="featured-button-wrapper">
          <Link to="/products" className="hero-btn">
            See All Products
          </Link>
        </div>
      </section>

         <section className="home-about-preview">
        <div className="home-about-image">
          <img src={homeAbout} alt="Munamii Cakery cupcakes and cakes" />
        </div>

        <div className="home-about-text">
          <h2>Made with Care and Passion</h2>
            <p>
              At Munamii Cakery, every cupcake and cake is made with attention to detail,
              quality ingredients, and love for beautiful celebrations.
            </p>
            <p>
              We create sweet moments for birthdays, weddings, and special events, always
              with a personal touch.
            </p>

          <Link to="/about" className="hero-btn">
            Learn More About Us
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;