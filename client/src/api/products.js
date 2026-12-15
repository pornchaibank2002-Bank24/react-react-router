// ที่เดียวที่คุยกับเซิร์ฟเวอร์
// หน้าและฟอร์มไม่พิมพ์ URL เอง เรียกฟังก์ชันในไฟล์นี้แทน
// เซิร์ฟเวอร์อยู่ที่ server/app.js พอร์ต 4001
//
// รูปของข้อมูลที่อ่านกลับมา
// server ส่งตัว JSON เป็น { data: ... }
// axios ห่อคำตอบไว้อีกชั้นใน result.data
// ดังนั้นรายการสินค้าอยู่ที่ result.data.data
import axios from "axios";

// รวมที่อยู่เซิร์ฟเวอร์ไว้จุดเดียว ถ้าพอร์ตเปลี่ยน แก้เฉพาะบรรทัดนี้
const api = axios.create({
  baseURL: "http://localhost:4001",
});

// HomePage เรียกตอนเปิดหน้าแรก และเรียกซ้ำหลังลบสินค้าสำเร็จ
export function getProducts() {
  return api.get("/products");
}

// ViewProductPage และ EditProductPage เรียกผ่าน hooks/useProduct.js
// ส่ง id ที่อ่านได้จาก URL เข้ามา
export async function getProduct(id) {
  try {
    return await api.get(`/products/${id}`);
  } catch (error) {
    // เส้น /products/:id คือวิธีตามโจทย์
    // ถ้าเซิร์ฟเวอร์ที่เปิดอยู่ตอบ 404 เพราะไม่มีเส้นนี้
    // ให้หารายการจาก GET /products แทน เพื่อให้ฟอร์มแก้ไขยังมีข้อมูลเดิม
    const list = await api.get("/products");
    const product = (list.data.data ?? []).find(
      (item) => String(item.id) === String(id)
    );

    if (!product) {
      throw error;
    }

    // คืนรูปแบบเดียวกับ axios.get เพื่อให้ useProduct อ่าน result.data.data ได้เหมือนเดิม
    return { data: { data: product } };
  }
}

// CreateProductPage เรียกหลังผู้ใช้กด Create
export function createProduct(product) {
  return api.post("/products", product);
}

// EditProductPage เรียกหลังผู้ใช้กด Update
export function updateProduct(id, product) {
  return api.put(`/products/${id}`, product);
}

// HomePage เรียกเมื่อกดปุ่ม x บนการ์ด
export function deleteProduct(id) {
  return api.delete(`/products/${id}`);
}
