import React, { Component } from "react";
import fordNowe from '../zdjecia/fordNowe.jpg';
import astonNowe from '../zdjecia/astonNowe.jpg';
import bugattiNowe from '../zdjecia/bugattiNowe.jpg';
class LeftSection extends Component {
    constructor(props) {
        super(props);
        this.state = {
            car: [
                {id: 0, marka: "Ford", zdjecie: fordNowe},
                {id: 1, marka: "Aston Martin", zdjecie: astonNowe},
                {id: 2, marka: "Bugatti", zdjecie: bugattiNowe}
            ]
        };
    }
    render(){
        return(
            <div className="AppLeft">
                <h2>Polecamy {this.props.rodzaj} samochody w najlepszej cenie</h2>
                {this.state.car.map((item, index)=>(
                    <ol key={item.id}>
                        <h3>Marka: {item.marka}</h3>
                        <h5>Zdjęcie:</h5>
                        <img src={item.zdjecie} alt={item.marka}/>
                    </ol>
                ))}
            </div>
        );
    }
}
export default LeftSection;
