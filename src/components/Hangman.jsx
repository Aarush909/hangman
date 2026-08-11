
export default function Hangman(props){

    const style = {
        backgroundColor : props.backgroundColor,
        color: props.color
    }
    return(
            <h1 style={style} className={props.className}>{props.name}</h1>
    )
}