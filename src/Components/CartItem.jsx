import React from 'react'
import { Button } from 'react-bootstrap'
import { useDispatch } from 'react-redux'
import { decrementQty, incrementQty, removeItem } from '../Redux/slice/cartSlice'


function CartItem({item}) {
     const dispatch = useDispatch()

  return (
    <div>
         <div className='border rounded p-3 mb-3 d-flex justify-content-between align-items-center'>

      <div>
        <h5>{item.name}</h5>
        <p>₹ {item.price}</p>
      </div>

      <div>

        <Button
          variant='dark'
          onClick={() => dispatch(decrementQty(item.id))}
        >
          -
        </Button>

        <span className='mx-3'>{item.quantity}</span>

        <Button
          variant='dark'
          onClick={() => dispatch(incrementQty(item.id))}
        >
          +
        </Button>

      </div>

      <div>
        <h5>₹ {item.price * item.quantity}</h5>
      </div>

      <Button
        variant='danger'
        onClick={() => dispatch(removeItem(item.id))}
      >
        Remove
      </Button>

    </div>
    </div>
  )
}

export default CartItem