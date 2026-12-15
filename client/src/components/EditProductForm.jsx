// ฟอร์มแก้ไขสินค้า ถูกเรียกจาก pages/EditProductPage.jsx
// หน้า Edit โหลดสินค้ามาก่อน แล้วส่งก้อน product เข้ามาเป็นค่าเริ่มต้นของช่องกรอก
// ฟอร์มไม่ยิง API เอง พอกด Update จะส่งค่าใหม่ให้ onSubmit ของหน้านั้น
// หน้า Edit เป็นคนเรียก updateProduct ใน api/products.js แล้วพากลับหน้าแรก
import { useState } from "react";

function EditProductForm({ product, onSubmit }) {
  // useState ใช้ค่าตอนสร้างฟอร์มครั้งเดียว
  // เลยต้องให้ EditProductPage โชว์ฟอร์มนี้หลังสินค้าโหลดเสร็จแล้วเท่านั้น
  const [form, setForm] = useState({
    name: product.name,
    image: product.image,
    price: product.price,
    description: product.description,
  });

  // ใช้ฟังก์ชันเดียวกันทุกช่อง เพราะ name ของ input ตรงกับ key ใน state
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: form.name,
      image: form.image,
      description: form.description,
      price: Number(form.price),
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={form.name}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={form.image}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={form.price}
            onChange={handleChange}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={form.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
