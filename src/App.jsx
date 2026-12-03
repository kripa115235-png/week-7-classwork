// Import React hooks
import { useState, useEffect } from "react";

// Import CSS file
import "./App.css";

// Import ProductCard component
import ProductCard from "./components/ProductCard";

// Import Handlebars template function
import renderProduct from "./handlebars/productTemplate";

function App() {
  // Store product information
  const [product, setProduct] = useState(null);

  // Manage loading state
  const [loading, setLoading] = useState(true);

  // Store API errors
  const [error, setError] = useState("");

  // Fetch lipstick product data from the API
  useEffect(() => {
    fetch("https://dummyjson.com/products/4")
      .then((response) => {
        // Check whether the API request was successful
        if (!response.ok) {
          throw new Error("Failed to fetch product data");
        }

        // Convert response into JSON
        return response.json();
      })
      .then((data) => {
        // Store the received product information
        setProduct(data);
      })
      .catch((error) => {
        // Handle API errors
        setError(error.message);
      })
      .finally(() => {
        // Stop loading after the request finishes
        setLoading(false);
      });
  }, []);

  // Display loading message while fetching data
  if (loading) {
    return <h2 className="loading">Loading Product...</h2>;
  }

  // Display error message if API request fails
  if (error) {
    return <h2 className="error">{error}</h2>;
  }

  // Display product card after data is available
  return (
    <div className="app">
      <h1>Beauty Collection</h1>
      <p className="subtitle">Discover Your Beauty</p>

      {product && (
        <ProductCard
          product={product}
          renderProduct={renderProduct}
        />
      )}
    </div>
  );
}

// Export App component
export default App;