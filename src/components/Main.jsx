import React from "react";
import ProductCard from "./ProductCard";
import products from "../products.js";
import Input from "./Input";
import Dropdown from "./Dropdown.jsx";

function Main() {
  return (
    <main className="container mx-auto p-6">
      <div className="flex justify-between mb-6">
        <Input />
        <Dropdown products={products} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </main>
  );
}

export default Main;
