function header(props) {
    return (
        <header>
            <h2>Witamy na stronie: {props.nazwa}</h2>
            <h3>Pomożemy zrozumieć i rozwiązać: {props.temat}</h3>
        </header>
    );
}

export default header;