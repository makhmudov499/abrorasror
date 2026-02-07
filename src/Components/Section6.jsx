import "./Section6.css"
import im12 from "../assets/im12.png"

const Section6 = () => {
  return (
    <section className='section6'>
        <div className="sec6text">
            <h4>Get a birds eye view</h4>
            <h2>One. <br /> Monthly. <br />Payment.</h2>
            <p>Free yourself from the tedious routine of paying down multiple <br /> loans and credit cards every month.</p>
            <p>Set up a single payment to Incredible, and we'll pay down your <br /> loans and credit cards in the most cost-effective way.</p>
        </div>
        <div className="sec6img">
            <img src={im12} alt="" />
        </div>
    </section>
  )
}

export default Section6