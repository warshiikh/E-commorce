import { Link } from "react-router-dom";
import {
  Star,
  StarHalf,
  ShoppingCart,
} from "lucide-react";

export default function ProductCard({
  product,
}) {
  const fullStars = Math.floor(
    product.rating
  );

  const hasHalfStar =
    product.rating % 1 >= 0.5;

  return (
    <Link
      to={`/product/${product.id}`}
      className="product-link"
    >
      <div className="card">
        <img
          src={product.image}
          alt={product.name}
        />

        <h3>{product.name}</h3>

        <div className="rating">
          {[...Array(fullStars)].map(
            (_, i) => (
              <Star
                key={i}
                size={16}
                fill="gold"
                color="gold"
              />
            )
          )}

          {hasHalfStar && (
            <StarHalf
              size={16}
              color="gold"
            />
          )}

          <span>
            ({product.reviews})
          </span>
        </div>

        <div className="bottom">
          <h2>${product.price}</h2>

          <button className="cart-btn ">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </Link>
  );
}