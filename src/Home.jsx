import React from 'react'
import myPhoto from './assets/anjana.png' 

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-text">
          <h3> E. Anjana Rengam</h3>
          <h2> Aspiring Full Stack Developer | Python & React Enthusiast</h2>
          
          <p className="bio">
            I'm a 2nd-year Bioinformatics student at Bishop Heber College,Trichy with a strong foundation 
in C++ and hands-on internship experience. Currently training as a Python Full Stack 
Developer, I'm expanding my skills in modern web technologies like React. 
I've built projects including a Pet Adoption website homepage and am now 
developing my personal portfolio using React and Vite. I'm passionate about 
bridging biology and technology through code
          </p>

          <div className="details">
            <p><strong>Age:</strong> 20</p>
            <p><strong>Location:</strong> Thirumalapuram,Tenkasi</p>
            <p><strong>Email:</strong> anjanarengam07@example.com</p>
            <p><strong>Skills:</strong> Python, React, C++, C, HTML, CSS, JavaScript,Data science</p>
          </div>

          <div className="buttons">
            <a href="/projects" className="btn">Projects</a>
            <a href="/contact" className="btn-secondary">Contact</a>
          </div>
        </div>

        <div className="home-image">
          <img src="./src/assets/anjana.png" alt="En photo da" />
        </div>
      </div>
    </div>
  )
}

export default Home;