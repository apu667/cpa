'use client'
import React, { useEffect } from 'react'
import { Button } from "@/components/ui/button"

import { toast } from "sonner"
import { Banknote, DollarSign, User, Wallet } from 'lucide-react'
import Link from 'next/link'

const Hero = () => {

    // Withdrawal Notifications Sequence
    useEffect(() => {
        const withdrawalNotifications = [
            { delay: 1000, name: "John D.", amount: 50 },
            { delay: 10000, name: "Sarah M.", amount: 100 },
            { delay: 20000, name: "Alex K.", amount: 75 },
            { delay: 30000, name: "Mike T.", amount: 150 },
            { delay: 40000, name: "Jessica L.", amount: 50 },
            { delay: 50000, name: "Robert P.", amount: 200 },
            { delay: 60000, name: "Emily R.", amount: 100 },
            { delay: 70000, name: "David S.", amount: 250 },
            { delay: 80000, name: "Lisa W.", amount: 50 },
            { delay: 90000, name: "Kevin B.", amount: 300 },
        ]

        const timeouts = withdrawalNotifications.map(notification =>
            setTimeout(() => {
                // Create custom withdrawal notification
                toast.custom((t) => (
                    <div className="w-full max-w-sm bg-white rounded-xl shadow-2xl border border-green-100 overflow-hidden animate-slideIn">
                        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-500 p-2 rounded-full">
                                    <Wallet className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <div className="font-bold text-green-900">Withdrawal Successful!</div>
                                    <div className="text-sm text-green-700">Instant Payment Processed</div>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-green-700 hover:text-green-900"
                                onClick={() => toast.dismiss(t)}
                            >
                                ✕
                            </Button>
                        </div>

                        <div className="p-4">
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-full">
                                        <User className="h-4 w-4 text-white" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900">{notification.name}</div>
                                        <div className="text-xs text-gray-500">Just now</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-2xl font-bold text-green-600">${notification.amount}</div>
                                    <div className="text-xs text-gray-500">Withdrawn</div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <Banknote className="h-4 w-4 text-green-600" />
                                    <span className="text-gray-700">Payment Method:</span>
                                </div>
                                <span className="font-semibold">Bank Transfer</span>
                            </div>


                        </div>
                    </div>
                ), {
                    duration: 5000,
                    position: "top-right",
                })
            }, notification.delay)
        )

        return () => timeouts.forEach(timeout => clearTimeout(timeout))
    }, [])




    return (
        <div className='flex flex-col md:flex-row max-w-7xl mx-auto px-6 items-center md:items-start pt-[50px] justify-between py-20'>
            {/* left section */}
            <div className='flex flex-col  items-center md:items-start gap-6 max-w-lg '>

                <div className='inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold py-2 px-6 rounded-full mb-4 animate-pulse'>
                    🎉 LIMITED TIME GIVEAWAY 🎉
                </div>
                <Link href="https://singingfiles.com/show.php?l=0&u=2475952&id=69083">
                    <h2 className='text-4xl md:text-6xl font-bold text-gray-900 mb-6'>
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500'>
                            FREE Amazon Gift Cards
                        </span>
                        <br />
                        <span className='text-gray-800'>Up for Grabs!</span>
                    </h2>
                </Link>
                <p className='text-xl text-gray-700 max-w-2xl mx-auto'>
                    Enter our weekly giveaway for a chance to win FREE Amazon gift cards. No purchase necessary!
                </p>
                <div className='hidden md:block'>
                    <div className='flex flex-col sm:flex-row gap-4 mt-2 mt-10'>
                        <Link href="https://singingfiles.com/show.php?l=0&u=2475952&id=69083" className='flex items-center justify-center gap-2 py-3 px-8 cursor-pointer rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1'>
                            <span>🎯 Claim Your Card</span>
                            <span className='text-lg'>→</span>
                        </Link>

                    </div>
                </div>

            </div>
            {/* Right section */}
            <Link href="https://singingfiles.com/show.php?l=0&u=2475952&id=69083" className='flex items-center justify-center max-w-lg relative my-20 md:my-0'>
                {/* Decorative element */}
                <div className='absolute -top-6 -right-6 bg-yellow-100 text-yellow-800 font-bold py-2 px-4 rounded-xl shadow-lg transform rotate-3'>
                    🔥 LIMITED TIME OFFER
                </div>

                <img
                    className='h-[490px] w-auto object-cover bg-white rounded-2xl shadow-2xl hover:scale-[1.02] transition-transform duration-500'
                    src="https://m.media-amazon.com/images/I/A1bmFruTL+L._AC_SX679_.jpg"
                    alt="Amazon Gift Cards Bulk Package - Special Offer"
                />

                {/* Floating badge */}
                <div className='absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold py-2 px-6 rounded-full shadow-xl'>
                    SAVE UP TO 15% ON BULK ORDERS!
                </div>

            </Link>
            <div className='md:hidden'>
                <div className='flex flex-col sm:flex-row gap-4 mt-2 mt-10'>
                    <Link href="https://singingfiles.com/show.php?l=0&u=2475952&id=69083" className='flex items-center justify-center gap-2 py-3 px-8 cursor-pointer rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1'>
                        <span>🎯 Claim Your Card</span>
                        <span className='text-lg'>→</span>
                    </Link>

                </div>
            </div>
        </div>
    )
}

export default Hero