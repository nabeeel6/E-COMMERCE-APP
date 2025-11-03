import React from 'react'
import { carousel2, carousel3, carousel4, logoCarousel } from '../Assets/images'

export default function Carousel() {
  return (
   <div className='Container'> 

<div id="carouselExample" class="carousel slide" style={{width:'90%',height:'50vh',marginLeft:'5%',marginTop:'3vh'}}>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={logoCarousel} class="d-block w-100 " alt="..." st/>
    </div>
    <div class="carousel-item">
      <img src={carousel2} class="d-block w-100" alt="..."style={{height:'480px'}}/>
    </div>
    <div class="carousel-item">
      <img src={carousel3} class="d-block w-100" alt="..."style={{height:'480px'}}/>
    </div>
     <div class="carousel-item">
      <img src={carousel4} class="d-block w-100" alt="..."style={{height:'480px'}}/>
    </div>
  </div>
  <button class="carousel-control-prev " type="button" data-bs-target="#carouselExample" data-bs-slide="prev" style={{marginTop:'110px'}}>
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next" style={{marginTop:'110px'}}>
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>


   </div>
  )
}
