import React from 'react'
import { NavLink } from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div className='d-flex align-items-center justify-content-between py-3 fw-medium'>
        <img src="src/assets/logo2-removebg-preview.png" style={{height:"200px", width:"300px", marginTop: "-70px", marginLeft: "-35px"}} alt="" />
        

        <ul className='navbar-menu'>
            <NavLink to='/' className="d-flex flex-column align-items-center gap-1 text-decoration-none" >
                <p className='p'>Home</p>
                <hr className='underline 'style={{
  marginRight:"-28px",
    marginTop:"-15px"
  }}/>
            </NavLink>
            <NavLink to='/collection' className="d-flex flex-column align-items-center gap-1 text-decoration-none">
                <p className='p'>Collection</p>
                <hr className='underline'style={{
   
   marginRight:"-28px",
     marginTop:"-15px",
  }}/>
            </NavLink>
            <NavLink to='/about' className="d-flex flex-column align-items-center gap-1 text-decoration-none">
                <p className='p'>About</p>
                <hr className=' underline 'style={{
    marginRight:"-28px",
     marginTop:"-15px"
  }}/>
            </NavLink>
            <NavLink to='/contact' className="d-flex flex-column align-items-center gap-1 text-decoration-none">
                <p className='p'>Contact</p>
                <hr className=' underline 'style={{
   marginRight:"-30px",
    marginTop:"-15px"
  }}/>
            </NavLink>
           
        </ul>
        
         
       

           {/* <i className='profile' class="fa-solid fa-user"></i> */}

           {/* <div className='group relative'><i className='profile' class="fa-solid fa-user"></i>
           <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
              <p className='cursor-pointer hover:text-black'>My Profile</p>
              <p className='cursor-pointer hover:text-black'>Orders</p>
              <p className='cursor-pointer hover:text-black'>Logout</p>
            </div>
            
            </div></div> */}
           
            <div className="profile-dropdown position-relative d-inline-block">
               <i className='search profile-dropdown position-relative d-inline-block fa-solid fa-magnifying-glass'></i>
            

           

  <i
    className="fa-solid fa-user fs-4 profile-dropdown position-relative d-inline-block"
    style={{ cursor: "pointer" }}
  ></i>

  <div className="dropdown-content position-absolute end-0 top-100 bg-light rounded shadow p-3">
    <p className="mb-2">My Profile</p>
    <p className="mb-2">Orders</p>
    <p className="mb-0">Logout</p>
  </div>
</div>

        </div>
  
  )
}

export default Navbar