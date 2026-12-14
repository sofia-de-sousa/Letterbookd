import './Header.css'

function Header() {
    return (
        <header>
            <div className='header-container'>
                <a class='logo' href="#">letterbookd</a>
                <nav>
                    <ul className='nav-links'>
                        <li><a href="#">Activity</a></li>
                        <li><a href="#">Books</a></li>
                        <li><a href="#">Lists</a></li>
                        <li><a href="#">People</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header