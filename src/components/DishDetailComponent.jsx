import { useState } from 'react';
import { Breadcrumb, Button, Card, Form, ListGroup, Modal, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router';
import PencilComponent from './PencilComponent';
import { asset } from '../shared/asset';

const formatDate = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
});

function RenderDish({ dish }) {
  return (
    <Card>
      <Card.Img variant="top" src={asset(dish.image)} alt={dish.name} />
      <Card.Body>
        <Card.Title as="h3">{dish.name}</Card.Title>
        <Card.Text>{dish.description}</Card.Text>
      </Card.Body>
    </Card>
  );
}

function RenderComments({ comments }) {
  return (
    <div>
      <h4>Comments</h4>
      <ListGroup variant="flush">
        {comments.map((comment) => (
          <ListGroup.Item key={comment.id}>
            {comment.comment}
            <br />
            -- {comment.author}, {formatDate.format(new Date(comment.date))}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

const validateAuthor = (value) => {
  if (!value) return 'Required';
  if (value.length < 3) return 'Must be greater than 2 characters';
  if (value.length > 15) return 'Must be 15 characters or less';
  return '';
};

const emptyValues = { rating: '1', author: '', comment: '' };

function CommentForm() {
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState(emptyValues);
  const [touched, setTouched] = useState(false);
  const authorError = validateAuthor(values.author);

  const close = () => {
    setModal(false);
    setValues(emptyValues);
    setTouched(false);
  };

  const handleChange = ({ target }) =>
    setValues((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    if (authorError) return;
    alert('Current State is: ' + JSON.stringify(values));
    close();
  };

  return (
    <>
      <Button variant="outline-secondary" className="mt-3" onClick={() => setModal(true)}>
        <PencilComponent />
        <span className="ms-1">Submit Comment</span>
      </Button>
      <Modal show={modal} onHide={close} centered>
        <Modal.Header closeButton>
          <Modal.Title>Submit Comment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form noValidate onSubmit={handleSubmit}>
            <Form.Group as={Row} className="mb-3" controlId="rating">
              <Form.Label column md={2}>Rating</Form.Label>
              <Col md={10}>
                <Form.Select name="rating" value={values.rating} onChange={handleChange}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </Form.Select>
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3" controlId="author">
              <Form.Label column md={2}>Your Name</Form.Label>
              <Col md={10}>
                <Form.Control
                  name="author"
                  placeholder="Your Name"
                  value={values.author}
                  onChange={handleChange}
                  onBlur={() => setTouched(true)}
                />
                {touched && authorError && <div className="text-danger">{authorError}</div>}
              </Col>
            </Form.Group>
            <Form.Group as={Row} className="mb-3" controlId="comment">
              <Form.Label column md={2}>Comment</Form.Label>
              <Col md={10}>
                <Form.Control as="textarea" name="comment" rows={12} value={values.comment} onChange={handleChange} />
              </Col>
            </Form.Group>
            <Row>
              <Col md={{ span: 10, offset: 2 }}>
                <Button type="submit" variant="primary">Submit</Button>
              </Col>
            </Row>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

function DishDetail({ dish, comments }) {
  return (
    <div className="container">
      <div className="row">
        <Breadcrumb className="col-12">
          <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/menu' }}>Menu</Breadcrumb.Item>
          <Breadcrumb.Item active>{dish.name}</Breadcrumb.Item>
        </Breadcrumb>
      </div>
      <div className="row">
        <div className="col-12 col-md-5 m-1">
          <RenderDish dish={dish} />
        </div>
        <div className="col-12 col-md-5 m-1">
          <RenderComments comments={comments} />
          <CommentForm />
        </div>
      </div>
    </div>
  );
}

export default DishDetail;
