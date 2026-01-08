import React from 'react'
import { Image } from 'react-bootstrap';
import Carousel from 'react-bootstrap/Carousel';
import Footer from './Footer';

const HomeCarousel = () => {
  return (
    <div className='mb-5'>


            <Carousel className="relative w-full"    > 
      <Carousel.Item interval={1000}>
        <Image  style={{height:"500px",objectFit:"cover" ,width:"100%"}} src='https://i.pinimg.com/1200x/4e/39/59/4e3959e9cbee5ebcefe06afe6a876fec.jpg'/>
        <Carousel.Caption>
       
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500}>
        <Image style={{height:"500px",objectFit:"cover",width:"100%"}}  src='https://i.pinimg.com/736x/98/33/10/983310c721ff14b6e8a647a949ac9187.jpg'/>
        <Carousel.Caption>
     
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500}>
        <Image  style={{height:"500px",objectFit:"cover",width:"100%"}}  src='https://i.pinimg.com/1200x/d4/51/79/d451795800f90504f4de3188ab064361.jpg'/>
        <Carousel.Caption>
      
        </Carousel.Caption>
      </Carousel.Item>
            <Carousel.Item interval={500}>
        <Image style={{height:"500px",objectFit:"cover", width:"100%"}}  src='https://i.pinimg.com/1200x/9d/e1/a0/9de1a04d2e76d3f8fa6c7f4062cdbcec.jpg'/>
        <Carousel.Caption>
  
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    
    </div>
  )
}

export default HomeCarousel