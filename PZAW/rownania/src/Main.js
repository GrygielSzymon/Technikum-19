import React, {useState} from "react";
import deltaDodatnia from "./deltaDodatnia.png"
import deltaZerowa from "./deltaZerowa.png"
import deltaUjemna from "./deltaUjemna.png"

function Main() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [c, setC] = useState('');

    const [blad, setBlad] = useState('');
    const [wynik, setWynik] = useState(null);

    function oblicz() {

        if (a === '' || b === '' || c === '') {
            setBlad('Błędne dane!');
            setWynik(null);
            return;
        }

        setBlad('');

        let A = Number(a);
        let B = Number(b);
        let C = Number(c);

        if (A === 0) {
            setBlad('Błędne dane!');
            setWynik(null);
            return;
        }

        let delta = B * B - 4 * A * C;


        if (delta > 0) {
            let x1 = (-B - Math.sqrt(delta)) / (2 * A);
            let x2 = (-B + Math.sqrt(delta)) / (2 * A);

            setWynik({
                delta: delta,
                x1: x1,
                x2: x2,
                typ: 2,
                a: A
            });
        } 
        else if (delta === 0) {
            let x0 = -B / (2 * A);

            setWynik({
                delta: delta,
                x0: x0,
                typ: 1,
                a: A
            });
        } 
        else {
            setWynik({
                delta: delta,
                typ: 0,
                a: A
            });
        }
    }



    return(
        <div>
            <main>
            <section className="mainLeft">
                <h4>Pzykładowe obliczenia</h4>
                <label>
                    Proszę podać A: <input type="number" value={a} onChange={(e) => setA(e.target.value)}/>
                </label>
                <label>
                    Proszę podać B: <input type="number" value={b} onChange={(e) => setB(e.target.value)}/>
                </label>
                <label>
                    Proszę podać C: <input type="number" value={c} onChange={(e) => setC(e.target.value)}/>
                </label>
            </section>
            <section className="mainRight">
                <h4>Interpretacja graficzna:</h4>
                {wynik !== null && (
                    <>
                        {wynik.typ === 2 && (
                            <img src={deltaDodatnia}/>
                        )}
                        {wynik.typ === 1 && (
                            <img src={deltaZerowa}/>
                        )}
                        {wynik.typ === 0 && (
                            <img src={deltaUjemna}/>
                        )}
                    </>
                )}
            </section>
        </main>
            <section className="result">
                <h4>Równanie o postaci:</h4>
                <p>{blad}</p>
                <p>{a || 0}x² + {b || 0}x + {c || 0} = 0</p>

                <button onClick={oblicz}>Oblicz</button>

                {wynik !== null && (
                    <>
                        <p>Delta = {wynik.delta}</p>

                        {wynik.typ === 2 && (
                            <>
                                <p>Delta większa od 0.</p>
                                <p>x₁ = {wynik.x1}</p>
                                <p>x₂ = {wynik.x2}</p>
                            </>
                        )}

                        {wynik.typ === 1 && (
                            <>
                                <p>Delta równa 0.</p>
                                <p>x₀ = {wynik.x0}</p>
                            </>
                        )}

                        {wynik.typ === 0 && (
                            <p>Delta mniejsza od 0.Brak rozwiązań.</p>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}

export default Main;