import CtaImage from "../assets/airplane.png"

const Footer = () => {
  return (
    <>
        <div className="flex justify-evenly p-5 bg-black text-amber-50">
            <div>
                <div className="flex gap-1.5">
                            <img src={CtaImage} alt="" className="h-10 w-10 mt-2"/>
                            <div>
                                <h2 className="font-bold text-2xl text-blue-800">Wanderly</h2>
                                <p>Explore + Travel + Discover</p>
                            </div>
                </div>
            </div>
            <div>
                <b>Quick Links</b>
                <ul>
                    <li>Home</li>
                    <li>Packages</li>
                    <li>About</li>
                    <li>Destinations</li>
                    <li>Contact</li>
                </ul>
            </div>
            <div>
                 <b>Popular Destinations</b>
                <ul>
                    <li>Rajsthan</li>
                    <li>Manali</li>
                    <li>Peris</li>
                    <li>Bali</li>
                    <li>Maldives</li>
                </ul>
            </div>
            <div>
                <b>Contact Info</b>
                <ul>
                    <li><a href="#">123 Travel Street,New Delhi, India</a></li>
                    <li><a href="#">+91 1234567890</a></li>
                    <li><a href="#"></a>info@yourwebsite.com</li>
                </ul>
            </div>
        </div>
    </>
  )
}

export default Footer