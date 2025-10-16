import React from 'react'

const Content4 = ({ number, setNumber }) => {
  return (
    <div className='w-full m-auto relative'>
      <span className='absolute top-[300px] left-[1275px] text-3xl font-bold'>Counter 4</span>
      <p className='absolute top-[200px] left-[1320px] text-4xl'> {number}</p>
      <div className="div flex gap-5 absolute top-[351px] left-[1180px]">
        <button
          className='w-[150px] h-[40px] rounded-2xl border-none bg-[green] text-2xl text-[#ffff]'
          onClick={() => setNumber(number + 1)}
        >
          plus
        </button>
        <button
          className='w-[150px] h-[40px] rounded-2xl border-none bg-[red] text-2xl text-[#ffff]'
          onClick={() => setNumber(number > 0 ? number - 1 : 0)}
        >
          mines
        </button>
      </div>
    </div>
  )
}

export default Content4