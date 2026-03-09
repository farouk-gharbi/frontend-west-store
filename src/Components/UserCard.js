import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import {Button} from 'react-bootstrap'
import Modal from 'react-bootstrap/Modal';
import { Link, useNavigate } from 'react-router-dom';
import {useDispatch} from 'react-redux'
import { deleteUsers } from '../Redux/Actions/UserActions';

const UserCard = ({user}) => {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  
  return (
    <div className="user-card">
      <Card style={{ width: '18rem' }}>
        <Card.Body>
          <Card.Title><h5>{user.firstname} {user.lastname}</h5></Card.Title>
          <Card.Subtitle className="mb-2 text-muted"> <h1>{user.name}</h1></Card.Subtitle>
          <Card.Text>
           <h5>{user.email}</h5> 
          </Card.Text>
          <Link to={`/EditUser/${user._id}`}><Button className='ed' >Edit</Button></Link> 
          <Button variant='danger' onClick={() => setShowModal(true)} className='de' >Delete</Button>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this user?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => {
            setShowModal(false)
            dispatch(deleteUsers(user._id, navigate))
          }}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  )
}

export default UserCard
