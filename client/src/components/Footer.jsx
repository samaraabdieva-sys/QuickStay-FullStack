import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='bg-[#F6F9FC] text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32'>
            <div className='flex flex-wrap justify-between gap-12 md:gap-6'>
                <div className='max-w-80'>
                    <img src={assets.logo} alt="логотип" className='mb-4 h-8 md:h-9 invert opacity-80' />
                    <p className='text-sm'>
                        Откройте для себя самые необычные места для проживания: от бутик‑отелей до частных вилл и островов.
                    </p>
                    <div className='flex items-center gap-3 mt-4'>
                        <img src={assets.instagramIcon} alt="instagram-icon" className='w-6' />
                        <img src={assets.facebookIcon} alt="facebook-icon" className='w-6' />
                        <img src={assets.twitterIcon} alt="twitter-icon" className='w-6' />
                        <img src={assets.linkendinIcon} alt="linkedin-icon" className='w-6' />
                    </div>
                </div>

                <div>
                    <p className='font-playfair text-lg text-gray-800'>КОМПАНИЯ</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">О нас</a></li>
                        <li><a href="#">Карьера</a></li>
                        <li><a href="#">Пресса</a></li>
                        <li><a href="#">Блог</a></li>
                        <li><a href="#">Партнёры</a></li>
                    </ul>
                </div>

                <div>
                    <p className='font-playfair text-lg text-gray-800'>ПОДДЕРЖКА</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">Центр помощи</a></li>
                        <li><a href="#">Информация о безопасности</a></li>
                        <li><a href="#">Условия отмены</a></li>
                        <li><a href="#">Связаться с нами</a></li>
                        <li><a href="#">Доступность</a></li>
                    </ul>
                </div>

                <div className='max-w-80'>
                    <p className='font-playfair text-lg text-gray-800'>БУДЬТЕ В КУРСЕ</p>
                    <p className='mt-3 text-sm'>
                        Подпишитесь на рассылку, чтобы получать идеи для путешествий и специальные предложения.
                    </p>
                    <div className='flex items-center mt-4'>
                        <input type="text" className='bg-white rounded-l border border-gray-300 h-9 px-3 outline-none' placeholder='Ваш email' />
                        <button className='flex items-center justify-center bg-black h-9 w-9 aspect-square rounded-r'>
                            <img src={assets.arrowIcon} alt="arrow-icon" className='w-3.5 invert' />
                        </button>
                    </div>
                </div>
            </div>
            <hr className='border-gray-300 mt-8' />
            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} QuickStay. Все права защищены.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Конфиденциальность</a></li>
                    <li><a href="#">Условия</a></li>
                    <li><a href="#">Карта сайта</a></li>
                </ul>
            </div>
        </div>
    )
}

export default Footer;