import "./Hero.css"

import MOCKUP_IMAGE from "../../assets/image-mockups.png"
import BACKGROUND_IMAGE from "../../assets/bg-intro-desktop.svg"

const Hero = () => {
    return <section className="hero-section">
        {/* left section */}
        <div className="hero-left-section">
            <h1 className="hero-left-section-title">Next generation digital banking</h1>
            <p className="hero-left-section-content">Take your financial life online. Your Digitalbank account will be a one-stop-shop for spending, saving, budgeting, investing, and much more.</p>
            <button className="cta-button">Request Invite</button>
        </div>
        {/* right section */}
        <div className="hero-right-section">
            <img className="hero-bg-img" src={BACKGROUND_IMAGE} alt="digital-banking-backgroung" />
            <img className="hero-mock-img" src={MOCKUP_IMAGE} alt="digital-banking-mockup" />
        </div>
    </section>
}

export default Hero