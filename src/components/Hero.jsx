import "../styles/Hero.css";
import profile from "../assets/sakshi3.png";

function Hero(){

return(

<section className="hero">

<div className="left">

<h3>Hello, I'm</h3>

<h1>Sakshi <span>Prajapati</span></h1>

<h2>Frontend Developer</h2>

<p>

I create responsive modern websites using React.js and Next.js.

</p>

<button>

View Projects

</button>

</div>

<div className="right">

<img src={profile} alt="" />

</div>

</section>

)

}

export default Hero;