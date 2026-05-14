import React from 'react'
import axios from 'axios'
import { UserListRespose } from '../inteface/reqres';

export const loadUserAction = async (page:number) => {
    try {
        const {data} = await axios.get<UserListRespose>(`https://reqres.in/api/users?page=${page}`,{
            headers:{
                'x-api-key':"reqres_6ccc386b38d842f8a71b9af6a71ec8c3"
            },
            params:{
                page:page,
            }
        })
        return data.data;
    } catch (error) {
       console.log(error);
       return []; 
    }
}
