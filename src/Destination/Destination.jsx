import FirstImage from "../assets/manali.jpg"
import SecondImage from "../assets/malavdip.jpg"
import ThitdImage from "../assets/peris.jpg"
import FourthImage from "../assets/balli.jpg"
import { ArrowRight, Astroid, Star } from "lucide-react"

const Destination = () => {
    return (
        <>
            <div className="pt-15">
                <div className="ml-120">
                <p className="ml-30 pt-2">TOP DESTINATIONS</p>
                <h2 className="text-3xl font-bold ml-10 p-3">Popular <span className="text-blue-500">Destinations</span> </h2>
                <p className="pb-5">Explore our handpicked destinations around the world.</p>
                </div>
                <div className="flex justify-evenly pb-7">
                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={FirstImage} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Manali</b>
                            <p>Himachal Pradesh</p>
                            <p className="flex gap-1.5"><Star className="h-5 w-5 text-amber-400"/><Astroid className="h-4 w-4 text-amber-400 mt-1"/>4.8(1.2K Reviews)</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.8,999</b>
                                    <p>3days / 2 Nights</p>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={SecondImage} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Maldives</b>
                            <p>International</p>
                            <p className="flex gap-1.5"><Star className="h-5 w-5 text-amber-400"/><Astroid className="h-4 w-4 text-amber-400 mt-1"/>4.9(2.1K Reviews)</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.55,999</b>
                                    <p>4days / 3 Nights</p>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={ThitdImage} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                            <b>Paris</b>
                            <p>France</p>
                            <p className="flex gap-1.5"><Star className="h-5 w-5 text-amber-400"/><Astroid className="h-4 w-4 text-amber-400 mt-1"/>4.8(980 Reviews)</p>
                            <div className="flex justify-between pr-3">
                                <div> 
                                    <b className="text-blue-800">Rs.72,999</b>
                                    <p>5days / 4 Nights</p>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>   
                            </div>
                        </div>
                    </div>

                    <div className="shadow-2xl rounded-2xl">
                        <div>
                            <img src={FourthImage} alt="" className="h-45 w-75 rounded-t-2xl"/>
                        </div>
                        <div className="p-5">
                           <b>Bali</b>
                            <p>Indonesia</p>
                            <p className="flex gap-1.5"><Star className="h-5 w-5 text-amber-400"/><Astroid className="h-4 w-4 text-amber-400 mt-1"/>4.7(1.5K Reviews)</p>
                            <div className="flex justify-between pr-3">
                                <div>
                                    <b className="text-blue-800">Rs.35,999</b>
                                    <p>4days / 3 Nights</p>
                                </div>
                                <div>
                                    <ArrowRight className="bg-blue-100 text-blue-400 rounded-4xl h-10 w-10 p-3"/>
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Destination