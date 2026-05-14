import { useAuthContext } from '../Context/AuthContext'

export const LoginPage = () => {
  
const {isChecking, isAuthenticaded, status, usuario, logout, loginWithNameAndMail} = useAuthContext();
console.log(isChecking)

if (isChecking){
  return <h1>Cargando pagina ...</h1>
}
return (
    <>
        <h1>Página de Login</h1>

        {isAuthenticaded?  
        (<>
           <h1>Bienvenido</h1>
           <pre>{JSON.stringify(usuario)}</pre>
           <button
           onClick={()=>logout()}
           className='bg-blue-500 p-2 text-white rounded-sm mt-2'
           >Salir</button>
        </>)
        :
        (<>
          <h1>Login</h1>
          <button
           onClick={()=> loginWithNameAndMail('cesar','cesar@gmail.com')}
           className='bg-blue-500 p-2 text-white rounded-sm mt-2'
           >Login</button>
        </>)
        }
    </>
  )
}
