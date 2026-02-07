import "./Header.css"
import im1 from "../assets/im1.png"

const Header = () => {
  return (
    <div className="header">  
    <ul>
      <img src={im1} alt="" />
      <li>
        <a href="">Explore Incredible</a>
      </li>
       <li>
        <a href="">Blog</a>
      </li>
       <li>
        <a href="">Community</a>
      </li>
       <li>
        <a href="">Careers</a>
      </li>
    </ul>
    <button>TAKE CONTROL</button>
    </div>
  )
}

export default Header