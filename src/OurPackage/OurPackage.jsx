import HeroImage from "../assets/Himachal.jpg"
import HeroImage2 from "../assets/kerala.jpg"
import HeroImage3 from "../assets/Rajsthan.jpg"
import HeroImage4 from "../assets/europe.jpg"
import { ArrowRight } from "lucide-react"


const OurPackage = () => {
  return (
    <>
    <div className="p-10 ml-70">
        <p className="pl-70">OUR PACKAGES</p>
        <h2 className="text-4xl font-bold pl-30">Browse Our <span className="text-blue-600">Travel Packages</span></h2>
        <p className="pl-25">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, maiores?</p>
    </div>
         <div className="flex justify-evenly">

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={HeroImage} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Himachal Tour</b>
                            <p>5 Days / 4 Nights</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.12,999</b>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={HeroImage2} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Kerala</b>
                            <p>4 Days / 3 Nights</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.14,999</b>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={HeroImage3} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Rajastan Tour</b>
                            <p>6 Days / 5 Nights</p>
                            <div className="flex justify-between pr-3">
                                <div> 
                                    <b className="text-blue-800">Rs.18,999</b>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>   
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={HeroImage4} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                           <b>Europe</b>
                            <p>8 Days / 7 Nights</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.89,999</b>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
    </>
  )
}

export default OurPackage