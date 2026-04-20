import React, { useState } from 'react'
import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FaEnvelope, FaGraduationCap,  FaHome, FaInfoCircle, FaShoppingCart, FaStore } from 'react-icons/fa'

export default function Navbar() {
    
    const [ open, setState] = useState(false)
    const btn=()=>{
        setState(!open)
    }
    const obj=[{ Home: <FaHome />  },
        { Shop: <FaStore/> },
        { About: <FaInfoCircle/> },
        { Contact: <FaEnvelope/> }]

  return (
    <>
    <div className={'container'}>
        <h1 ><span><FaGraduationCap/></span>Logo</h1>
        <ul>
            {obj.map((i, index) => (
                <li key={index}>
                <a href={`#${Object.keys(i)}`}>
                    <span>{Object.values(i)}</span>
                    {Object.keys(i)}
                    </a>
                </li>
            ))}
            <span className='cart'><FaShoppingCart />Cart(0)</span>
        </ul>
        <button onClick={btn} className='btn'>{open?<FontAwesomeIcon icon={faXmark} />:<FontAwesomeIcon icon={faBars} />}</button>
        </div>
        {open && <div className='menu'>
            <ol>
                    {obj.map((i, index) => (
                        <li key={index}>
                <a href={`#${Object.keys(i)}`}>
                    <span>{Object.values(i)}</span>
                    {Object.keys(i)}
                    </a>
                </li>
            ))}
            </ol>
            <span className='carts'><FaShoppingCart />Cart(0)</span>
        </div>
        }
    </>
  )
}
