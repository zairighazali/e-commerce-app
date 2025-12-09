import { Container, Row, Col } from 'react-bootstrap';
import Item from '../components/Item';

const items = [
  { id: 1, name: 'Beat Fit Pro', description: "It's a pen", price: 'RM10' },
  {
    id: 2,
    name: 'Macbook Pro 2012',
    description: "Old laptop",
    price: 'RM1200',
  },
  { id: 3, name: 'iPhone 2', description: 'Might be iPhone 3 Pro', price: 'RM30.50' },
];

export default function Home() {
  return (
    <Container>
      <Row>
        {items.map((item) => (
          <Col key={item.id} md={3}>
            <Item item={item} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
