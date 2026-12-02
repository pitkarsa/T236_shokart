import React, { useContext } from 'react'
import {NavLink} from 'react-router-dom'
import { ThemeContext } from './ThemeContext';
import './Navbar.css'

export default function Navbar() {

  // context code
  const myContext = useContext(ThemeContext);
  console.log(myContext); // {}
  
  function updateTheme(){
    const newTheme = myContext.theme === 'dark'? 'light':'dark';
    myContext.setTheme(newTheme);
  }

  // first way - using style json 
  // const myStyle = myContext.theme === 'light' ?
  // { color:"black", backgroundColor:"white"} :
  // { color:"white", backgroundColor:"black"} ;
  // end of context

  const token = localStorage.getItem("token");
  const roles = localStorage.getItem("roles");

  function doLogout(){
    localStorage.clear();
    alert("Logged out successfully!!");
    window.location.href="/"; // to relaod entire page
  }

  console.log("rendering navbar.."+myContext.theme);
  
  return (
    <nav 
    // second way, using css file and dynamically setting the classname and data-bs-theme
    className={myContext.theme === 'light' ?
      "navbar navbar-expand-lg light-theme" :
      "navbar navbar-expand-lg dark-theme" }
      data-bs-theme={myContext.theme }
       onClick={updateTheme}
          // first way
          // style={{ backgroundColor:"#650259"}}         className = "navbar navbar-expand-lg" data-bs-theme="dark"
          // style= {myStyle}
          >
            <div className="container-fluid">
              {/* <a className="navbar-brand" href="/">ShopKart_6</a> */}
              <NavLink className="navbar-brand" 
              to={"/"}>ShopKart_6</NavLink>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                  <li className="nav-item">
                    {/* <a className="nav-link active" aria-current="page" href="/">Home</a> */}
                    <NavLink className="nav-link "  to={"/"}>Home</NavLink>
                  </li>
                  
                  {
                    !token && 
                    <>
                      <li className="nav-item">
                        {/* <a className="nav-link" href="/login">Login</a> */}
                        <NavLink className="nav-link" to={"/login"}>Login</NavLink>
                      </li>
                      <li className="nav-item">
                        {/* <a className="nav-link" 
                        href="/register">Register</a> */}
                        <NavLink className="nav-link" 
                        to={"/register"}>Register</NavLink>
                      </li>
                    </>
                  }
                  {
                    token &&
                    <li className="nav-item">
                    {/* <a className="nav-link" href="/login">Login</a> */}
                    <button className="nav-link" onClick={doLogout}>Logout</button>
                    </li>                  
                  }
                  {
                    roles?.includes("USER") && 
                    <>
                      <li className="nav-item">
                        <NavLink className="nav-link" >My Cart</NavLink>
                      </li> 
                      <li className="nav-item">
                        <NavLink className="nav-link" >My Orders</NavLink>
                      </li> 
                      <li className="nav-item">
                        <NavLink className="nav-link" >Edit Profile</NavLink>
                      </li> 
                    </>
                  }
                  {
                    roles?.includes("ADMIN") && 
                    <>
                      <li className="nav-item">
                        <NavLink className="nav-link" >Add Product</NavLink>
                      </li> 
                      <li className="nav-item">
                        <NavLink className="nav-link" >Dashboard</NavLink>
                      </li> 
                    </>
                  }

                  <li className="nav-item">
                    {/* <a className="nav-link" href="/aboutus">About US</a> */}
                    <NavLink className="nav-link" to={"/aboutus"}>About US</NavLink>
                  </li>
                  <li className="nav-item">
                    {/* <a className="nav-link" 
                    href="/contactus">Contact Us</a> */}
                    <NavLink className="nav-link" 
                    to={"/contactus"}>Contact Us</NavLink>
                  </li>
                  <li className="nav-item">
                        <NavLink className="nav-link" to="/memo" >useMemo Ex</NavLink>
                      </li>
                </ul>
                {/* <form className="d-flex" role="search">
                  <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                  <button className="btn btn-outline-success" type="submit">Search</button>
                </form> */}
                <div className="d-flex">
                  <h2 >
                    <i className="bi bi-box-arrow-in-right" style={{ color:"white" }} >
                    </i>
                  </h2>
                </div>
              </div>
            </div>
    </nav>
  )
}
