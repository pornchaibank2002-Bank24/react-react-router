// หน้ารายละเอียดสินค้า URL คือ /product/view/:productId
// มาจากปุ่ม View ในการ์ดของ HomePage
//
// useParams อ่าน productId จาก URL ที่ App.jsx ประกาศไว้
// แล้วส่งให้ hooks/useProduct.js ไปขอสินค้าชิ้นนั้นจากเซิร์ฟเวอร์
// หน้านี้ไม่ยิง API เอง ใช้ผลที่ hook คืนมาแสดงอย่างเดียว
import { useNavigate, useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { product, isError, isLoading } = useProduct(productId);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        {isLoading ? <p>Loading ....</p> : null}
        {isError ? <p>Product not found</p> : null}
        {product ? (
          <>
            <h2>Name : {product.name}</h2>
            <p>{product.price} THB</p>
            <p>{product.description}</p>
          </>
        ) : null}
      </div>
      {/* กลับหน้าแรก ซึ่งคือ Route path="/" ใน App.jsx */}
      <button type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default ViewProductPage;
