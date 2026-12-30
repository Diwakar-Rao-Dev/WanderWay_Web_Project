import { CalendarDays, MapPin, UsersRound } from "lucide-react"



const HeroSection = () => {
  return (
    <>
      <div className="ml-20 pt-13">
        <p className="text-amber-50 p-1">DISCOVER AMAZING PLACES</p>
        <h1 className="text-7xl font-bold text-amber-50 pl-2">Travel</h1>
        <h2 className="text-6xl font-bold text-amber-400 pl-7">The World</h2>
        <p className="text-amber-50 w-150 pt-2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Error minima doloribus repudiandae suscipit. Tenetur nulla expedita harum iusto maxime, quasi sapiente mollitia blanditiis. Magni neque laboriosam nostrum aliquid. Mollitia.</p>
        <button className="bg-orange-600 text-amber-50 h-11 w-55 rounded-3xl mt-5 ml-10">Explore Packages</button>
      </div>
      <div className="flex justify-evenly items-center bg-white h-30 w-250 ml-40 mt-25 rounded-2xl shadow">
          <div className="flex gap-5">
            <MapPin className="mt-4 text-blue-300"/>
            <div>
              <b>Where to?</b>
              <p>Select Destination</p>
            </div>
          </div>

          <div className="flex gap-5"> 
            <CalendarDays className="mt-4 text-blue-400"/>
            <div>
              <b>Travel Date</b>
              <p>Select Date</p>
            </div>
          </div>

          <div className="flex gap-5">
            <UsersRound className="mt-4 text-blue-500"/>
            <div>
              <b>Travelers</b>
              <p>2 People</p>
            </div>
          </div>

          <button className="bg-blue-700 text-amber-50 h-10 w-40 rounded-3xl">Search Now</button>
      </div>
    </>
  )
}

export default HeroSection