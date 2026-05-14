import React from 'react'
import { useUser } from '../Hook/useUser'
import { User } from '../inteface/reqres'

interface Prop{
    prop: User
}

export const UserRow = ({prop}:Prop) => {
    //console.log(useUser());
    //let usurio = useUser();
    //src={`https://i.pravatar.cc/150?u=${prop.email}`}
    //console.log(prop);
    return (
        <tr>
            <td>
            <img

                src={`https://i.pravatar.cc/150?u=${prop.email}`}
                className="rounded-full w-14 p-2"
                alt="User Avatar "
             />
            </td>
            <td>{prop.first_name}</td>
            <td>{prop.email}</td>
        </tr>
    )
}
