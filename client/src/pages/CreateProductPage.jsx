// หน้าสร้างสินค้า URL คือ /product/create
// มาจากปุ่ม Create Product ใน HomePage
//
// หน้านี้ประกอบด้วย components/CreateProductForm.jsx
// ฟอร์มส่งค่าที่กรอกมาให้ handleCreate
// handleCreate เรียก createProduct ใน api/products.js เพื่อ POST ไปที่เซิร์ฟเวอร์
// สำเร็จแล้ว navigate("/") กลับหน้าแรก หน้าแรกจะโหลดรายการใหม่และโชว์สินค้าที่เพิ่งสร้าง
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../api/products";
import CreateProductForm from "../components/CreateProductForm";

function CreateProductPage() {
  const navigate = useNavigate();
  const [isError, setIsError] = useState(false);

  const handleCreate = async (product) => {
    try {
      setIsError(false);
      await createProduct(product);
      navigate("/");
    } catch {
      setIsError(true);
    }
  };

  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm onSubmit={handleCreate} />
      {isError ? <h1>Request failed</h1> : null}
      <button type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default CreateProductPage;
