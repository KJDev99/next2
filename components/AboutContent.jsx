'use client'
import React, { useState } from 'react'

export default function AboutContent() {
    const [count, setCount] = useState(0)
    return (
        <div>
            <h1 className='text-3xl font-bold'>About Page</h1>
            <p className='text-lg'>This is the about page of our shopping next project. Here you can find information about our company and our mission.</p>
            <button className='px-4 py-2 bg-blue-500 text-white rounded' onClick={() => setCount(count + 1)}>Click me</button>
            <p className='text-lg mt-2'>You have clicked the button {count} times.</p>
        </div>
    )
}
