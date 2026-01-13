import axios from "axios";
import { useState } from "react";
import "./Home.css";
import Toast from "./Toast";

const products = [
  {
    id: 1,
    name: "Áo thun",
    price: 150000,
    img: "https://bizweb.dktcdn.net/100/415/697/products/mc1-0224920e-c953-4129-a4b3-d79b600e15fa.jpg?v=1766742797187",
  },
  {
    id: 2,
    name: "Quần jean",
    price: 350000,
    img: "https://product.hstatic.net/1000340796/product/z5758993730474_0d4401e0072d39371079d21fc82bd8d3_d7d9c5bfc7104e2095346048ec104b45.jpg",
  },
  {
    id: 3,
    name: "Giày sneaker",
    price: 800000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2IUrT1Xopflu1korbmQhOMLbNdfPJ9XborQ&s",
  },
];

export default function Home() {
  const [showToast, setShowToast] = useState(false);
 /* eslint-disable @typescript-eslint/no-explicit-any */
  const addToCart = async (p: any) => {
    try {
      await axios.post("http://localhost:3001/cart", {
        name: p.name,
        price: p.price,
      });

      // 🔥 CỐ TÌNH log để debug
      console.log("Đã thêm vào giỏ");

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      console.error("Lỗi thêm giỏ hàng:", err);
      alert("Không thêm được vào giỏ!");
    }
  };

  return (
    <div className="shop-page">
      
      <h1>Cửa Hàng Công Nghệ</h1>

      <div className="product-list">
        {products.map((p) => (
          <div className="product-card" key={p.id}>
            <img src={p.img} alt={p.name} />
            <h4>{p.name}</h4>
            <p className="price">{p.price.toLocaleString()} đ</p>

            <button onClick={() => addToCart(p)}>
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>

      {/* 🔔 TOAST PHẢI NẰM TRONG JSX */}
      <Toast show={showToast} message="Đã thêm vào giỏ hàng!" />
    </div>
  );
}

