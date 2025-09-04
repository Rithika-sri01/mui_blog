import { Box, Button, Container, TextField, Typography } from '@mui/material'
import React from 'react'

const Formmui = () => {
  return (
    <Container maxWidth='md' sx={{mt: 4}}>
        <Typography variant='h4'>
            Contact Form
        </Typography>
        <Box sx={{display : 'flex', flexDirection: 'column',gap:'2'}}>
            <TextField label='Name' variant='outlined' />
            <TextField label='Email' variant='outlined' />
            <TextField label='Message' variant='outlined' />

            <Button variant='contained' color='inherit'> Send</Button>
        </Box>
    </Container>
  )
}

export default Formmui
