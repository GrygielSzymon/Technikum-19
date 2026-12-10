import kwiat from './kwiat.png';
import drzewo from './drzewo.png';
import './App.css';
import { Component } from 'react';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      roslina: [
        {id:0, nazwa: "Kwiaty", rodzaj: "Polne", obraz: kwiat, przyklad: {przyklad1: "mak", przyklad2: "rumianek"}},
        {id:1, nazwa: "Drzewa", rodzaj: "Liściaste", obraz: drzewo, przyklad: {przyklad1: "dąb", przyklad2: "buk"}}
      ]
    }
  }

  render(){
    return (
      <div className='App'>
        <h1>Moje rośliny</h1>
        <table>
          <thead>
            <tr>
              <th>Lp</th>
              <th>Roślina</th>
              <th>Rodzaj</th>
              <th>Obrazek</th>
            </tr>
          </thead>
          <tbody>
            {this.state.roslina.map((item) => (
              <tr key={item.id}>
                <td>{item.id + 1}</td>
                <td>{item.nazwa}</td>
                <td>{item.rodzaj}
                  <ul>
                    <li>{item.przyklad.przyklad1}</li>
                    <li>{item.przyklad.przyklad2}</li>
                  </ul>
                </td>
                <td><img src={item.obraz}/></td>
              </tr>
              ))}
          </tbody>
        </table>
      </div>
    );
  }
}


export default App;
