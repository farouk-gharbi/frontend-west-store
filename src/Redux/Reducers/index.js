import {combineReducers} from 'redux'
import UserReducer from './UserReducer'
import ErrorReducer from './ErrorReducer'
import ProductReducer from './ProductReducer'
import PanierReducer from './PanierReducer'
import CommandeReducer from './CommandReducer'


const rootReducer = combineReducers({UserReducer, ErrorReducer, ProductReducer, PanierReducer, CommandeReducer})



export default rootReducer

