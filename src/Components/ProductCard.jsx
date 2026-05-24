import React, { useState } from 'react'
import { Card, Button, Form } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../Redux/slice/cartSlice'

function ProductCard({ item }) {

    const dispatch = useDispatch()

    const [sugar, setSugar] = useState("Medium")

    const cartItems = useSelector(state => state.cartReducer)

    const alreadyAdded = cartItems.some(
        cartItem =>
            cartItem.id === item.id &&
            cartItem.sugar === sugar
    )

    const handleAddToCart = () => {

        const productWithSugar = {
            ...item,
            sugar
        }

        dispatch(addToCart(productWithSugar))
    }

    return (

        <Card className='shadow p-2'>

            <Card.Img
                variant='top'
                src={item.image}
                style={{ height: '220px', objectFit: 'cover' }}
            />

            <Card.Body>

                <Card.Title>{item.name}</Card.Title>

                <h5>₹ {item.price}</h5>

                <Form.Select
                    className='mb-3'
                    value={sugar}
                    onChange={(e) => setSugar(e.target.value)}
                >
                    <option>No Sugar</option>
                    <option>Less Sugar</option>
                    <option>Medium</option>
                    <option>Extra Sugar</option>
                </Form.Select>

                <Button
                    variant={alreadyAdded ? 'secondary' : 'dark'}
                    disabled={alreadyAdded}
                    onClick={handleAddToCart}
                >
                    {alreadyAdded ? 'Added' : 'Add To Cart'}
                </Button>

            </Card.Body>

        </Card>
    )
}

export default ProductCard