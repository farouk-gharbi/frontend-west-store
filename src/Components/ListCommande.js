import { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import CardCommande from './CardCommande'
import { getallcommande } from '../Redux/Actions/Commande'




const ListCommande = () => {

  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(getallcommande())
  },[dispatch])

  const commendes = useSelector(state => state.CommandeReducer.commendes)
  
  return (
    <div className="cards-container">
      {
        commendes && commendes.map((el,i,t)=> <CardCommande key={el._id} el={el}/>)
      }
    </div>
  )
}

export default ListCommande
