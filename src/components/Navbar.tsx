interface Props {
  onOpenCart: () => void
}

export default function Navbar({ onOpenCart }: Props) {
  return (
    <nav>
      <h2>Shop Basic</h2>
      <button onClick={onOpenCart}>Giỏ hàng</button>
    </nav>
  )
}