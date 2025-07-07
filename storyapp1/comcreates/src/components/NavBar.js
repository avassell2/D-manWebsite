import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Link,useNavigate } from 'react-router-dom';
import './Navbar.scss';
import { useContext } from "react";
import { DarkModeContext } from "./darkModeContext";

import { makeRequest } from "../axios";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";






function Navbar() {
  const [click, setClick] = useState(false);
  const [button, setButton] = useState(true);
 
  const navigate = useNavigate()


 


  



  
    


 

  const handleClick = () => setClick(!click); {/* handles clicking states*/}
  const closeMobileMenu = () => setClick(false);

  const showButton = () => {
    if (window.innerWidth <= 960) {
      setButton(false);
    } else {
      setButton(true);
    }
  };

  useEffect(() => {
    showButton();
  }, []);

  window.addEventListener('resize', showButton);



  return (
    <>
   <nav class="navbar">
     <div class='navbar-container'>
       <Link to='/' className='navbar-logo'>
            D-Man <i class='fab fa-typo3' />
          </Link>
       <div className='menu-icon' onClick={handleClick}>
            <i className={click ? 'ri-skip-right-line' : 'ri-menu-line'} /> {/*menu is default(!click/false) state when clicked switches true/click stae */}
          </div>
        
          
              
         
         
        </div>

       
        <div className="right">
        <div className="user">
        
       

         
        </div>
      </div>
      </nav>
    </>
  );
}

export default Navbar;