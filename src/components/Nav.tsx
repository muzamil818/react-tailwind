import logo from "../assets/headerLogo.png"
const Nav = () => {
  return (
    <div className="h-14 w-full flex justify-between items-center p">
        <div className="ml-18" >
            <img src={logo}  alt="" />
        </div>
       

       <div className="mr-18 " >

        <ul className="flex gap-2 text-gray-600">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
        </ul>
        </div>
  
    </div>
  )
}

export default Nav