import "./Section2.css"
import im5 from "../assets/im5.png"
import im6 from "../assets/im6.png"

const Section2 = () => {
  return (
    <section className="section2">
        <div className="text1">
            <h3>"Healing the personal debt market"</h3>
            <div>
                <img src={im5} alt="" />
                <p>Sifted</p>
            </div>
        </div>
        <div className="text1">
            <h3>“If this isn’t the best Fintech glow-up of debt <br /> consolidation, then I don’t know what is”</h3>
            <div>
                <img src={im6} alt="" />
                <p>Fintech Brain Food</p>
            </div>
        </div>
    </section>
  )
}

export default Section2