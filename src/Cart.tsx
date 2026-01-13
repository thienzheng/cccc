import axios from "axios";
import { useEffect, useState } from "react";
import "./Cart.css";

export default function Cart() {
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const [cart, setCart] = useState<any[]>([]);

  const loadCart = async () => {
    const res = await axios.get("http://localhost:3001/cart");
    setCart(res.data);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCart();
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const checkout = async () => {
    for (const item of cart) {
      await axios.delete(`http://localhost:3001/cart/${item.id}`);
    }

    setCart([]);
    alert("🎉 Thanh toán thành công!");
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h2>Giỏ hàng của bạn</h2>

        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <span>{item.name}</span>
            <span>{item.price.toLocaleString()} đ</span>
          </div>
        ))}

        <div className="cart-total">
          <span>Tổng thanh toán</span>
          <span className="total-price">
            {total.toLocaleString()} đ
          </span>
        </div>

        <button
          className="checkout-btn"
          onClick={checkout}
          disabled={cart.length === 0}
        >
          Thanh toán
        </button>
      </div>
    </div>
  );
}
