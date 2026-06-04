import Link from 'next/link'
import React from 'react'

export default function Navbar() {
    return (
        <header className="text-gray-600 body-font">
            <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                <a className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
                    <span className="ml-3 text-xl">Tailblocks</span>
                </a>
                <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
                    <Link href={'/'} className="mr-5 hover:text-gray-900">Home</Link>
                    <Link href={'/about'} className="mr-5 hover:text-gray-900">About</Link>
                    <Link href={'/products'} className="mr-5 hover:text-gray-900">Products</Link>
                    <Link href={'/contact'} className="mr-5 hover:text-gray-900">Contact</Link>
                </nav>

            </div>
        </header>
    )
}
