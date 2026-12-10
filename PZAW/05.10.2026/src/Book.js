import React, {Component} from "react";
import Header from "./Header";
import Footer from "./Footer";
import BookOpis from "./BookOpis";
class Book extends Component {

    render(){
        return(
            <div className="App">
                <Header nazwa="Uniwersytetu Adama Mickiewicza" miasto="Poznaniu"/>
                <BookOpis/>
                <Footer/>
            </div>
        )
    }
}
export default Book;