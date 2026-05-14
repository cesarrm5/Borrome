import React from 'react'
import { UserRow } from './UserRow'
import { useUser } from '../Hook/useUser';

export const UserPage = () => {
    const {user, nextPage} = useUser();
    return (
        <>
            <h1> UserPage </h1>
            
            < table className='w-[300px] rounded-xl bg-blue-200'>
                <thead>
                    <tr>
                        <th>Avatar</th>
                        <th>Nombre</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {/* llamar a useUser*/ }
                   {
                    user.map((fila) => {
                        //console.log(fila);
                        return (
                            <UserRow key={fila.id} prop={fila}/>
                        );
                    })
                }
                </tbody>
            </table>

            <div className= "flex justify-between w-[300px] mt-2">
                <button className="bg-blue-500 text-white rounded-3xlx p-2 m-2">
                    Anteriores
                </button>
                <button 
                onClick={()=>{nextPage()}}
                className="bg-blue-500 text-white rounded-3xlx p-2 m-2">
                    Siguientes
                </button>
            </div>
        </>
    )
}
