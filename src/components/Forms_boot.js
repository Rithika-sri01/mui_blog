import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Container, Form } from 'react-bootstrap';


const Formsboot = () => {
  return (
    <Container className='mt-4' style={{maxWidth:'500px'}}>
        <h3>Contact Form</h3>
        <Form>
            <Form.Group className='mb-3' style={{maxWidth:'500px'}}>
                <Form.Label>Name</Form.Label>
                <Form.Control type='text' placeholder='Enter your name'></Form.Control>
            </Form.Group>
              <Form.Group className='mb-3' style={{maxWidth:'500px'}}>
                <Form.Label>Phone</Form.Label>
                <Form.Control type='number' placeholder='Enter your phone number'></Form.Control>
            </Form.Group>
             <Form.Group className='mb-3' style={{maxWidth:'500px'}}>
                <Form.Label>Address</Form.Label>
                <Form.Control as='textarea'rows={4} placeholder='Address'></Form.Control>
            </Form.Group>




            <Button type='submit' variant='primary'>Send</Button>
        </Form>
    </Container>
  )
}

export default Formsboot
