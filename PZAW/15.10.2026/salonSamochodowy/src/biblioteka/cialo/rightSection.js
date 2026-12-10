import React, { Component } from "react";
import fordStare from '../zdjecia/fordStare.jpg';
import astonStare from '../zdjecia/astonStare.jpg';
import bugattiStare from '../zdjecia/bugattiStare.jpg';
class RightSection extends Component {
    constructor(props) {
        super(props);
        this.state = {
            car: [
                {id: 0, marka: "Ford", zdjecie: fordStare},
                {id: 1, marka: "Aston Martin", zdjecie: astonStare},
                {id: 2, marka: "Bugatti", zdjecie: bugattiStare},
            ]
        };
    }
    render(){
        return(
            <div className="AppRight">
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
export default RightSection;
