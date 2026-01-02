import type { Product } from "../App"

interface Props {
  cart: Product[]
  onClose: () => void
  onCheckout: () => void
}

export default function Cart({ cart, onClose, onCheckout }: Props) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div>
      <h3>Giỏ hàng của bạn</h3>

      {cart.map((item, index) => (
        <p key={index}>
          {item.name} - {item.price.toLocaleString()} đ
        </p>
      ))}

      <h4>Tổng tiền: {total.toLocaleString()} đ</h4>

      <button onClick={onCheckout}>Thanh toán</button>
      <button onClick={onClose}>Đóng</button>
    </div>
  )
}