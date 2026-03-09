import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { GetOneUser, UpdateUser } from '../Redux/Actions/UserActions';

const EditUser = () => {
  const { id } = useParams()

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
     dispatch(GetOneUser(id))
  }, [dispatch , id])

  const edituser = useSelector((state) => state.UserReducer.edituser)

  const [name, setName] = useState(edituser.name)
  const [email, setEmail] = useState(edituser.email)

  useEffect(() => {
   
      setName(edituser.name) 
      setEmail(edituser.email )
    }
  , [edituser])
 
  return (
    <Form className='form'>
      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder="Update name" />       
      </Form.Group>


      <Form.Group className="mb-3">
        <Form.Label>Email address</Form.Label>
        <Form.Control value={email} onChange={(e)=> setEmail(e.target.value)} type="email" placeholder="Update email" />       
      </Form.Group>

      <Button onClick={(e)=>{e.preventDefault(); dispatch(UpdateUser(id, {name,email}, navigate))}} variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default EditUser