import React from 'react';
import './Header.css';
export default function Header(props , children) {
  console.log(props);
  return (
    <div>This is Header {props.email} {props.phone} {children}</div>
    
  )
}
