import React from 'react'

function Footer() {
  return (
    <>
      <div className="relative">
            {/* Overlay for background image opacity */}
            <div className="absolute inset-0 bg-black opacity-10 z-0"></div>
            <footer className="relative z-10 bg-[url('https://www.shutterstock.com/image-vector/this-modern-abstract-highspeed-motion-600nw-2456433529.jpg')] bg-cover bg-center bg-gray-200 text-gray-300 py-10 px-6 md:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 ">

                    {/* Logo and Description */}
                    <div className='flex justify-center'>
                        <div className='m-2'>
                            <img src="favicon.png" alt="no-image" srcSet="" style={{ width: "200px", height: "200px" }} />
                        </div>

                    </div>

                    {/* Navigation Links */}

                    <div className="grid grid-cols-2 gap-5 ">

                        <div className='text-white-100'>
                            <h3 className="text-3xl font-semibold text-white-900 mb-2 ">Explore</h3>
                            <ul className="space-y-2 text-lg ">
                                <li><a href="#" className="hover:text-green-400">Contact Us</a></li>
                                <li><a href="#" className="hover:text-green-400">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-green-400">FAQ</a></li>
                                <li><a href="#" className="hover:text-green-400">Premium</a></li>
                                <li><a href="#" className="hover:text-green-400">Privacy Policy</a></li>
                            </ul>
                        </div>
                        <div className='text-white-100'>
                            <h3 className="text-3xl font-semibold text-white mb-2">Highlights</h3>
                            <ul className="space-y-2 text-lg">
                                <li><a href="#" className="hover:text-green-400">You Must Watch</a></li>
                                <li><a href="#" className="hover:text-green-400">Recent Release</a></li>
                                <li><a href="#" className="hover:text-green-400">Top IMDB</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-3xl font-semibold text-white mb-4 ">Stay Connected</h3>
                        <form className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 rounded bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-yellow-600"
                            />
                            <button
                                type="submit"
                                className="bg-cyan-700 hover:bg-green-800 text-white px-4 py-2 rounded"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-10 border-t border-red-700 pt-6 text-center text-sm text-gray-200">
                    Copyright @2025 All rights Reserved | The website is made by CineSnob
                </div>
            </footer>
        </div>
    </>
  )
}

export default Footer
