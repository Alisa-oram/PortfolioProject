import CV from "../assets/AlisaCV.pdf";
const Navbar=()=>{
    return(
        <div className="navbar">
            <div className="logo">
                <h1>Alisa</h1>

            </div>
            <div className="navlist">
                <ul>
                    <li>home</li>
                    <li>about</li>
                    <li>project</li>
                    <li>contact</li>
                </ul>

            </div>
            <div className="navbtn">
                <a href={CV} download>
                <button>Download CV</button>
                </a>


            </div>

        </div>

    )
}
export default Navbar