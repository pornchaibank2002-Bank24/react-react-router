// ฟอร์มสร้างสินค้า ถูกเรียกจาก pages/CreateProductPage.jsx
// ฟอร์มนี้เก็บเฉพาะค่าที่ผู้ใช้พิมพ์ ไม่ยิง API เอง
// พอกด Create จะส่งค่าให้ onSubmit ที่หน้า CreateProductPage รับไปโพสต์หาเซิร์ฟเวอร์
// แยกแบบนี้เพราะฟอร์มดูแลช่องกรอก ส่วนหน้าเว็บดูแลว่าบันทึกแล้วจะไปไหนต่อ
import { useState } from "react";

const emptyForm = {
  name: "",
  image: "",
  price: "",
  description: "",
};

function CreateProductForm({ onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  // ทุกช่องใช้ฟังก์ชันนี้ร่วมกันได้
  // เพราะ name ของ input ตั้งให้ตรงกับ key ใน state เช่น name="price"
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    // กันไม่ให้เบราว์เซอร์รีเฟรชหน้า ซึ่งจะทำให้ค่าใน state หาย
    event.preventDefault();
    onSubmit({
      name: form.name,
      image: form.image,
      description: form.description,
      // ช่อง input ให้ค่ามาเป็นข้อความ แต่เซิร์ฟเวอร์เก็บราคาเป็นตัวเลข
      price: Number(form.price),
    });
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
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
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
