import "./Section3.css"
import im7 from "../assets/im7.png"
import im8 from "../assets/im8.png"
import im9 from "../assets/im9.png"

const Section3 = () => {
  return (
    <section className='section3'>
        <h1>Simpler. Smarter. Smoother.</h1>
        <p className="p1">Let our tech do the work, you just enjoy the power of control.</p>
        <div className="cardscon">
            <div className="card">
                <img className="img7" src={im7} alt="" />
                <h2>One home for all debts</h2>
                <p>Full visibility on all your accounts, <br /> under one roof, with one aim - to give <br /> you control.</p>   
            </div>
            <div className="card">
                <img className="img8" src={im8} alt="" />
                <h2>One home for all debts</h2>
                <p>Full visibility on all your accounts, <br /> under one roof, with one aim - to give <br /> you control.</p>   
            </div>
            <div className="card">
                <img className="img9" src={im9} alt="" />
                <h2>One home for all debts</h2>
                <p>Full visibility on all your accounts, <br /> under one roof, with one aim - to give <br /> you control.</p>   
            </div>

        </div>
    </section>
  )
}

export default Section3