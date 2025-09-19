import { Logo, Button, Pusher } from '../../shared/ui'
import style from './index.module.scss'
import { BasketSvg } from '../../shared/assets/'
import { useState, useEffect } from 'react'
import { Modal } from '../../shared/ui'
import { useAppSelector, useAppDispatch } from '../../hooks/useReduxHooks'
import { changeQuantity, type CartItem } from '../../features/modal/modalSlice'

interface PropsType {
  count: number
}

export default function Header({ count }: PropsType) {
  const dispatch = useAppDispatch()
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const cartItems: CartItem[] = useAppSelector((s) => s.products.cart)
  const [sum, setSum] = useState<number>(0)

  const increaseQuantity = (id: number, delta: number) => {
    dispatch(changeQuantity({ id, delta }))
  }

  useEffect(() => {
    const total = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    )
    setSum(total)
  }, [cartItems])

  return (
    <div className={style.header}>
      <Logo />
      <Button
        count={count}
        className="whiteCrug"
        label={'Cart'}
        icon={<BasketSvg />}
        onClick={() => setIsModalOpen(true)}
      />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <ul className={style.blockBasket}>
          {cartItems.map((item) => (
            <li key={item.id}>
              <img src={item.product.image} alt={item.product.name} />
              <div>
                <p>{item.product.name}</p>
                <div className={style.flex}>
                  <p>$ {item.product.price}</p>
                  <Pusher
                    count={item.quantity}
                    onClickMin={() =>
                      item.quantity > 1 && increaseQuantity(item.id, -1)
                    }
                    onClickPlus={() => increaseQuantity(item.id, 1)}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className={style.footer}>
          <h2>Total</h2>
          <p>$ {sum}</p>
        </div>
      </Modal>
    </div>
  )
}
