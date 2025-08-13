import  vector  from "../assets/icons/Vector.svg";

const TopOffer = () => {
  return (

    <div className='w-full bg-black text-white  text-sm px-10 md:px-100  h-[70px] flex items-center justify-between '>
        <span>
           Summer Sale for All Swim Suits And Free Express Delivery- <strong> OFF 50%!</strong>
           <span className="ml-2 underline"> ShopNow</span>
        </span>
<div className=' flex items-center gap-2'> 
  <img src={ vector} alt="vector icon " className="w-4 h-4"/>
  
  <span> English</span>
      </div>
    </div>
  )
}

export default TopOffer;
