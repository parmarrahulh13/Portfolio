import "./Home.css";
import heroimg from "./assets/hero-image.png";

function Home() {
  return (
    <section className="Home"  id="Home"style={{ backgroundImage: `url(${heroimg})` }}>
      <div className="Home-content">
        <p className="Home-label">
           Hi! I'm Rahul Parmar
        </p>

        <h1>
          Frontend Developer
          
        </h1>

        <p className="Home-description">
          Passionate developer focused on building responsive, interactive and user-friendly web applications. Always learning, always building
        </p>

        <div className="Home-buttons">
          <a href="#projects"><button id="">View My Work →</button></a>
          <button className="secondary-btn"><a
                 href="/Resume.pdf"
                 
                  
            >Download CV</a></button>
        </div>

        <p className="availability">
          <span>●</span> Available for opportunities
        </p>
      </div>
    </section>
  );
}

export default Home;
