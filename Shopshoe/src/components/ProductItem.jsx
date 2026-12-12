function ProductItem({ item, setStateModal }) {
  return (
    <div className="product-item" onClick={() => setStateModal(item)}>
      <div className="product-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="product-content">
        <h3>{item.name}</h3>

        <p>{item.price} $</p>

        <button type="button">Add to cart</button>
      </div>
    </div>
  );
}

export default ProductItem;
