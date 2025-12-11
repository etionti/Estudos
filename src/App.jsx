import React from 'react'
import Header from './Header'
import Produtos from './Produtos/Produtos'
import Home from './Home'

const App = () => {

  const {pathname} = window.location;
  let Component;
  if(pathname === '/produtos') {
    Component = Produtos;
  } else if(pathname === '/'){
    Component = Home;
  }

  return (
   <div>
    <Header/>
    <Component/>
   </div>
  );
};


export default App;
