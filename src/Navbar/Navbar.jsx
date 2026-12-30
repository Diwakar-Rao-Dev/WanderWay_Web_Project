import NavImage from "../assets/airplane.png"

const Navbar = () => {
  return (
    <>
     <header className="bg-blue-100 flex justify-around p-5 items-center">
        <div className="flex gap-1.5">
            <img src={NavImage} alt="" className="h-10 w-10 mt-2"/>
            <div>
                <h2 className="font-bold text-2xl text-blue-800">Wanderly</h2>
                <p>Explore + Travel + Discover</p>
            </div>
        </div>
    <nav>
        <ul className="flex gap-5 font-bold">
            <li><a className="hover:text-blue-800 hover:underline" href="#">Home</a></li>
            <li><a className="hover:text-blue-800 hover:underline" href="#">Packages</a></li>
            <li><a className="hover:text-blue-800 hover:underline" href="#">About</a></li>
            <li><a className="hover:text-blue-800 hover:underline" href="#">Destination</a></li>
            <li><a className="hover:text-blue-800 hover:underline" href="#">Contact</a></li>
        </ul>  

    </nav>
        <div>  
            <button className="bg-orange-600 text-amber-50 rounded-4xl p-2 h-10 w-45"><a href="#">Plan Your Trip </a></button>
        </div>
    </header>  
    </>
  )
}

export default Navbar