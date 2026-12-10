import Header from './Header';
import Definition from './Definition';
import Main from './Main';
import Footer from './Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header nazwa={"Matematyka dla każdego"} temat={"Równanie kwadratowe"}/>
      <hr></hr>
      <Definition/>
      <Main/>
      <Footer temat={"równania kwadratowego"}/>
    </div>
  );
}

export default App;
