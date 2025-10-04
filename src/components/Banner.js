import React from 'react'
import Container from 'react-bootstrap/Container'
import 'bootstrap/dist/css/bootstrap.min.css'

const Banner = ({ text, backgroundImage, height = '350px' }) => {
    return (
        <Container
            fluid
            style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover',
                height,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textShadow: '2px 2px 4px rgba(0,0,0,0.7)'
            }}
            
        >
            <h1>{text}</h1>
        </Container>
    )
}

export default Banner