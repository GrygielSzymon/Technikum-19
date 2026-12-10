import szesc from './obrazy/szescian.jpg';
import prosto from './obrazy/prostopadloscian.png';
import kula from './obrazy/kula.png';
import './App.css';

const bryly = [
{"id":0,"nazwa":"SZEŚCIAN","obraz":szesc,
  "wzory":[ {"wzorObjetosc":"objetosc: V = a³"}, {"wzorPole":"pole: P = 6 * a²"} ],
  "przyklad": {"a1":2} 
},
{"id":1,"nazwa":"PROSTOPADLOSCIAN","obraz":prosto,
  "wzory":[ {"wzorObjetosc":"objetosc: V = a * b * h"}, {"wzorPole":"pole: P = 2 * a * b + 2 * a * h + 2 * b * h"}
  ],
  "przyklad": {"a2":"3", "b2":"4", "h2":"5"}
},
{"id":2,"nazwa":"KULA","obraz":kula,
  "wzory":[ {"wzorObjetosc":"objetosc: V = (4/3) * pi * r³"}, {"wzorPole":"pole: P = 4 * pi * r²"}
  ],
  "przyklad": {"r3":"4"}
}
];

function Pole(bryly) {
  const wymiar = bryly.przyklad;
  if (bryly.nazwa === "SZEŚCIAN") {
    return 6 * Math.pow(wymiar.a1, 2); 
  }

  else if(bryly.nazwa === "PROSTOPADLOSCIAN"){
    return 2 * wymiar.a2 * wymiar.b2 + 2 * wymiar.a2 * wymiar.h2 + 2 * wymiar.b2 * wymiar.h2;
  }

  else if(bryly.nazwa === "KULA"){
    return 4 * Math.PI * Math.pow(wymiar.r3, 2);
  }
}

function Objetosc(bryly) {
  const wymiar = bryly.przyklad;
  if (bryly.nazwa === "SZEŚCIAN") {
    return Math.pow(wymiar.a1, 3); 
  }

  else if(bryly.nazwa === "PROSTOPADLOSCIAN"){
    return wymiar.a2 * wymiar.b2 * wymiar.h2;
  }

  else if(bryly.nazwa === "KULA"){
    return (4 / 3) * Math.PI * Math.pow(wymiar.r3, 3);
  }
}


function App() {
  return (
    <div className="App">
      <header>
        <h1><i>Bryły</i></h1>
      </header>
      <div className='tableB'>
        <table align='center'>
          <thead>
            <tr>
              <th><i>BRYŁA</i></th>
              <th><i>ILUSTRACJA</i></th>
              <th><i>WZORY</i></th>
              <th><i>PRZYKLAD</i></th>
            </tr>
          </thead>
          <tbody>
            {bryly.map((item, index)=>(
              <tr key={item.id}>
                <td><b><i>{item.nazwa}</i></b></td>
                <td><img src={item.obraz}/></td>
                <td>
                  <div>{item.wzory[0].wzorObjetosc}</div>
                  <div>{item.wzory[1].wzorPole}</div>
                </td> 
                <td>
                  <b>
                    {item.przyklad.a1 && <div className='dim'>1. Wymiar = {item.przyklad.a1}</div>}
                    {item.przyklad.a2 && <div className='dim'>1. Wymiar = {item.przyklad.a2}</div>}
                    {item.przyklad.b2 && <div className='dim'>2. Wymiar = {item.przyklad.b2}</div>}
                    {item.przyklad.h2 && <div className='dim'>3. Wymiar = {item.przyklad.h2}</div>}
                    {item.przyklad.r3 && <div className='dim'>1. Wymiar = {item.przyklad.r3}</div>} 
                    <p className='result'>Pole: {Pole(item)}</p>          
                    <p className='result'>Objętość: {Objetosc(item)}</p>   
                  </b>       
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
