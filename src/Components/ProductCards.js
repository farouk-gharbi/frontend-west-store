import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import { Button } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { DeleteProduct } from '../Redux/Actions/ProductActions';
import './ProductCards.css';

const ProductCards = ({ product }) => {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  
  const user = useSelector((state) => state.UserReducer.user)
  const isAdmin = user?.role === 'admin'

  return (
    <>
      <Card className="product-card h-100 shadow-sm">
        <Link to={`/GetOneProduct/${product._id}`} className="product-image-link">
          <Card.Img variant="top" src={product.image} className="product-image" />
        </Link>

        
        <Card.Body className="d-flex flex-column">
          
          <Card.Title className="product-title">{product.name}</Card.Title>
          <Card.Subtitle className="product-price text-success fw-bold mb-3">
            {product.prix} DT
          </Card.Subtitle>

          
          <Card.Text className="product-description flex-grow-1 mb-3">
            {`${product.description.substring(0, 70)}...`}
          </Card.Text>

          
          <Button
            variant="link"
            size="sm"
            className="text-decoration-none p-0 mb-3 text-primary"
            onClick={() => navigate(`/GetOneProduct/${product._id}`)}
          >
            Show more
          </Button>

          {isAdmin && (
            <div className="button-group gap-2">
              <Link to={`/EditProduct/${product._id}`} className="flex-grow-1">
                <Button variant="primary" className="w-100 btn-sm">
                  Edit
                </Button>
              </Link>
              <Button 
                variant="danger" 
                className="flex-grow-1 btn-sm"
                onClick={() => setShowModal(true)}
              >
                Delete
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{product.name}</strong>?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={() => { 
              setShowModal(false)
              dispatch(DeleteProduct(product._id, navigate))
            }}
          >
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ProductCards
