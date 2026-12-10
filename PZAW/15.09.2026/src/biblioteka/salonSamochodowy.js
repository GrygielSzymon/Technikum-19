import logo from './zdjecia/logo.png';
import Header from './naglowek/Header';
import Footer from './stopka/Footer';
import LeftSection from './cialo/leftSection';
import RightSection from './cialo/rightSection';
import React from 'react';

function App() {
  return (
    <div className="App">
      <Header nazwa='Auto Expert' logo={logo}/>
      <LeftSection rodzaj="nowe"/>
      <RightSection rodzaj="stare"/>
      <Footer  godzinaO='9:30' godzinaZ='22:30'/>
    </div>
  );
}

export default App;
