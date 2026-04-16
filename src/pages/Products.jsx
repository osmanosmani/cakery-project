import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { cupcakes, weddingCakes } from "../data/products";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const allProducts = [
    ...cupcakes.map((product) => ({ ...product, category: "cupcakes" })),
    ...weddingCakes.map((product) => ({ ...product, category: "wedding-cakes" })),
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? allProducts
      : allProducts.filter((product) => product.category === selectedCategory);

  return (
    <main className="products-page">
      <section className="products-section">
        <h1>Our Products</h1>

        <div className="filter-buttons">
          <button
            className={selectedCategory === "all" ? "filter-btn active-filter" : "filter-btn"}
            onClick={() => setSelectedCategory("all")}
          >
            All
          </button>

          <button
            className={
              selectedCategory === "cupcakes" ? "filter-btn active-filter" : "filter-btn"
            }
            onClick={() => setSelectedCategory("cupcakes")}
          >
            Cupcakes
          </button>

          <button
            className={
              selectedCategory === "wedding-cakes"
                ? "filter-btn active-filter"
                : "filter-btn"
            }
            onClick={() => setSelectedCategory("wedding-cakes")}
          >
            Wedding Cakes
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            title={product.title}
            price={product.price}
          />
                      ))}
        </div>
      </section>
    </main>
  );
}

export default Products;