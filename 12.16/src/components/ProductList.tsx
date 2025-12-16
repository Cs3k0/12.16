
import React, { useState } from "react";
import { type Product } from "../Product";
import ProductComponent from "./Product";
import { useCurrency } from "../CurrencyContext";

const initialProducts: Product[] = [
  {
    name: "Laptop",
    description: "Jó cucc",
    price: 299990,
  },
  {
    name: "Teló",
    description: "Jó cucc",
    price: 149990,
  },
  {
    name: "Füles",
    description: "Jó cucc",
    price: 39990,
  },
  {
    name: "Egér",
    description: "Jó cucc",
    price: 9990,
  },
  {
    name: "Glaviatúra...",
    description: "Jó cucc",
    price: 24990,
  },
];


const ProductList: React.FC = () => {
  const [products] = useState<Product[]>(initialProducts);
  const { format } = useCurrency();
  const total = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <section className="flashing-section">
      <h2 className="flashing-section-title">Termékek</h2>
      {products.map((product, idx) => (
        <ProductComponent key={idx} product={product} />
      ))}
      <div className="flashing-section-total">
        Összesen: {format(total)}
      </div>
    </section>
  );
};

export default ProductList;
