import React, { useEffect, useState } from 'react'
import { User } from '../inteface/reqres';
import { loadUserAction } from '../actions/loadUserAction';

export const useUser = () => {

  const [user, setUser] = useState<User[]>([]);
  const [currentPage, setCurrentPage] = useState(2) //cabio
  useEffect(()=>{
    loadUserAction(1).then((e)=>{setUser(e)})
  },[])
  const nextPage = async()=>{ //añadimos esta función
    setCurrentPage(currentPage + 1);
    const newUsers = await loadUserAction(currentPage)
    setUser(newUsers)
    console.log(`pagina Actual ${currentPage}`)
    console.log(newUsers)
  }
  
  return {
    user,
    nextPage, //anadio
  };
}
