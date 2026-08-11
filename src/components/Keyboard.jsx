export default function Keyboard(props){
    return(
        <button aria-label={props.isGameOver} aria-disabled={props.isGameOver} disabled={props.isGameOver} className={props.className} value = {props.alphabet} onClick={() => props.guess(props.alphabet)}>
            {(props.alphabet).toUpperCase()}
        </button>
    )
}