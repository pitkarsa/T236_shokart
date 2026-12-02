import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { ThemeContext } from './ThemeContext';

export default function Login() {

   // context code
    // const myContext = useContext(ThemeContext);
    // console.log(myContext);  // {theme:'dark'}

    // destructuring the context
   const { theme } = useContext(ThemeContext);
   console.log(theme); // dark
   
    // end of context


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  function doLogin(){
    event.preventDefault(); // stop the reloading of form
    const loginData = {email, password};
    console.log(loginData);  
    // send api request - fetch
    // if fetch is resolved, response --> jwtToken  
    // 
    localStorage.setItem("token","recived jwt token-from server");
    localStorage.setItem("roles","ROLE_USER,ROLE_ADMIN");
    window.location.href="/";
    //-- if not received , then error handling
    // if not received, login unsuccessful
    // localstorage 
    // decode the token to get - id, username, roles, email
    // localstorage 
    // home page
    
  }

  function updateEmail(){
    // console.log(event);
    setEmail(event.target.value);
  }
  
  console.log("login comp rendered..."+theme);
  
  return (
    <div className='col-4 mx-auto my-3 border rounded shadow p-3'>
      <form>
        <h3>Login</h3>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" 
          onChange={updateEmail} name="email" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control"
          onChange={() => setPassword(event.target.value)} name="password" />
        </div>
        <button type="submit" className="btn btn-primary"
        onClick={doLogin}>Login</button> Not a user? Click <NavLink to={"/register"}>here</NavLink> to Sign-Up
      </form>
    </div>
  )
}
