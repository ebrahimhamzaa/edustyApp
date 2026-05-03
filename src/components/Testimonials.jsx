import React from 'react'
import Title from './Title'
// import Swiper from 'swiper';
import { SwiperSlide, Swiper } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import user1 from "../assets/user-1-dp2DpvM_.png"
import user2 from "../assets/user-2-UK2CIdqi.png"
import user3 from "../assets/user-3-BHRQSl0V.png"
import user4 from "../assets/user-4-njZdDe5j.png"


export default function Testimonials() {
    return (
        <div id="testimonials" className='container-app py-15  '>
            <Title text={"TESTIMONIALS"} title={"What Student Says"} />
            <div className='w-full max-w-4xl mx-auto py-10  mt-7 '>
                <Swiper
                    className='shadow p-4'
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={20}

                    navigation
                    pagination={{ clickable: true }}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                >

                    <SwiperSlide className='bg-white shadow-2xl p-4 rounded-2xl' >
                        <div className='flex items-center gap-3'>
                            <img src={user1} alt="user" className='w-13 h-13 rounded-full border-3 border-primary' />
                            <div>
                                <h3 className='text-secondary font-bold text-xl'>Emily Williams</h3>
                                <span className='text-sm text-gray-600'>Edusity, USA</span>
                            </div>
                        </div>
                        <p className='mt-3 text-gray-500'>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>

                    </SwiperSlide>
                    <SwiperSlide className='bg-white shadow-2xl p-4 rounded-2xl' >
                        <div className='flex items-center gap-3'>
                            <img src={user2} alt="user" className='w-13 h-13 rounded-full border-3 border-primary' />
                            <div>
                                <h3 className='text-secondary font-bold text-xl'>William Jackson</h3>
                                <span className='text-sm text-gray-600'>Edusity, USA</span>
                            </div>
                        </div>
                        <p className='mt-3 text-gray-500'>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>

                    </SwiperSlide>
                    <SwiperSlide className='bg-white shadow-2xl p-4 rounded-2xl' >
                        <div className='flex items-center gap-3'>
                            <img src={user3} alt="user" className='w-13 h-13 rounded-full border-3 border-primary' />
                            <div>
                                <h3 className='text-secondary font-bold text-xl'>Emily Williams</h3>
                                <span className='text-sm text-gray-600'>Edusity, USA</span>
                            </div>
                        </div>
                        <p className='mt-3 text-gray-500'>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>

                    </SwiperSlide>
                    <SwiperSlide className='bg-white shadow-2xl p-4 rounded-2xl' >
                        <div className='flex items-center gap-3'>
                            <img src={user4} alt="user" className='w-13 h-13 rounded-full border-3 border-primary' />
                            <div>
                                <h3 className='text-secondary font-bold text-xl'>William Jackson</h3>
                                <span className='text-sm text-gray-600'>Edusity, USA</span>
                            </div>
                        </div>
                        <p className='mt-3 text-gray-500'>Choosing to pursue my degree at Edusity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.</p>

                    </SwiperSlide>



                </Swiper>

            </div>


        </div>
    )
}
