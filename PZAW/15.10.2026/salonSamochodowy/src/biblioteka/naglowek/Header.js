function Header(props) {
    return(
        <header>
            <h1>Witamy na stronie firmy: {props.nazwa}</h1>
            <img src={logo}/>
        </header>
    );
}
export default Header;