import { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { deleteOnePanier, updatePanier } from '../Redux/Actions/PanierAction'
import { currentUser } from '../Redux/Actions/UserActions'

const CardsPanier = ({ item }) => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    dispatch(currentUser())
  }, [dispatch])

  const user = useSelector(state => state.UserReducer.user)

  const [showModal, setShowModal] = useState(false)

  const [quantity, setQuantity] = useState(Number(item.quantity))

  const totalPrice = quantity * item?.product?.prix

  return (
    <>
      <div className="panier-card">

        <div className="panier-item">
          <div>
            <h5 style={{ margin: 0, fontWeight: 600 }}>
              {item?.product?.name}
            </h5>

            <p style={{color: '#6b54a0',fontWeight: 600,margin: '4px 0 0 0'}}>
              {item?.product?.prix} DT
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '12px', color: '#999', margin: 0 }}>
              Total Price
            </p>

            <strong style={{ color: '#667eea', fontSize: '18px' }}>
              {totalPrice.toFixed(2)} DT
            </strong>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
          <label
            htmlFor={`qty-${item?.product?._id}`}
            style={{ fontWeight: 500 }}
          >
            Qty:
          </label>

         
          <input id={`qty-${item?.product?._id}`} type="number" min="1" className="quantity-input" value={quantity} onChange={(e) =>setQuantity(Number(e.target.value))}/>

          <Button
            variant="primary"
            style={{ marginLeft: 'auto', flex: 1 }}
            onClick={() =>
              dispatch(
                updatePanier(
                  user?._id,
                  {
                    quantity,
                    price: totalPrice,
                    product: item.product._id,
                    local: "upp"
                  },
                  navigate
                )
              )
            }
          >
            Update
          </Button>

         
          <Button
            variant="danger"
            style={{ flex: 1 }}
            onClick={() => setShowModal(true)}
          >
            Remove
          </Button>

          
         
        </div>
      </div>

   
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
            Remove from cart
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to remove
          <strong> {item?.product?.name} </strong>
          from your cart?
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
              dispatch(deleteOnePanier(user?._id, item.product._id, navigate))
            }}>
            Remove
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default CardsPanier