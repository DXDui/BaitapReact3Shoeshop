import { useState } from "react";

import products from "./data/productsData";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProductList from "./components/ProductList";
import Modal from "./components/Modal";

import "./ShoesStore.css";

function ShoesStore() {
  const [productDetail, setProductDetail] = useState(null);

  const setStateModal = (product) => {
    setProductDetail(product);
  };

  const handleCloseModal = () => {
    setProductDetail(null);
  };

  return (
    <div className="store-layout">
      <Sidebar />

      <div className="shoes-store">
        <Header />

        <ProductList productsData={products} setStateModal={setStateModal} />

        <Modal content={productDetail} onClose={handleCloseModal} />
      </div>
    </div>
  );
}

export default ShoesStore;
