import style from './index.module.scss'
import type { Product } from '../../../shared/types'
import { Button, Pusher } from '../'
import { useEffect, useState } from 'react'

interface CardProps {
  product: Product
  quantityInCart: number
  onAddToCart: (product: Product, quantity: number) => void
}

export default function Card({
  product,
  quantityInCart,
  onAddToCart,
}: CardProps) {
  const [localQty, setLocalQty] = useState(1)

  useEffect(() => {
    if (quantityInCart > 0) {
      setLocalQty(quantityInCart)
    }
  }, [quantityInCart])

  return (
    <div className={style.main}>
      <img src={product.image} alt={product.name} />
      <div className={style.row}>
        <h3>{product.name}</h3>
        <Pusher
          count={localQty}
          onClickPlus={() => setLocalQty(localQty + 1)}
          onClickMin={() => localQty > 1 && setLocalQty(localQty - 1)}
        />
      </div>
      <div className={style.row}>
        <p>$ {product.price}</p>
        <Button
          label="Add to Cart"
          className="butGreen"
          onClick={() => onAddToCart(product, localQty)}
        />
      </div>
    </div>
  )
}
