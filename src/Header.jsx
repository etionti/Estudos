import React from 'react'

const Header = () => {
  return (
    <div>
      <ul style={{listStyle: 'none', display: 'flex', gap: '30px'}}>
        <li><a href="/">Home</a></li>
        <li><a href="/produtos">Produtos</a></li>
        <li><a href="https://google.com" target="_blank">Ecommerce</a></li>
      </ul>
    </div>
  )
}

export default Header