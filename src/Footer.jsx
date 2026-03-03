import { FaGithub, FaLinkedin } from "react-icons/fa"

const Footer=()=>{
    return(
        <div class="footer">
        <div class="footname">Alisa Oram

        </div>
        <div class="contents">
            <ul>
                <li>
                    <div  class="homee">
                            <a href="#home">Home</a>
                    </div>
                </li>
                <li>
                    <div class="aboutt">
                        <a href="#aboutme">about</a>
                    </div>
                </li>
                <li>
                    <div class="projectt">
                        <a href="#project">project</a>
                    </div>
                </li>
                <li>
                    <div class="contactt">
                        <a href="#contact">contact</a>
                    </div>
                </li>
            </ul>
        </div>
        <div class="icons">
            <div class="linkedinn">
                <a href="https://www.linkedin.com/in/alisa-oram-352a2724b/" target="_blank">
                    <span className="linkicon"><FaLinkedin /></span>
                </a>
            </div>
            <div class="githubb">
                    <a href="https://github.com/Alisa-oram" target="_blank">
                            <span className="giticon"><FaGithub /></span>
                    </a>
            </div>
    
        </div>
        <div class="last">
            Copyright © Alisa Oram - All rights reserved
        </div>
    </div>

    )
}
export default Footer