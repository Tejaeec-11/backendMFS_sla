const ProductCard = ({ product, onAdd }) => (
  <article className="product-card">
    <div className="product-image-wrap">
      <img className="product-image" src={product.thumbnail} alt={product.title} loading="lazy" />
      {product.discountPercentage > 0 && (
        <span className="discount-tag">-{Math.round(product.discountPercentage)}%</span>
      )}
    </div>
    <div className="product-card-content">
      <p className="product-category">{product.category}</p>
      <h3>{product.title}</h3>
      <div className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
        <span aria-hidden="true">★</span> {product.rating}
      </div>
      <div className="product-card-bottom">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <button className="add-button" onClick={() => onAdd(product)}>
          Add to cart
        </button>
      </div>
    </div>
  </article>
);

export default ProductCard;