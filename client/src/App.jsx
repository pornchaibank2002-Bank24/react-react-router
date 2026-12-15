// ตารางเส้นทางของทั้งเว็บ เปิดไฟล์นี้ก่อนจะเห็นว่า URL ไหนไปหน้าไหน
//
// BrowserRouter มาจาก react-router-dom
// ทำให้ปุ่มที่เรียก navigate() ในหน้าต่างๆ เปลี่ยนที่อยู่บนแถบ URL ได้
// โดยไม่ต้องโหลดทั้งหน้าใหม่
//
// :productId คือช่องว่างใน URL
// เช่น /product/view/2 จะได้ productId เป็น "2"
// หน้า ViewProductPage กับ EditProductPage อ่านค่านี้อีกทีด้วย useParams()
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import CreateProductPage from "./pages/CreateProductPage";
import EditProductPage from "./pages/EditProductPage";
import HomePage from "./pages/HomePage";
import ViewProductPage from "./pages/ViewProductPage";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* หน้าแรก แสดงสินค้าทุกชิ้น */}
          <Route path="/" element={<HomePage />} />
          {/* กด View จากการ์ดใน HomePage */}
          <Route path="/product/view/:productId" element={<ViewProductPage />} />
          {/* กด Create Product จาก HomePage */}
          <Route path="/product/create" element={<CreateProductPage />} />
          {/* กด Edit จากการ์ดใน HomePage */}
          <Route path="/product/edit/:productId" element={<EditProductPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
