import React from 'react'
import Link from 'next/link'

export default function NavBarMain(){
return(
    <>
    <div className='text-center '>
        <Link href="/" className="hover:underline font-bold">Home</Link>
        <Link href="/about" className="hover:underline font-bold">About</Link>
        <Link href="/contact" className="hover:underline font-bold">Contact</Link>
    </div>
    </>
);
}

