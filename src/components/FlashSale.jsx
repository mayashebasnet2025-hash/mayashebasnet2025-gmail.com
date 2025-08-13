import Card from './Card';
import SwiperComp from './SwiperComp';
import productImg1 from '../assets/icons/game.svg';
import productImg2 from '../assets/icons/Heart.svg';
import productImg3 from '../assets/icons/user.svg';
import productImg4 from '../assets/icons/side.svg';
import left from '../assets/icons/left.svg';
import right from '../assets/icons/right.svg';

const FlashSale = () => {
  const productData = [
    {
      name: 'product 1',
      price: '1200',
      discount: '20%',
      rating: '4.5',
      img: productImg1,
    },
    {
      name: 'product 2',
      price: '1000',
      discount: '10%',
      rating: '4.1',
      img: productImg2,
    },
    {
      name: 'product 3',
      price: '900',
      discount: '70%',
      rating: '4.9',
      img: productImg3,
    },
    {
      name: 'product 4',
      price: '600',
      discount: '80%',
      rating: '4.1',
      img: productImg4,
    },
    {

      name: 'product 5',
      price: '600',
      discount: '80%',
      rating: '4.1',
      img: productImg4,
    },
    {
      name: 'product 6',
      price: '300',
      discount: '80%',
      rating: '4.1',
      img: productImg4,
    },
{
  name: 'product 7',
      price: '200',
      discount: '80%',
      rating: '5.1',
      img: productImg4,
},
{
  name: 'product 8',
      price: '100',
      discount: '80%',
      rating: '5.1',
     img: productImg4,
},
{
  name: 'product 9',
      price: '50',
      discount: '80%',
      rating: '5.1',
      img: productImg4,
},
{
  name: 'product 10',
      price: '600',
      discount: '80%',
      rating: '5.1',
      img: productImg4,
}
  ];

  return (
    <div className='container flex flex-col gap-12 mx-auto px-8'>
      <div className='flex flex-col gap-3'>
        <div className='flex items-center gap-3 h-9'>
          <div className='w-3 h-full rounded-md bg-[#DB4444]' />
          <span className='text-[#DB4444] font-medium'>Today's</span>
        </div>
        <div className='w-full flex'>
          <span className='text-black font-bold text-4xl'>FlashSale</span>
        </div>
      </div>
      <SwiperComp products={productData.filter(product => !!product.img)} leftArrow={left} rightArrow={right} />
      <div className='w-full flex justify-center mt-12'>
        <button className='bg-[#DB4444] text-white px-7 py-3 cursor-pointer rounded-md'>
          View All Categories
        </button>
      </div>
    </div>
  );
};

export default FlashSale;