import { useContext } from "react"
import { Link } from "react-router-dom"
import { cc } from "./Ucontxt"

const Navbar = () => {
    let { ct } = useContext(cc)
    return (
        <div className='nav'>
            <ul>
                <li>
                    <Link to={"/"}>Home</Link>
                </li>
                <li>
                    <Link to={"/Cart"}>Cart {ct.length}</Link>
                </li>
            </ul>
        </div>
    )

}

export default Navbar
