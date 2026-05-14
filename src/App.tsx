import { Contador } from './componentes/Contador';
import { LoginPage } from './componentes/LoginPage';
import { UserPage } from './componentes/UserPage';
import { AuthProvider } from './Context/AuthContext';

const App = () => {

  return (
    <AuthProvider>
      {/*<TiposBasicos/> */}  
      {/*<BasicFunction>/*/} 
      {/*<Contador/>*/}
      {/*<LoginPage/>*/}
      <UserPage />
    </AuthProvider>
  )
}

export default App;
