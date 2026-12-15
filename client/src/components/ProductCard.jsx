// การ์ดสินค้า 1 ใบบนหน้าแรก
// HomePage เป็นคนเรียกไฟล์นี้ และส่งของ 4 อย่างเข้ามา
// product = ข้อมูลที่จะโชว์
// onView, onEdit, onDelete = ฟังก์ชันที่ให้ทำเมื่อกดปุ่ม
//
// การ์ดไม่รู้จักเส้นทางและไม่ยิง API เอง
// เพราะเรื่องจะพาไปหน้าไหนเป็นหน้าที่ของ HomePage
// ถ้า URL เปลี่ยน แก้ที่ HomePage ที่เดียว การ์ดยังใช้ต่อได้
const FALLBACK_IMAGE = "https://placehold.co/250x250/2e7d32/ffffff?text=250+x+250";

function ProductCard({ product, onView, onEdit, onDelete }) {
  return (
    <div className="product">
      <div className="product-preview">
        <img
          src={product.image || FALLBACK_IMAGE}
          alt={product.name}
          width="250"
          height="250"
          onError={(event) => {
            // ถ้า URL รูปใช้ไม่ได้ ให้สลับไปรูปสำรอง และปิด onError
            // ปิดไว้กันรูปสำรองพังแล้วเรียกซ้ำไม่จบ
            event.currentTarget.onerror = null;
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>
      <div className="product-detail">
        <h1>Product name: {product.name} </h1>
        <h2>Product price: {product.price}</h2>
        <p>Product description: {product.description} </p>
        <div className="product-actions">
          <button className="view-button" type="button" onClick={onView}>
            View
          </button>
          <button className="edit-button" type="button" onClick={onEdit}>
            Edit
          </button>
        </div>
      </div>

      <button className="delete-button" type="button" onClick={onDelete}>
        x
      </button>
    </div>
  );
}

export default ProductCard;
