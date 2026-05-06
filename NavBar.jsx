import React from 'react'
import { Link } from 'react-router'
import './header.css'
export default function NavBar() {
    return (
        <div className='header'>
            <div>
                <Link className='link' to="/"><h3>Logo</h3></Link>
            </div>
            <div className='nav-link'>
                <ul>
                    <li>
                        <Link className='link' to="/">Home</Link>
                    </li>
                    <li>
                        <Link className='link' to="/about">About</Link>
                    </li>
                    <li>
                        <Link className='link' to="/login">Login</Link>
                    </li>
                </ul>
            </div>
        </div>
    )
}
