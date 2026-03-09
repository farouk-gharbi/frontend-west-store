import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { GetOneProduct, UpdateProduct } from '../Redux/Actions/ProductActions';

const EditProduct = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

    useEffect(() => {
      dispatch(GetOneProduct(id))
    }, [])

  const editproduct = useSelector((state) => state.ProductReducer.editproduct)

  const [name, setName] = useState(editproduct.name)
  const [image, setImage] = useState(editproduct.image)
  const [prix, setPrix] = useState(editproduct.prix)
  const [description, setDescription] = useState(editproduct.description)

  useEffect(() => {
   
      setName(editproduct.name) 
      setImage(editproduct.image )
      setPrix(editproduct.prix)
      setDescription(editproduct.description)

    }
  , [editproduct])
 
  return (
    
       
        
   <Form className='form'>
         <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control value={image}  onChange={(e)=> setImage(e.target.value)} type="text" placeholder="Enter Image" />       
      </Form.Group>


      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control value={name} onChange={(e)=> setName(e.target.value)} type="text" placeholder="Enter Name" />       
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Prix</Form.Label>
        <Form.Control value={prix} onChange={(e)=> setPrix(e.target.value)} type="number" placeholder="Enter Prix" />       
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label> Description</Form.Label>
        <Form.Control value={description} onChange={(e)=> setDescription(e.target.value)} type="text" placeholder="Enter Description" />       
      </Form.Group>

        <Button onClick={(e)=>{ e.preventDefault();dispatch(UpdateProduct(id,{image,name,prix,description}, navigate))}} variant="primary" type="submit">
        Submit
        </Button>
    </Form>
    )
}

    

export default EditProduct