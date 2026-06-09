import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'

const NewsLetter = () => {
    return (
        <div className='flex flex-col items-center max-w-5xl lg:w-full rounded-2xl px-4 py-12 md:py-16 mx-2 lg:mx-auto my-30 bg-gray-900 text-white'>
            <Title title="Будьте в курсе" subTitle="Подпишитесь на рассылку, чтобы первыми узнавать о новых направлениях, эксклюзивах и идеях для путешествий." />
            <div className='flex flex-col md:flex-row items-center justify-center gap-4 mt-6'>
                <input type="text" className='bg-white/10 px-4 py-2.5 border border-white/20 rounded outline-none max-w-66 w-full' placeholder='Введите ваш email' />
                <button className='flex items-center justify-center gap-2 group bg-black px-4 md:px-7 py-2.5 rounded active:scale-95 transition-all'>
                    Подписаться
                    <img src={assets.arrowIcon} alt="иконка стрелки" className='w-3.5 invert group-hover:translate-x-1 transition-all' />
                </button>
            </div>
            <p className='text-gray-500 mt-6 text-xs text-center'>Подписываясь, вы соглашаетесь с нашей Политикой конфиденциальности и даёте согласие на получение уведомлений.</p>
        </div>
    )
}

export default NewsLetter