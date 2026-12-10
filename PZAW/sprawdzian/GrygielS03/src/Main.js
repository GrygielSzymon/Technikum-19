import { useState } from "react"; 
import kwiatyCzerwone from './kwiatCzerowny.png'; 
import kwiatyNiebieskie from './kwiatNiebieski.png';

function Main(props){

    const [kwiaty, setKwiaty] = useState([
        {id: 0, iloscRano: 10, iloscWieczorem: 10, nazwa: "kwiaty czerwone", zdjecie: kwiatyCzerwone},
        {id: 1, iloscRano: 5, iloscWieczorem: 5, nazwa: "kwiaty niebieskie", zdjecie: kwiatyNiebieskie}
    ]);

    function przyjmijKwiaty() {
        const noweKWiaty = [
            {id: 2, iloscRano: 10, iloscWieczorem: 10, nazwa: "kwiaty fioletowe", zdjecie: kwiatyCzerwone},
            {id: 3, iloscRano: 5, iloscWieczorem: 5, nazwa: "kwiaty żółte", zdjecie: kwiatyNiebieskie}
        ];
    
        setKwiaty({
            ...kwiaty,
            kwiaty: [...kwiaty, ...noweKWiaty]
        });
    
        }

    function sprzedazKwiatow(id) {
        setKwiaty(kwiaty.map((kwiat) => 
        kwiat.id === id && kwiat.iloscWieczorem > 0
            ? { ...kwiat, iloscWieczorem: kwiat.iloscWieczorem - 1 } : kwiat
        ));
    }

    function kupnoKwiatow(id) {
        setKwiaty(kwiaty.map((kwiat) => 
        kwiat.id === id
            ? { ...kwiat, iloscRano: kwiat.iloscRano + 1, iloscWieczorem: kwiat.iloscWieczorem + 1 }
            : kwiat
        ));
    }
    

    return (
        <div>
            <header>
                <h1>Salon {props.salon}</h1>
            </header>
            <main>
                {kwiaty.map((kwiat) => (
                    <section key={kwiat.id} className="kwiatClass">
                            <h3>Polecamy: {kwiat.nazwa}</h3>
                            <img src={kwiat.zdjecie} alt={kwiat.nazwa} />
                            <p>Ilość rano: {kwiat.iloscRano}</p>
                            <p>Ilość wieczorem: {kwiat.iloscWieczorem}</p>
                            <button onClick={() => sprzedazKwiatow(kwiat.id)}>Sprzedaj</button>
                            <button onClick={() => kupnoKwiatow(kwiat.id)}>Kup</button>
                        </section>
                ))}
            </main>
        </div>
    );
}
export default Main;
