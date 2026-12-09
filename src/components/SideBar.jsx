import { NavLink, useMatch } from 'react-router';
import { RxHome } from "react-icons/rx";
const SideBar = ()=>{
    const isHome = useMatch('/');
    return(
        <section className="sidebar">
            <nav>
                <ul>
                    <li>
                        <NavLink to="/" className={isHome?"active":null} ><RxHome size={32}/></NavLink>
                    </li>
                </ul>
            </nav>
        </section>
    )
}

export default SideBar;