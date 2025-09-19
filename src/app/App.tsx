import style from './styles/index.module.scss'
import Header from '../widgets/Header'
import VegetableList from '../widgets/VegetablesList'
import { useEffect } from 'react'
import { Card, Loader } from '../shared/ui'
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks'
import {
  fetchProducts,
  addToCart,
  type CartItem,
} from '../features/modal/modalSlice'
import type { Product } from '../shared/types'

export default function App() {
  const dispatch = useAppDispatch()
  const { items: products, cart, loading } = useAppSelector((s) => s.products)
  const cartItems: CartItem[] = cart

  const addSum = (product: Product, quantity: number) => {
    dispatch(addToCart({ product, quantity }))
  }

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  return (
    <div className={style.main}>
      <Header count={cartItems.length} />
      <VegetableList
        label="Catalog"
        children={
          <div className={style.flex}>
            {loading && <Loader />}
            {!loading &&
              products.map((p) => (
                <Card
                  key={p.id}
                  product={p}
                  quantityInCart={
                    cartItems.find((i) => i.id === p.id)?.quantity ?? 0
                  }
                  onAddToCart={addSum}
                />
              ))}
          </div>
        }
      />
    </div>
  )
}
