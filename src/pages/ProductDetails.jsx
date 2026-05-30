import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const product = products.find((item) => item.id == id);

  return (
    <div className="details">

      <img src={product.image} alt={product.title} />

      <div>

        <h2>{product.title}</h2>

        <p>{product.description}</p>

        <h3>₹ {product.price}</h3>

        <button onClick={() => addToCart(product)}>
          Add To Cart
        </button>

      </div>

    </div>
  );
};

export default ProductDetails;