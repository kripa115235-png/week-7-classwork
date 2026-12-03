// Create a React component to display product information
function ProductCard({ product, renderProduct }) {
  return (
    <div
      className="product-container"
      dangerouslySetInnerHTML={{
        __html: renderProduct(product),
      }}
    />
  );
}

// Export the ProductCard component
export default ProductCard;