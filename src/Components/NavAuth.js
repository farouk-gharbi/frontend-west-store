import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Link, useNavigate} from 'react-router-dom'
import {useDispatch, useSelector} from 'react-redux'
import { logout } from '../Redux/Actions/UserActions';

const NavAuth = () => {

  const token = localStorage.getItem('token')
  const user = useSelector(state=> state.UserReducer.user)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  return (
    <Navbar bg="primary" data-bs-theme="dark" className="custom-navbar">
        <Container>
          <Navbar.Brand as={Link} to='/'>West store</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to='/' >Home</Nav.Link>
            <Nav.Link as={Link} to='/productList' >Products</Nav.Link>
            {
              token && user ?

              <>
                <Nav.Link as={Link} to='/Profil' >Profil</Nav.Link>
                
                {
                  user.role === "admin" &&

                  <>
                   <Nav.Link as={Link} to='/UserList' >Get Users</Nav.Link>                
                  <Nav.Link as={Link} to='/ListCommande' >clients orders</Nav.Link>
                  <Nav.Link as={Link} to='/AddProduct' >AddProduct</Nav.Link>
                </>
                }
               

                <Nav.Link as={Link} to='/ListPanier' >My Panier</Nav.Link>
                <Nav.Link as={Link} to='/UserCommande' >My Order</Nav.Link>
                <Nav.Link onClick={()=>{dispatch(logout()); navigate('/')}}>Logout</Nav.Link>
              </>
              :
              <>
                <Nav.Link as={Link} to='/Register' >Register</Nav.Link>
                <Nav.Link as={Link} to='/Login' >Login</Nav.Link>
              </>
            }
          </Nav>
        </Container>
      </Navbar>
  )
}

export default NavAuth