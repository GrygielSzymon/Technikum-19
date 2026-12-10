import React, {Component} from "react";

class BookOpis extends Component {
    constructor(props) {
        super(props);
        this.state = {
            book: [
                {id: 0, title: "Hobbit", author: "J, R. Tolkien", pages: 300},
                {id: 1, title: "Władca Pierscieni", author: "J, R. Tolkien", pages: 900},
                {id: 2, title: "Władca much", author: "W.Godlnig", pages: 250}
            ]
        };
        
    }
    render(){
        return(
            <div className="App">
                {this.state.book.map((item, index)=>(
                    <ol>
                        <h1>Tytuł: {item.title}</h1>
                        <h2>Autor: {item.author}</h2>
                        <h3>Ilosc stron: {item.pages}</h3>
                    </ol>
                ))}
            </div>
        )
    }
}
export default BookOpis;