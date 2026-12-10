function Definition() {
    return(
        <div>
            <section className="ogolna">
                <h4>Postać ogólna:</h4>
                <h4>ax² + bx + c = 0</h4>
                <h4>wyróżnik równania kwadratowego</h4>
            </section>
            <section className="info">
                <p>delta = b² - 4ac</p>
                <ul>
                    <li>jeśli delta &gt; 0 to równanie ma dwa rozwiązania :</li>
                    <p>x1=(-b-sqrt(delta))/(2a)</p>
                    <p>x2=(-b+sqrt(delta))/(2a)</p>
                    <li>jesli delta = 0 to rownanie ma jedno rozwiazanie:</li>
                    <p>x0=(-b)/(2a)</p>
                    <li>jesli delta &lt; 0 to rownanie nie ma rozwiazania</li>
                </ul>
                <hr></hr>
            </section>
        </div>
    );
}

export default Definition;