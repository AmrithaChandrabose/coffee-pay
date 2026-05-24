import React from 'react'
import { clearCart } from '../Redux/slice/cartSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Button, Card, Table } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'


function Bill() {

    const cartItems = useSelector(state => state.cartReducer)
    const dispatch = useDispatch()
    const navigate=useNavigate()
    const grandTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )

    const handleFinishOrder = () => {
    alert("Bill Printed Successfully")
    dispatch(clearCart())
    navigate('/')
}
    return (
        <div>
            <div className='container mt-5'>

                <Card className='shadow p-4'>

                    <h2 className='text-center mb-4'>
                  Order Details
                    </h2>

                    <Table bordered hover>

                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Sugar</th>
                                <th>Qty</th>
                                <th>Price</th>
                            </tr>
                        </thead>

                        <tbody>

                            {
                                cartItems.map(item => (

                                    <tr key={item.id}>

                                        <td>{item.name}</td>

                                        <td>{item.sugar}</td>

                                        <td>{item.quantity}</td>

                                        <td>
                                            ₹ {item.price * item.quantity}
                                        </td>

                                    </tr>
                                ))
                            }

                        </tbody>

                    </Table>

                    <h4 className='text-end'>
                        Grand Total : ₹ {grandTotal}
                    </h4>

                    <div className='text-center mt-4'>

                       <Button
    variant='dark'
    onClick={handleFinishOrder}
>
    Print Bill
</Button>

                    </div>

                </Card>

            </div>
        </div>
    )
}

export default Bill