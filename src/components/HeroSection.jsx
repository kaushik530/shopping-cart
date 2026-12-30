import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import heroImg from "../assets/heroImg.jpg";

function HeroSection() {
  return (
    <section className="hero">
      <div className="heroText">
        <h1>Everyday Essentials</h1>
        <p>Discover quality products at great prices.</p>
        <Link className="heroButton" to="/shop">
          Shop Now <ArrowRight size={19} />
        </Link>
      </div>

      <img
        className="heroImage"
        src={heroImg}
        alt="Black wireless headphones"
      />
    </section>
  );
}

export default HeroSection;
