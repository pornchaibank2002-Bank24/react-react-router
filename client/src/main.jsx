// จุดเริ่มของเว็บฝั่ง Client
// index.html มี <div id="root"> ว่างอยู่ ไฟล์นี้เอา App จาก App.jsx ไปวาดในกล่องนั้น
// ไฟล์นี้ยังไม่รู้จักสินค้าหรือเส้นทาง หน้าที่คือเปิดแอปขึ้นมาเท่านั้น
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
