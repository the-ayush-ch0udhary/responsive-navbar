const Navbar = () =>{
    return (
        <nav className = "navbar">
            <div className = "logo">
                Logo
            </div>
            <div className="nav">
                <ui className="nav-links">
                    <li>Home</li>
                    <li>How It Works</li>
                    <li>Features</li>
                    <li>Price</li>
                </ui>

                <button className = "create-btn">
                    Create Account
                </button>
            </div>
        </nav>
    );
};

export default Navbar;