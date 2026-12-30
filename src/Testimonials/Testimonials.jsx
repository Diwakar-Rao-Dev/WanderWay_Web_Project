import { Star } from "lucide-react"
import DkImage from "../assets/DK.jpeg"

const Testimonials = () => {
    return (
        <>
            <div className="pl-60 p-5">
                <p className="pl-93">TESTIMONIALS</p>
                <h2 className="text-4xl font-bold pl-55 p-2">What Our <span className="text-blue-600">Travelers Say</span></h2>
                <div className="h-30 w-200 bg-amber-100 flex gap-3 p-5 ml-13 rounded-xl">
                    <img src={DkImage} alt="DkImage" className="rounded-4xl h-15 w-15 mt-3" />
                    <div>
                        <div className="flex gap-2">
                            <Star className="h-5 w-5 text-amber-400" /><Star className="h-5 w-5 text-amber-400" /><Star className="h-5 w-5 text-amber-400" /><Star className="h-5 w-5 text-amber-400" /><Star className="h-5 w-5 text-amber-400" />
                        </div>
                        <p>"Lorem ipsum dolor sit amet consectetur, adipisicing elit. A illum quae iure sequi officia nihil tempora, nobis recusandae dicta repellat"</p>
                        <b>--Diwakar Rao</b>  <span>Rajsthan Tour</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Testimonials