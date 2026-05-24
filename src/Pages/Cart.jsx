import React from 'react'
import { Container, Button } from 'react-bootstrap'
import { useSelector, useDispatch } from 'react-redux'
import CartItem from '../components/CartItem'
import { useNavigate } from 'react-router-dom'

function Cart() {
    const cart = useSelector(state => state.cartReducer)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const cartItem = useSelector(state => state.cartReducer)
    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity
    }, 0)



    return (
        <div>
            <Container className='mt-5'>

                <h2 className='mb-4'>Cart</h2>

                {
                    cart.map(item => (
                        <CartItem item={item} />
                    ))
                }
                <h3>Total : ₹ {total}</h3>


                <Button
                    variant='success'
                    onClick={() => navigate('/bill')}
                >
                    Place Order
                </Button>
                
                {/* <Button
                    variant='success'
                    onClick={() => dispatch(clearCart())}
                >
                    Place Order
                </Button> */}

            </Container>

        </div>
    )
}

export default Cart