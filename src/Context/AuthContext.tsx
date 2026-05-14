import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react"

enum StatusState{
    'checking'='checking',
    'authenticaded' = 'authenticaded',  
    'unauthenticaded' = 'unauthenticaded'
}

interface Usuario{
    nombre:String,
    correo:String
}

interface AuthState{
    status:StatusState,
    isChecking: boolean,
    isAuthenticaded:boolean,
    usuario?: Usuario,

    logout:()=>void,
    loginWithNameAndMail:(nombre:string, correo:string)=>void,
}

export const AuthContext = createContext({} as AuthState );
export const useAuthContext = ()=>useContext(AuthContext);
export const AuthProvider = ({children}:PropsWithChildren)=>{
    
    const [status, setStatus] = useState(StatusState.checking)
    const [usuario, setUsuario]= useState<Usuario>()

    useEffect(()=>{
        setTimeout(()=>{
            setStatus(StatusState.authenticaded)
        },2000)
    },[])

    const logout = ()=>{
        setUsuario(undefined)
        setStatus(StatusState.unauthenticaded)
    }

    const loginWithNameAndMail = (nombre:string, correo:string)=>{
        setStatus(StatusState.authenticaded)
        setUsuario({nombre:nombre, correo:correo})
    }

    return(
        <AuthContext.Provider
        value={{
            status:status,
            isChecking: status === 'checking',
            isAuthenticaded: status === 'authenticaded',
            usuario: usuario,

            logout: logout,
            loginWithNameAndMail: loginWithNameAndMail,
        }}>
        {children}
        </AuthContext.Provider>
    )
}