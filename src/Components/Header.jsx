import React from 'react'
import { Navbar, Container, Badge } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
      const cart = useSelector(state => state.cartReducer)
  return (
    <div>
            <Navbar bg='dark' variant='dark' className='px-3'>
      <Container>

        <Navbar.Brand> Coffee Cafe  </Navbar.Brand>

        <Link to='/cart' className='btn text-white'>
          <i class="fa-solid fa-cart-arrow-down"></i> <Badge bg='dark'>{cart.length}</Badge>
        </Link>

      </Container>
    </Navbar>
    </div>
  )
}

export default Header