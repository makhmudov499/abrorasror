import "./Section1.css"
import im2 from "../assets/im2.png"
import im3 from "../assets/im3.png"
import im4 from "../assets/im4.png"


const Section1 = () => {
  return (
    <div className="section1">
        <div className="sec1text">
            <h1>Finally, an easy way <br /> to manage your <br /> borrowing</h1>
            <p>Pay off loans and credit cards faster, reduce your <br /> interest payments and reclaim your financial freedom.</p>
            <img src={im2} alt="" /><br />
            <img src={im3} alt="" />
        </div>
        <div className="sec1img">
        <img src={im4} alt="" />
        </div>
    </div>
  )
}

export default Section1