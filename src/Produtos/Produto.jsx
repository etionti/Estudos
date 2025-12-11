import React from 'react'

const Produto = ({nome, propriedades}) => {
  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h2>{nome}</h2>
        <ul>
          {propriedades.map((propriedade) => (
            <li key={propriedade}>{propriedade}</li>
          ))}

        </ul>
    </div>
  )
}

export default Produto