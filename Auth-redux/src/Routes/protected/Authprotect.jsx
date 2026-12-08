import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const Authprotect = () => {

    let {user} = useSelector((store)=> store.Users);
    console.log(user);
    
    if(!user){
      return <Navigate to={'/'}/>;
    }

  return (
    <Outlet/>
  )
}

export default Authprotect
