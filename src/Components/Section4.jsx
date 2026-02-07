import "./Section4.css"
import im10 from "../assets/im10.png"

const Section4 = () => {
  return (
    <section className='section4'>
        <div className="sec4text">
            <h4>Uncover the truth</h4>
            <h2>No more <br /> expensive interest</h2>
            <p>See the true cost of your borrowing and get insights on the best <br /> way to repay whilst saving on interest fees.</p>
        </div>
        <div className="sec4img">
            <img src={im10} alt="" />
        </div>

    </section>
  )
}

export default Section4