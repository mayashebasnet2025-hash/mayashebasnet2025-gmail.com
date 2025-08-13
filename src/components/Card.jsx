

const Card = ({ name, discount, rating, price, img }) => {
  return (
    <div className='w-2xs flex flex-col gap-5 cursor-pointer group'>
      <div className='relative w-full h-[200px] bg-white rounded-md'>
        <img className='w-full h-full object-contain' src={img} alt={name} />
        <div className='absolute text-white top-2 left-2 text-xs py-1 px-3 bg-red-500 rounded-md'>
          <span>{discount}</span>
        </div>
      </div>
      <div className='flex flex-col gap-2'>
        <span className='font-md'>{name}</span>
        <span className='text-[#DB4444] font-medium'>${price} <del className='opacity-70 text-black/50'>$140</del></span>
        <div className='flex items-center gap-1'>
          {/* Placeholder for stars, you can replace with actual star icons */}
          <span>⭐⭐⭐⭐⭐</span>
          <span className='ml-2 text-xs text-black/50 font-medium'>{rating}</span>
        </div> 
        <div className=" flex justify-end px-4 py-2  bg-red-600 font-semibold text-white hover:bg-amber-800"> 
          <span> ADD TO CARD</span>
        </div>
      </div>
    </div>
  );
}

export default Card
