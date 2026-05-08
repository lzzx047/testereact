import { Link } from 'react-router-dom'
import './style.css'
function Header(){
    return (
        <>
        <h1>avaliação</h1>
        <Link to={"/"}> 
        <button>  Home </button>
        </Link>
        </>
    )
}
export default Header