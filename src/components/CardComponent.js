import Card from 'react-bootstrap/Card';

function CardComponent({ title, text, imageSrc, imageAlt = 'Card image', width = '18rem', height = '100%' }) {
  return (
    <Card style={{ width }}>
      {imageSrc && <Card.Img variant="top" src={imageSrc} alt={imageAlt} style={{ height }} />}
      <Card.Body>
        {title && <Card.Title>{title}</Card.Title>}
        {text && <Card.Text>{text}</Card.Text>}
      </Card.Body>
    </Card>
  );
}

export default CardComponent;