import React from 'react'

const Navbar = () => {
    return (
        <div className='py-4 border-b backdrop-blur-2xl'>
            <div className='flex max-w-7xl mx-auto px-6 items-center justify-between'>
                {/* logo section */}
                <div className='flex items-center justify-center'>
                    <img
                        className='h-10 w-auto'
                        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/960px-Amazon_logo.svg.png?20250504041148" alt="" />
                </div>
                {/* cta button section */}
                <div className='flex items-center justify-center'>
                    <img
                    className='h-10 w-10 rounded-full overflow-hidden'
                    src="https://huuray.com/wp-content/uploads/2023/02/amazon-gift-card-1.png" alt="logo" />
                </div>
            </div>
        </div>
    )
}

export default Navbar