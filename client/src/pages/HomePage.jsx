// หน้าแรก URL คือ /
// ถูกเปิดจาก Route ใน App.jsx
//
// หน้าที่ของหน้านี้
// 1. โหลดสินค้าทั้งหมดจาก api/products.js ฟังก์ชัน getProducts
// 2. วาดการ์ดทีละใบด้วย components/ProductCard.jsx
// 3. พาผู้ใช้ไปหน้าอื่นด้วย navigate() ซึ่งเส้นทางประกาศไว้ใน App.jsx
// 4. ลบสินค้าเมื่อกดปุ่ม x แล้วโหลดรายการใหม่มาใส่ state
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteProduct, getProducts } from "../api/products";
import ProductCard from "../components/ProductCard";

function HomePage() {
  const navigate = useNavigate();
  // products คือข้อมูลที่หน้าจอวาดอยู่ เปลี่ยนค่านี้แล้วรายการบนจอจะเปลี่ยนตาม
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await getProducts();
      // results.data คือตัวที่ axios ห่อไว้
      // results.data.data คืออาร์เรย์สินค้าที่ server/app.js ส่งมาในกุญแจ data
      setProducts(results.data.data ?? []);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // [] แปลว่าให้โหลดครั้งเดียวตอนเปิดหน้านี้
  // ตอนสร้างหรือแก้ไขเสร็จ หน้าอื่นจะ navigate กลับมาที่ /
  // หน้านี้ถูกสร้างใหม่ จึงโหลดรายการล่าสุดให้เอง
  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    try {
      setIsError(false);
      // ลบที่เซิร์ฟเวอร์ก่อน ผ่าน deleteProduct ใน api/products.js
      await deleteProduct(id);
      // ลบสำเร็จแล้วการ์ดเก่ายังค้างอยู่ เพราะ state ยังเป็นรายการเดิม
      // เลยขอรายการใหม่จากเซิร์ฟเวอร์แล้วใส่ลง state ทั้งก้อน
      const results = await getProducts();
      setProducts(results.data.data ?? []);
    } catch {
      setIsError(true);
    }
  };

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        {/* ไปหน้า CreateProductPage ตามเส้นทาง /product/create ใน App.jsx */}
        <button type="button" onClick={() => navigate("/product/create")}>
          Create Product
        </button>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            // key บอก React ว่าการ์ดใบนี้คือสินค้าชิ้นไหน ตอนลบจะได้เอาใบที่ถูกออกไป
            key={product.id}
            product={product}
            onView={() => navigate(`/product/view/${product.id}`)}
            onEdit={() => navigate(`/product/edit/${product.id}`)}
            onDelete={() => handleDelete(product.id)}
          />
        ))}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
