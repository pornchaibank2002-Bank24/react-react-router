// เซิร์ฟเวอร์ของโปรเจกต์นี้
// ฝั่งเว็บเรียกผ่าน client/src/api/products.js
// เว็บกับเซิร์ฟเวอร์คนละพอร์ต จึงต้องเปิด cors ให้เว็บยิงคำขอมาได้
// bodyParser.json ทำให้ JSON ที่เว็บส่งมาใน POST และ PUT กลายเป็น req.body
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";

// ข้อมูลสินค้าเก็บไว้ในหน่วยความจำ
// รีสตาร์ทเซิร์ฟเวอร์แล้วรายการจะกลับไปเป็น 2 ชิ้นนี้
let products = [
  {
    id: 1,
    name: "Fond - Neutral",
    price: 160,
    image: "http://dummyimage.com/350x350.png/dddddd/000000",
    description: "Morbi non quam nec dui luctus rutrum. Nulla tellus.",
  },
  {
    id: 2,
    name: "Pepper - Cubanelle",
    price: 7624,
    image: "http://dummyimage.com/350x350.png/cc0000/ffffff",
    description: "Nulla facilisi.",
  },
];

const app = express();
// พอร์ต 4001 คือพอร์ตที่ api/products.js เรียก
// ถ้าพอร์ตนี้ไม่ว่าง ค่อยกำหนด PORT ตอนรัน
const port = Number(process.env.PORT) || 4001;
// id ของสินค้าชิ้นถัดไปที่ถูกสร้าง เริ่มที่ 3 เพราะ 1 กับ 2 ถูกใช้แล้ว
let id = 3;

app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// HomePage เรียกผ่าน getProducts() เพื่อเอาสินค้าทุกชิ้นไปวาดการ์ด
app.get("/products", (req, res) => {
  res.json({
    data: products,
  });
});

// ViewProductPage และ EditProductPage เรียกผ่าน getProduct(id)
// + แปลง id จากข้อความใน URL ให้เป็นตัวเลข เพื่อเทียบกับ product.id ได้
app.get("/products/:id", (req, res) => {
  const productId = +req.params.id;
  const hasFound = products.find((post) => post.id === productId);

  if (!hasFound) {
    return res.status(404).json({
      message: `Product ${productId} not found`,
    });
  }

  const product = products.filter((product) => product.id === productId);

  return res.json({
    data: product[0],
  });
});

// CreateProductPage เรียกผ่าน createProduct()
// กระจาย req.body เข้าไป แล้วเติม id ให้เอง ฝั่งเว็บไม่ต้องส่ง id มา
app.post("/products", (req, res) => {
  products.push({
    id: id,
    ...req.body,
  });
  id++;
  console.log(products);
  return res.json({
    message: "Product has been created.",
  });
});

// EditProductPage เรียกผ่าน updateProduct(id, product)
// หาตำแหน่งในอาร์เรย์แล้วแทนที่ทั้งก้อน แต่คง id ตาม URL ไว้
app.put("/products/:id", (req, res) => {
  const updatedProduct = req.body;
  const productId = +req.params.id;

  const hasFound = products.find((product) => product.id === productId);

  if (!hasFound) {
    return res.status(404).json({
      message: `Product ${productId} not found`,
    });
  }

  const productIndex = products.findIndex((post) => {
    return post.id === +productId;
  });

  products[productIndex] = {
    id: productId,
    ...updatedProduct,
  };

  return res.json({
    message: `Product ${productId} has been updated.`,
  });
});

// HomePage เรียกผ่าน deleteProduct(id) เมื่อกดปุ่ม x
// สร้างอาร์เรย์ใหม่ที่ไม่มีสินค้าชิ้นนั้น แล้วเก็บกลับลงตัวแปร products
app.delete("/products/:id", (req, res) => {
  const productId = +req.params.id;

  const hasFound = products.find((product) => product.id === productId);

  if (!hasFound) {
    return res.status(404).json({
      message: `Product ${productId} not found`,
    });
  }

  products = products.filter((product) => {
    return productId !== product.id;
  });

  return res.json({
    message: `Product ${productId} has been deleted.`,
  });
});

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
