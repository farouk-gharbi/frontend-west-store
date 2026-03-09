import { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CardsPanier from './CardsPanier'
import { GetUserPanier, deletePanier } from '../Redux/Actions/PanierAction'
import { Button } from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal'
import { addCommande } from '../Redux/Actions/Commande'
import { useNavigate } from 'react-router-dom'
import { currentUser } from '../Redux/Actions/UserActions'



const ListPanier = () => {

  const dispatch = useDispatch()

  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  useEffect(()=>{
    dispatch(GetUserPanier())
    dispatch(currentUser())
  },[dispatch])

  const panier = useSelector(state => state.PanierReducer.panier)
  const user = useSelector(state => state.UserReducer.user)
  

  const calculateTotalPrice = () => {
    if (!panier || panier.length === 0) return 0
    return panier.reduce((total, item) => {
      const itemPrice = (item.price || 0)
      return total + itemPrice
    }, 0)
  }

  const totalPrice = calculateTotalPrice()
  
  return (
    <div className="list-container">
      {panier && panier.length > 0 ? (
        <>
          {panier.map((el, i) => <CardsPanier key={i} item={el} />)}
          <div className="total-price-section">
            <div className="total-price-label">Total Price (All Items)</div>
            <div className="total-price-amount">{totalPrice.toFixed(2)} DT</div>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <Button onClick={()=> setShowModal(true)}
              variant="danger"
              style={{ flex: 1 }}
            >
              Delete All
            </Button>
           <Button onClick={()=> {dispatch(addCommande(navigate))}}
            variant="success"
            style={{ flex: 1 }}
          >
            Commande
          </Button>
          </div>
        </>
      ) : (
        <div className="empty-state">Your cart is empty</div>
      )}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
      >
        <Modal.Header
          closeButton
          style={{
            background:
              'linear-gradient(90deg, #5b6be6, #7c5ac1)',
            color: 'white',
            border: 'none'
          }}
        >
          <Modal.Title>
            Delete All Items
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to remove all items from your cart?
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => setShowModal(false)}>
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={() => {
              setShowModal(false)
              dispatch(deletePanier(user?._id, navigate))
            }}>
            Delete All
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default ListPanier
