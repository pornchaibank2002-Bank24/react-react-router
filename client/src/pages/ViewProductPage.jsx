import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setIsError(false);
        setIsLoading(true);
        const result = await axios.get(
          `http://localhost:4001/products/${productId}`
        );
        setProduct(result.data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
      }
    };
    getProduct();
  }, [productId]);

  return (
    <div>
      <h1>View Product Page</h1>
      {isLoading ? (
        <h2>Loading ....</h2>
      ) : isError ? (
        <h2>Request failed</h2>
      ) : product ? (
        <div className="view-product-container">
          <h2>{product.name}</h2>
          <p>{product.price} THB</p>
          <p>{product.description}</p>
        </div>
      ) : null}
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
