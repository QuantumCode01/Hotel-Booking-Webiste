import React from 'react'
import { assets } from '../assets/assets'
export default function Footer() {
  return (
     <div className='text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32 bg-[#E4EEF84F]'>
            <div className='flex flex-wrap justify-between gap-12 md:gap-6'>
                <div className='max-w-80'>
                    <img src={assets.logo} alt="logo" className='mb-4 h-8 md:h-9 invert' />
                    <p className='text-sm font-inter'>
                        Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands.
                    </p>
                    <div className='flex items-center gap-3 mt-4'>
                        {/* Instagram */}
                        <img src={assets.instagramIcon} alt="instagram" />
                        {/* <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zM4.5 7.75A3.25 3.25 0 017.75 4.5h8.5a3.25 3.25 0 013.25 3.25v8.5a3.25 3.25 0 01-3.25 3.25h-8.5a3.25 3.25 0 01-3.25-3.25v-8.5zm9.5 1a4 4 0 11-4 4 4 4 0 014-4zm0 1.5a2.5 2.5 0 102.5 2.5 2.5 2.5 0 00-2.5-2.5zm3.5-.75a.75.75 0 11.75-.75.75.75 0 01-.75.75z" />
                        </svg> */}
                        {/* Facebook */}
                        <img src={assets.twitterIcon} alt="twittericon" />
                        {/* Twitter */}
                        <img src={assets.facebookIcon} alt="facebookicon" />
                        {/* LinkedIn */}
                        <img src={assets.linkendinIcon} alt="linkedin" />
                    </div>
                </div>

                <div>
                    <p className='text-lg text-[#6B7280] font-playfair'>COMPANY</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm '>
                        <li><a href="#"  >About</a></li>
                        <li><a href="#" >Careers</a></li>
                        <li><a href="#" >Press</a></li>
                        <li><a href="#" >Blog</a></li>
                        <li><a href="#" >Partners</a></li>
                    </ul>
                </div>

                <div>
                    <p className='text-lg text-[#6B7280] font-playfair'>SUPPORT</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#" >Help Center</a></li>
                        <li><a href="#" >Safety Information</a></li>
                        <li><a href="#" >Cancellation Options</a></li>
                        <li><a href="#" >Contact Us</a></li>
                        <li><a href="#" >Accessibility</a></li>
                    </ul>
                </div>

                <div className='max-w-80'>
                    <p className='text-lg text-[#6B7280] font-playfair'>STAY UPDATED</p>
                    <p className='mt-3 text-sm '>
                        Subscribe to our newsletter for inspiration and special offers.
                    </p>
                    <div className='flex items-center mt-4'>
                        <input type="text" className='bg-white rounded-l border border-gray-300 h-9 px-3 outline-none' placeholder='Your email' />
                        <button className='flex items-center justify-center bg-black h-9 w-9 aspect-square rounded-r'>
                            <img src={assets.arrowIcon} alt="arrowIcon" className='invert' />
                        </button>
                    </div>
                </div>
            </div>
            <hr className='border-gray-300 mt-8' />
            <div className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} QuickStay. All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#"  >Privacy</a></li>
                    <li><a href="#" >Terms</a></li>
                    <li><a href="#" >Sitemap</a></li>
                </ul>
            </div>
        </div>
  )
}
