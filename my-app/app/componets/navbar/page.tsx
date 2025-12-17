
import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div>
      <div className='flex justify-between items-center mx-auto px-4 py-4 max-w-5xl'>
        <div>
          <h1 className="font-bold text-slate-600 dark:text-slate-300 text-2xl tracking-tight">My App</h1>
        </div>
        <div className='flex gap-4'>
          <Link href="/" className='text-slate-600 dark:text-slate-300'>Home</Link>
          <Link href="/about" className='text-slate-600 dark:text-slate-300'>About</Link>
          <Link href="/contact" className='text-slate-600 dark:text-slate-300'>Contact</Link>
        </div>
      </div>
    </div>
  );
};

export default page;
