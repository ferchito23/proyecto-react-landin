import React from 'react'
import { Image } from 'react-bootstrap'

const Slides = ({ src, alt }) => {
    return (
        <Image src={src} alt={alt} fluid />
    )
}
export default Slides;