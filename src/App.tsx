import { useState } from "react"
import Navbar from "./components/Navbar"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"

export interface Product {
  id: number
  name: string
  price: number
}

function App() {
  const [cart, setCart] = useState<Product[]>([])
  const [showCart, setShowCart] = useState(false)

  const addToCart = (product: Product) => {
    setCart([...cart, product])
  }

  const clearCart = () => {
    setCart([])
    alert("Thanh toán thành công")
  }

  return (
    <>
      <Navbar onOpenCart={() => setShowCart(true)} />
      <ProductList onAdd={addToCart} />
      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onCheckout={clearCart}
        />
      )}
    </>
  )
}

export default App