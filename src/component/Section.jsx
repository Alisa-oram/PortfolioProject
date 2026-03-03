import { TbFileCv, TbFileTypeSql } from "react-icons/tb";
import CV from "../assets/AlisaCV.pdf";
import image from "../assets/pic1.jpeg";
import project1 from "../assets/project1.png"
import project2 from "../assets/project2.png"
import project3 from "../assets/project3.png"
import { FaBootstrap, FaCss3Alt, FaHtml5, FaLinkedin, FaNodeJs, FaPhp } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { SiMongodb } from "react-icons/si";
import { FaArrowTurnDown } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { LuGithub } from "react-icons/lu";
import { IoSend } from "react-icons/io5";
const Section=()=>{
    return(
        <div className="main">
            <div className="section1">
                <div className="section1left">
                        <button>Alisa Oram</button>
                        <h1>I am a MernStack Developer________</h1>
                        <p>A front-end developer skilled at building web applications and also has good knowledge of back-end development. Experienced in designing user-friendly and attractive interfaces, focusing on clean, secure.</p>
                        <div className="btn">
                            <button>Hire Me</button>
                            <a href={CV} download>
                                <button>Download CV</button>
                            </a>
                        </div>
                        
                </div>
                <div className="section1right">
                    <div className="insection1right">
                        <img src={image} alt="" srcset="" />

                    </div>
                </div>
            </div>
            <div className="about">
                <div className="abouttext">
                    <h1>about me</h1>
                    <p>I am a skilled Front-End and MERN Stack Developer passionate about building modern, responsive, and user-centric web applications.I specialize in creating clean andinteractive UIs using HTML, CSS, JavaScript, and React .With solid knowledge of MongoDB, Express, and Node.js, I can handle both front-end and back-end development efficiently.I have worked on practical projects that strengthen my full-stack problem-solving and application-building skills.I aim to contribute to impactful projects while continuously improving my development expertise.</p>
                    <button>Download <TbFileCv /></button>
                </div>

            </div>
            <div className="myskills">
                <div class="myskilltext">
                    <h1>My Skills</h1>
                </div>
                <div class="allskills">
                    <div class="skill"><span><FaHtml5 /></span><h3>HTML5</h3></div>
                    <div class="skill"><span><FaCss3Alt /></span><h3>CSS3</h3></div>
                    <div class="skill"><span><FaBootstrap /></span><h3>Bootstrap5</h3></div>
                    <div class="skill"><span><FaPhp/></span><h3>PHP</h3></div>
                    <div class="skill"><span><FaNodeJs /></span><h3>Node JS</h3></div>
                    <div class="skill"><span><TbFileTypeSql /></span><h3>Sql</h3></div>
                    <div class="skill"><span><IoLogoJavascript /></span><h3>Javascript</h3></div>
                    <div class="skill"><span><SiMongodb /></span><h3>Mongodb</h3></div>
                </div>
            </div>
            <div class="projects">
                <div class="projecttext" id="project">
                    Projects
                </div>
                <div class="projectcard">
                    <div class="project1">
                        <img src={project1} alt=""/>
                    </div>
                    <div class="project2">
                        <img src={project2} alt=""/>
                    </div>
                    <div class="project3">
                        <img src={project3} alt=""/>
                    </div>
                </div>
            </div>
        <div class="touch"id="contact">
            <div class="touchtext" >
                Get In Touch
            </div>
            <div class="boxs">
                <div class="touchleft">
                    <div class="findme">
                    <h2>Find Me <FaArrowTurnDown /></h2>
                    <h4>
                    Email: alisaoram33@gmail.com</h4>
                    <div class="links">
                        <div class="linkedin">
                            <a href="https://www.linkedin.com/in/alisa-oram-352a2724b/" target="_blank">
                                <FaLinkedin />
                            </a>

                        </div>
                        <div class="github">
                            <a href="https://github.com/Alisa-oram" target="_blank">
                                 <LuGithub />
                            </a>
                           

                        </div>
                    </div>
                </div>
                
            </div>
            <div class="touchright">
                <div class="inputs">
                    <input type="text" placeholder="Name" className="input1"/>
                    <input type="email" placeholder="Email" className="input2"/><br/><br/>
                    <textarea name="" id="" cols="66px" rows="16px" placeholder=" Message"></textarea>
                     <div class="send">
                        <button>send <IoSend /></button>
                    </div>
                </div>
               
                
            </div>
        </div>
        
    </div>
         
         </div>
         


    )
}
export default Section