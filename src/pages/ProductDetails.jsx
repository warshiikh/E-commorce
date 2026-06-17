import { useParams } from "react-router-dom";
import products from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) =>
      item.id === Number(id)
  );

  return (
    <div className="details">
      <img
        src={product.image}
        alt={product.name}
      />

      <h1>{product.name}</h1>

      <h2>${product.price}</h2>

    </div>
    
  );
}
