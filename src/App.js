import { Route, Routes } from 'react-router-dom';
import './App.css';
import NavAuth from './Components/NavAuth';
import Home from './Components/Home';
import Register from './Components/Register';
import Login from './Components/Login';
import Profil from './Components/Profil';
import PrivateRoute from './Components/PrivateRoute';
import Error from './Components/Error';
import EditUser from './Components/EditUser';
import UsersList from './Components/UsersList';
import ProductList from './Components/ProductList';
import AddProduct from './Components/AddProduct';
import EditProduct from './Components/EditProduct';
import GetOneProduct from './Components/GetOneProduct';
import ListPanier from './Components/ListPanier';
import ListCommande from './Components/ListCommande';
import UserCommande from './Components/UserCommande';



function App() {
  return (
    <div>
      <NavAuth/>
      <Error/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Profil' element={<PrivateRoute><Profil/></PrivateRoute>}/>
        <Route path='/EditUser/:id' element={<EditUser/>}/>
        <Route path='/UserList' element={<UsersList/>}/>
        <Route path='/productList' element={<ProductList/>}/>
        <Route path='/AddProduct' element={<AddProduct/>}/>
        <Route path='/EditProduct/:id' element={<EditProduct/>}/>
        <Route path='/GetOneProduct/:id' element={<GetOneProduct/>}/>
        <Route path='/ListPanier' element={<PrivateRoute><ListPanier/></PrivateRoute>}/>
        <Route path='/ListCommande' element={<ListCommande/>}/>
        <Route path='/UserCommande' element={<PrivateRoute><UserCommande/></PrivateRoute>}/>

      </Routes>
    </div>
  );
}

export default App;
