import React from 'react'
import {Link} from 'react-router'

export default function PageNotFound() {
  return (
    <div style={{textAlign:'center'}}>
        <h1>PageNotFound</h1>
        <h2>404 error</h2>
        <Link to="/">Go to Home Page</Link>
    </div>
  )
}
