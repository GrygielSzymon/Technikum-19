import {render} from "@testing-library/react";
import React, { Component } from "react";
class Licznik extends Component {
    constructor(props) {
        super(props);
        this.state = {
            licznik : 6
        }
    }


    zwieksz = () =>
    {
        this.setState((prevstate)=>({
            licznik: prevstate.licznik+1})
        );
    }
    zmniejsz = () =>
    {
        this.setState((prevstate)=>({
            licznik: prevstate.licznik-1})
        );
    }
    czysc = () =>
    {
        this.setState({
            licznik: 0

        });
    }
    ustawWartosc = value =>
    {
        this.setState({
            licznik: value

        });
    }

    render(){
        return(
            <div>
                <br/>
                Stan licznika: {this.state.licznik} <br/><br/>
                <button onClick={this.zwieksz}>Zwieksz o 1</button><br/><br/>
                <button onClick={this.zmniejsz}>Zmniejsz o 1</button><br/><br/>
                <button onClick={this.czysc}>Zeruj</button><br/><br/>
                <button onClick={() => this.ustawWartosc(parseInt(prompt("Podaj wartość:")))}>Podaj Wartośc</button>
            </div>
        )
    }
}
export default Licznik;