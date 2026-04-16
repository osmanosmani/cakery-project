import aboutCake from "../assets/images/about-cake.jpg";

function About() {
  return (
    <main className="about-page">
      <section className="about-section">
        <div className="about-image">
        <img src={aboutCake} alt="About Munamii Cakery" />
      </div>

        <div className="about-text">
          <h1>About Munamii Cakery</h1>
            <p>
              At Munamii Cakery, each cake and each box of cupcakes we make has a very
              special value for us.
            </p>
            <p>
              We do not only want to bring a dessert to your table, but also a unique
              experience that becomes an unforgettable memory for you and your loved ones.
            </p>
            <p>
              We have been in the pastry market for more than 8 years, and now we are happy
              to offer a new way for our customers to explore and order our products online.
            </p>
        </div>
      </section>
    </main>
  );
}

export default About;