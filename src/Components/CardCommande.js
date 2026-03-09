import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import { Button } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { commandDelete, acceptCommande } from '../Redux/Actions/Commande';

const CardCommande = ({ el }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showAcceptModal, setShowAcceptModal] = useState(false);

  return (
    <div className="cards-product" style={{ marginBottom: 16 }}>
      <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title>
            Order by {el?.owner?.name }
          </Card.Title>
          {el?.status === 'Accepted' && (
            <div style={{ color: 'green', fontWeight: 600, marginBottom: 8 }}>
              Votre commande est acceptée
            </div>
          )}
          <Card.Text>
            {el?.items && el.items.length > 0 ? (
              el.items.map((item) => (
                <div key={item._id || item.product?._id}>
                  {item?.product?.name} x {item?.quantity} ({item?.price} DT)
                </div>
              ))
            ) : (
              <em>No items</em>
            )}
          </Card.Text>
          <Card.Footer className="text-muted">
            Total: {el?.totalPrice?.toFixed(2)} DT
          </Card.Footer>
          {el?.status !== 'Accepted' && (
            <Button variant='success' onClick={() => setShowAcceptModal(true)} style={{ marginRight: '8px' }}>Accepter</Button>
          )}
          <Button variant='danger' onClick={() => setShowModal(true)} className='de'>Delete</Button>
        </Card.Body>
      </Card>

       <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Commande</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this commande?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => { setShowModal(false); dispatch(commandDelete(el._id, navigate))}}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showAcceptModal} onHide={() => setShowAcceptModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Accept Commande</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to accept this commande? A confirmation email will be sent to {el?.owner?.email}.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAcceptModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={() => { setShowAcceptModal(false); dispatch(acceptCommande(el._id, navigate))}}>
            Accept
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CardCommande;
