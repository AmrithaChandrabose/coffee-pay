import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import ProductCard from '../Components/ProductCard'
import { useSelector } from 'react-redux'


function Home() {
     const products = useSelector((state) => state.productReducer.product)
     console.log("products",products);
     
  return (
    <div>
         <Container className='mt-5'>

     <Row>

        {
          products.map(item => (
            <Col md={3} className='mb-4'>
              <ProductCard item={item} />
            </Col>
          ))
        }
      </Row> 
    </Container>
    </div>
  )
}

export default Home