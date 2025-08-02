import React from 'react'
import { Button } from '../components/ui/button'
import { HyperText } from '../components/magicui/hyper-text'
import { InteractiveHoverButton } from '../components/magicui/interactive-hover-button'

const NavBar = React.forwardRef((props, ref) => {
  return (
    <div
      ref={ref}
      className='w-full bg-zinc-900 px-4 py-4 flex items-center justify-between '
    >
      <div className='w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between border border-zinc-600 px-4 py-2 rounded-2xl gap-4 md:gap-0'>
        {/* Logo */}
        <h1 className='text-2xl sm:text-3xl font-light text-zinc-100 tracking-tighter'>
          <span className='font-bold'>Z</span>ubo
        </h1>

        {/* Links */}
        <div className='flex flex-col md:flex-row items-center gap-3 md:gap-5'>
          {['About', 'Dev', 'Contact'].map((val, ind) => (
            <a
              key={ind}
              href={`/${val.toLowerCase()}`}
              className='text-white tracking-tight text-sm md:text-sm'
            >
              <HyperText className='font-light hover:font-medium text-sm transition-all'>
                {val}
              </HyperText>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div>
          <a href='/login'>
            <InteractiveHoverButton
              className='cursor-pointer text-sm w-full md:w-auto'
              variant='outline'
            >
              Get Started
            </InteractiveHoverButton>
          </a>
        </div>
      </div>
    </div>
  )
})

export default NavBar
