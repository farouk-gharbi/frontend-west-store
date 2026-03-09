import { CURRENTUSER,  FAIL, LOGIN, LOGOUT, REGISTER, GETALLUSERS } from "../ActionsTypes/UserTypes"
import { GETONEUSER, UPDATEUSER } from "../ActionsTypes/UserTypes"
import axios from 'axios'
import { handleError } from "./ErrorActions"

const API_URL = process.env.REACT_APP_API_URL

export const register=(cordUser, navigate)=>async(dispatch)=>{
    try {
        const res = await axios.post(`${API_URL}/api/user/SignUp`, cordUser)
        
        dispatch(
            {
                type : REGISTER,
                payload : res.data
            }
        )
        navigate('/Profil')
    } catch (error) {

        error.response.data.errors.forEach(element => {
            dispatch(handleError(element.msg))
        });
    }
}
export const login=(cordUser, navigate)=>async(dispatch)=>{
    try {
        const res = await axios.post(`${API_URL}/api/user/SignIn`, cordUser)

        dispatch(
            {
                type : LOGIN,
                payload : res.data
            }
        )

        navigate('/Profil')

    } catch (error) {
       
        error.response.data.errors.forEach(element => {
            dispatch(handleError(element.msg))
        });
    }
}

export const deleteUser=(id, navigate)=>async(dispatch)=>{
    try {
        await axios.delete(`${API_URL}/api/user/DeleteUser/${id}`)
        dispatch(logout())
        navigate('/')
    } catch (error) {
        console.log(error)
    }
}
export const deleteUsers=(id, navigate)=>async(dispatch)=>{
    try {
        await axios.delete(`${API_URL}/api/user/DeleteUser/${id}`)
        dispatch(getAllUsers())
        navigate('/UserList')
    } catch (error) {
        console.log(error)
    }
}

export const currentUser=()=>async(dispatch)=>{
    try {

        const config = {
            headers : {
                authorized : localStorage.getItem('token')
            }
        }

        const res = await axios.get(`${API_URL}/api/user/CurrentUser`, config)

        dispatch(
            {
                type : CURRENTUSER,
                payload : res.data
            }
        )
    } catch (error) {
        dispatch(
            {
                type : FAIL,
                payload : error.response.data.errors
            }
        )
    }
}

export const getAllUsers=()=>async(dispatch)=>{
    try {
        const res = await axios.get(`${API_URL}/api/user/GetAllUsers`)
        dispatch(
            {
                type : GETALLUSERS,
                payload : res.data.users
            }
        )
    } catch (error) {
        dispatch(
            {
                type : FAIL,
                payload : error.response.data.errors 
            }
        )
    }
}

export const logout=()=>{
    return(
        {
            type : LOGOUT
        }
    )
}

export const GetOneUser=(id)=>async(dispatch)=>{
    try {
        const config = {
            headers: {
                authorized: localStorage.getItem('token')
            }
        }
        const res = await axios.get(`${API_URL}/api/user/GetOneUser/${id}`, config)
        dispatch({
            type: GETONEUSER,
             payload: res.data.found
            })
    } catch (error) {
        dispatch({
            type : FAIL,
            payload : error.response.data.errors
        })
    }
}

export const UpdateUser=(id, newUser, navigate)=>async(dispatch)=>{
    try {
        
        const res = await axios.put(`${API_URL}/api/user/UpdateUser/${id}`,  newUser)
            dispatch(getAllUsers())
        navigate('/UserList')
    } catch (error) {
        dispatch({
            type : FAIL,
            payload : error.response.data.errors
        })
    }
}

