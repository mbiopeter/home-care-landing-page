import React from 'react'
import ScrollInView from './ScrollView'

const Header = ({title, desc}) => {
    return (
        <ScrollInView  direction="top" delay={0.1}>
            <div className='w-full mt-20 flex justify-center overflow-hidden'>
                <div className="text-center flex flex-col items-center justify-center lg:max-w-2xl">
                    <h2 className="text-3xl pb-2 md:text-4xl font-bold text-gray-900">
                        {title}
                    </h2>
                    <p className="text-gray-700 w-[80%] text-[16px] text-lg leading-relaxed mb-4">{desc}</p>
                </div>
            </div>
        </ScrollInView>
    )
}

export default Header
