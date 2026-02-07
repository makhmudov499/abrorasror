import "./Section5.css"
import im11 from "../assets/im11.png"

const Section5 = () => {
  return (
    <section className='section5'>
         <div className="sec5img">
            <img src={im11} alt="" />
        </div>
        <div className="sec5text">
            <h4>every penny counts</h4>
            <h2>Small change, <br /> big impact.</h2>
            <p>Effortlessly round up your daily spending like your morning coffee <br /> to the nearest pound and automatically pay towards your debt.</p>
            <p>Rounding up just £5 a week could save you ~£3,000 in interest <br /> and reduce your time in debt by 6 years!*</p>
        </div>
    </section>
  )
}

export default Section5