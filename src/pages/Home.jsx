import { useState } from "react";

import products from "../data/products";

import ProductCard from "../components/ProductCard";
import CategorySidebar from "../components/CategorySidebar";

export default function Home() {
  const categories = [
    "All",
    "Electronics",
    "Clothing",
    "Sports",
  ];

  const [selected, setSelected] =
    useState("All");

  const filteredProducts =
    selected === "All"
      ? products
      : products.filter(
          (item) =>
            item.category === selected
        );

  return (
    <div className="container">
      <div className="title">
        <h1>
          Shop Our Collection
        </h1>

        <p>
          Discover our premium
          selection of products
        </p>
      </div>
      
      <div className="layout">
        <CategorySidebar
          categories={categories}
          selected={selected}
          setSelected={setSelected}
        />

        <div className="products">
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}