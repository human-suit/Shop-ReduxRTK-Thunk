import style from './styles/index.module.scss'
import Header from '../widgets/Header'
import VegetableList from '../widgets/VegetablesList'
import { useEffect, useState } from 'react'
import { Card, Loader } from '../shared/ui'
import type { Product } from '../shared/types'
import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks'
import { fetchProducts } from '../features/modal/modalSlice'

type CartItem = {
  id: number
  product: Product
  quantity: number
}

function App() {
  const [byeProd, setArr] = useState<CartItem[]>([])
  const { items: products, loading } = useAppSelector((state) => state.products)
  const dispatch = useAppDispatch()

  const addSum = (id: number, newItem: Product, kol: number) => {
    const index = byeProd.findIndex((item) => item.id === id)

    if (index !== -1) {
      const updatedArr = byeProd.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + kol } : item
      )
      setArr(updatedArr)
    } else {
      const updatedArr = [
        ...byeProd,
        { id: id, product: newItem, quantity: kol },
      ]
      setArr(updatedArr)
    }
  }

  useEffect(() => {
    dispatch(fetchProducts())

    fetchProducts()
  }, [dispatch])

  return (
    <div className={style.main}>
      <Header count={byeProd.length} arrBye={byeProd} setArr={setArr} />

      <VegetableList
        label="Catalog"
        children={
          <div className={style.flex}>
            {loading && <Loader />}
            {!loading &&
              products.map((product) => (
                <Card product={product} key={product.id} setSum={addSum} />
              ))}
          </div>
        }
      />
    </div>
  )
}

export default App
