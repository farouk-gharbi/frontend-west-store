import { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { getAllUsers } from '../Redux/Actions/UserActions'
import UserCard from './UserCard'

const UsersList = () => {

  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getAllUsers())
  },[dispatch])

  const users = useSelector(state => state.UserReducer.users)
  
  return (
    <div className="cards-container">
      {
        users && users.map((el,i,t)=> <UserCard key={el._id} user={el}/>)
      }
    </div>
  )
}

export default UsersList
