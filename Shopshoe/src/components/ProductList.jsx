import ProductItem from "./ProductItem";

function ProductList({ productsData, setStateModal }) {
  return (
    <div className="product-list">
      {productsData.map((product) => {
        return (
          <ProductItem
            key={product.id}
            item={product}
            setStateModal={setStateModal}
          />
        );
      })}
    </div>
  );
}

export default ProductList;
