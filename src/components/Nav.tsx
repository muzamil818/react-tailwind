import "./nav.css"
import logo from "../assets/headerLogo.png"
const Nav = () => {
  return (
    <div className="h-14 w-full flex justify-between items-center p">
        <div className="ml-18" >
            <img src={logo}  alt="" />
        </div>
       

       <div className="mr-18 " >

        <ul className="flex gap-2  text-gray-600">
            <li className="links">Home</li>
            <li className="links">About</li>
            <li className="links">Services</li>
            <li className="links">Contact</li>
        </ul>
        </div>
  
    </div>
  )
}

export default Nav