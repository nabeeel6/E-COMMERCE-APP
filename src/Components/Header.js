import React, { useContext } from 'react'
import { logo } from '../Assets/images'
import { Link,NavLink } from 'react-router-dom'
import '../Components/CSS.css'
import { CartContext } from '../Context/CartContext'

export default function Header() {

  const {cartItems} =useContext(CartContext);
  const count = cartItems.reduce((s,it)=> s+ (it.quantity || 0),0);
  return (
    <div> 
        <nav className="navbar navbar-expand-lg bg-body">
        
  <div className="container-fluid" style={{backgroundColor: "rgba(228, 224, 230, 1)",height:'12vh'}}>

<Link className="Navbar-Brand" href="#" ><img src={logo} alt="" style={{color:'grey', height:'12vh',width:'100px',marginLeft:'-12px',borderRight:'solid 10px "rgba(228, 225, 225, 1)" '}} />
</Link>   
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
     
      <ul className="navbar-nav" style={{marginLeft:'250px',gap:'25px',color:'"rgba(6, 40, 160, 1)"'}}>
        <li className="nav-item" >
          <NavLink className="nav-link" to="/" >Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Product">Products</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/Aboutus" >About us</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/Contactus" >Contact us</NavLink>
        </li>

        
        
      </ul>
        <form className="d-flex" role="search" style={{width:'345px',marginLeft:'300px', backgroundColor:'"rgba(6, 40, 160, 1)"'}}>
        <input className="form-control" type="search" placeholder="Search Products" aria-label="Search"/>
      </form>        

    </div>
   
    
      <li className="nav-item" style={{listStyle:'none',color:"rgba(6, 40, 160, 1)",marginRight:'20px'}}>
            <NavLink className="cart" to={"/Cart"} href="#" style={{ fontSize:'x-large',textDecoration:'none'}} ><svg xmlns="http://www.w3.org/2000/svg" width="35" height="45" fill="currentColor" class="bi bi-minecart" viewBox="0 0 16 16">
  <path d="M4 15a1 1 0 1 1 0-2 1 1 0 0 1 0 2m0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4m8-1a1 1 0 1 1 0-2 1 1 0 0 1 0 2m0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4M.115 3.18A.5.5 0 0 1 .5 3h15a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 14 12H2a.5.5 0 0 1-.491-.408l-1.5-8a.5.5 0 0 1 .106-.411zm.987.82 1.313 7h11.17l1.313-7z"/>
</svg>Cart</NavLink>

{count > 0 && (<span className='badge bg-danger rounded-pill position-absolute'>
  {count}
</span>

)}
        </li>
   
  </div>
</nav>
</div>
  )
}
