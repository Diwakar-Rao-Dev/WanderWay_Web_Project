import { AudioWaveform, Headset, Plane, ShieldCheck } from "lucide-react"


const WhyChooseUs = () => {
  return (
    <>
    <div className="bg-blue-200">
        <div className="pl-20 mt-7 ">
            <p className="pt-5 pl-2">WHY CHOOSE US</p>
            <h2 className="text-4xl font-bold p-2">Your Trusted <span className="text-blue-700 p-2">Trevel Partner</span></h2>
            <p className="pl-2">We make travel simple, safe and memorable with the best service and personalized experiences.</p>

            <div className="flex justify-evenly pb-5">
                <div className="h-30 w-50">
                    <Plane className="bg-emerald-600 text-amber-50 m-2 rounded-4xl h-10 w-10 p-2"/>
                    <b>Best Travel Deals</b>
                    <p>Get the best places on flights, hotels and packages.</p>    
                </div>    
                <div className="h-30 w-50">
                    <Headset className="bg-indigo-700 text-amber-50 m-2 rounded-4xl h-10 w-10 p-2"/>
                    <b>24/7 Support</b>
                    <p>We're always here to help you</p>    
                </div>    
                <div className="h-30 w-50">
                    <ShieldCheck className="bg-blue-500 text-amber-50 m-2 rounded-4xl h-10 w-10 p-2"/>
                    <b>Safe & Secure</b>
                    <p>Your Safety is our priority</p>    
                </div>    
                <div className="h-30 w-50">
                    <AudioWaveform className="bg-green-500 text-amber-50 m-2 rounded-4xl h-10 w-10 p-2"/>
                    <b>Customized Packages</b>
                    <p>Tailor-made trips as per your needs.</p>    
                </div>    
            </div>    
        </div>    
        <div><img src="" alt="" /></div>    
    </div>    
    </>
  )
}

export default WhyChooseUs