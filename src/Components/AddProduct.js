import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useDispatch} from 'react-redux'
import {useNavigate} from 'react-router-dom'
import { addProduct } from '../Redux/Actions/ProductActions';
const AddProduct = () => {
  const [image,setImage]= useState('')
  const [name, setName] = useState('')
  const [prix, setPrix] = useState(0)
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('Laptop Gaming')

  const dispatch = useDispatch()

  const navigate = useNavigate()
  return (
     <Form className='form'>
         <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control onChange={(e)=> setImage(e.target.value)} type="text" placeholder="Enter Image" />       
      </Form.Group>


      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control onChange={(e)=> setName(e.target.value)} type="text" placeholder="Enter Name" />       
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Prix</Form.Label>
        <Form.Control onChange={(e)=> setPrix(e.target.value)} type="number" placeholder="Enter Prix" />       
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label> Description</Form.Label>
        <Form.Control onChange={(e)=> setDescription(e.target.value)} type="text" placeholder="Enter Description" />       
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Category</Form.Label>
        <Form.Select onChange={(e)=> setCategory(e.target.value)} value={category}>
          <option value="Laptop Gaming">Laptop Gaming</option>
          <option value="Desktop Gaming">Desktop Gaming</option>
          <option value="Accessories">Accessories</option>
        </Form.Select>       
      </Form.Group>

      <Button onClick={(e)=>{ e.preventDefault();dispatch(addProduct({image,name,prix,description,category}, navigate))}} variant="primary" type="submit">
        Submit
      </Button>
    </Form>
  )
}

export default AddProduct