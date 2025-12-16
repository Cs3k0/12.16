import React from "react";
import { type Product } from "../Product";
import { useCurrency } from "../CurrencyContext";

interface ProductProps {
  product: Product;
}


const ProductComponent: React.FC<ProductProps> = ({ product }) => {
  const { format } = useCurrency();
  return (
    <div className="flashing-product">
      <h2 className="flashing-product-title">{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>Ár:</strong> {format(product.price)}</p>
    </div>
  );
};

export default ProductComponent;
