import { CURRENTUSER, FAIL, LOGIN, LOGOUT, REGISTER, GETALLUSERS, GETONEUSER, UPDATEUSER } from "../ActionsTypes/UserTypes"

const initialState = {
    user : {},
    edituser : {},
    errors : []
}

const UserReducer=(state = initialState, action)=>{
    switch (action.type) {

        case FAIL : return {...state, errors : action.payload}

        case GETALLUSERS : return {...state, users : action.payload}

        case REGISTER : 
        localStorage.setItem("token", action.payload.token)
        return {...state, user : action.payload.account, errors : []}

        case LOGIN : 
        localStorage.setItem("token", action.payload.token)
        return {...state, user : action.payload.found, errors : []}

        case CURRENTUSER : return {...state, user : action.payload}

        case GETONEUSER : return {...state, edituser : action.payload}

        case UPDATEUSER : return {...state}

        case LOGOUT : 
        localStorage.removeItem('token')
        return {...state, user : {}, errors : []}

        default: return state
    }
}

export default UserReducer