// หน้าแก้ไขสินค้า URL คือ /product/edit/:productId
// มาจากปุ่ม Edit ในการ์ดของ HomePage
//
// ลำดับการทำงาน
// 1. useParams อ่าน productId จาก URL ที่ประกาศใน App.jsx
// 2. hooks/useProduct.js ใช้ id นั้นขอข้อมูลเดิมจากเซิร์ฟเวอร์
// 3. ได้ข้อมูลแล้วค่อยโชว์ components/EditProductForm.jsx พร้อมใส่ค่าเดิมลงช่องกรอก
// 4. กด Update แล้วเรียก updateProduct ใน api/products.js
// 5. สำเร็จแล้วกลับหน้าแรก หน้าแรกโหลดรายการใหม่จึงเห็นค่าที่แก้
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { updateProduct } from "../api/products";
import EditProductForm from "../components/EditProductForm";
import { useProduct } from "../hooks/useProduct";

function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { product, isError: isLoadError, isLoading } = useProduct(productId);
  const [isError, setIsError] = useState(false);

  const handleUpdate = async (updatedProduct) => {
    try {
      setIsError(false);
      await updateProduct(productId, updatedProduct);
      navigate("/");
    } catch {
      setIsError(true);
    }
  };

  return (
    <div>
      <h1>Edit Product Page</h1>
      {isLoading ? <h1>Loading ....</h1> : null}
      {isLoadError ? <h1>Product not found</h1> : null}
      {/* โชว์ฟอร์มเมื่อมี product แล้วเท่านั้น
          เพราะ EditProductForm อ่านค่าเริ่มต้นตอนถูกสร้างครั้งแรก
          key ทำให้ฟอร์มถูกสร้างใหม่ถ้าเปลี่ยนไปแก้สินค้าคนละชิ้น */}
      {product ? (
        <EditProductForm
          key={product.id}
          product={product}
          onSubmit={handleUpdate}
        />
      ) : null}
      {isError ? <h1>Request failed</h1> : null}
      <button type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default EditProductPage;
