// ใช้ร่วมกันระหว่าง ViewProductPage กับ EditProductPage
// ทั้งสองหน้าต้องโหลดสินค้า 1 ชิ้นจาก id ใน URL แบบเดียวกัน
// เลยย้ายขั้นตอนโหลดมาไว้ที่นี่ จะได้ไม่เขียนซ้ำสองไฟล์
//
// เรียก getProduct จาก api/products.js
// แล้วคืน 3 ค่าให้หน้าเว็บเอาไปตัดสินใจว่าจะโชว์อะไร
// product = ข้อมูลสินค้า, isLoading = กำลังโหลด, isError = หาไม่เจอหรือขอไม่สำเร็จ
import { useEffect, useState } from "react";
import { getProduct } from "../api/products";

export function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // ignore กันคำขอเก่ามาทับคำขอใหม่
    // เกิดได้ถ้าผู้ใช้เปลี่ยน id ใน URL ก่อนคำขอแรกตอบกลับ
    // หรือออกจากหน้าไปแล้ว
    let ignore = false;
    setProduct(null);
    setIsError(false);
    setIsLoading(true);

    async function loadProduct() {
      try {
        const result = await getProduct(productId);
        if (!ignore) {
          setProduct(result.data.data);
        }
      } catch {
        if (!ignore) {
          setIsError(true);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [productId]);

  return { product, isError, isLoading };
}
