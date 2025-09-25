import React, { useState } from "react";
import products from "../../utils/products.js";
import ProductsCard from "./ProductsCard.jsx";
import Button from "../../components/Button.jsx";

export default function Products({ headline }) {
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);

  const filteredProducts = products.filter((product) => {
    return product.category === selectedCategory;
  });

  function handleLoadMoreProducts() {
    setVisibleProducts((prev) => prev + 4);
  }

  return (
    <div>
      <div className="section-container">
        <h2 className="text-4xl font-bold text-center my-6">{headline}</h2>

        {/* category tabs */}
        <div className="bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category, index) => {
              return (
                <button
                  onClick={() => {
                    setSelectedCategory(category);
                    setVisibleProducts(4);
                  }}
                  key={index}
                  className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-primary hover:text-white transition-colors ${
                    selectedCategory === category
                      ? "bg-white text-primary font-medium"
                      : ""
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.slice(0, visibleProducts).map((product) => {
            return <ProductsCard key={product.id} product={product} />;
          })}
        </div>
      </div>
      {visibleProducts < filteredProducts.length && (
        <div className="flex justify-center items-center my-6">
          <Button text="Load More" onClick={handleLoadMoreProducts} />
        </div>
      )}
    </div>
  );
}
