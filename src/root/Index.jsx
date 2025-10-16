import React, { useState } from 'react'
import Content from '../components/content/Content'
import Content2 from '../components/content2/Content2'
import Content3 from '../components/content3/Content3'
import Content4 from '../components/content4/Content4'

const Index = () => {

  const [count, setCount] = useState(0);
  const [select, setSelect] = useState(1); 

  const change = (e) => {
    setSelect(Number(e.target.value));
  };

  const add = () => {
    setCount(count + select);
  };


  return (
    <div>
      <Content number={count} setNumber={setCount} />
      <Content2 number={count} setNumber={setCount} />
      <Content3 number={count} setNumber={setCount} />
      <Content4 number={count} setNumber={setCount} />

      <div className="select w-[400px] h-[200px] ml-[700px] mt-[30px]">
        <select className='text-2xl'   value={select}
          onChange={change}>
          <option value="1">plus 1</option>
          <option value="5">plus 5</option>
          <option value="10"><button>plus 10</button></option>
          <option value="20"><button>plus 20</button></option>
          <option value="30"><button>plus 30</button></option>
        </select>
        <button
          onClick={add}
          className='px-4 py-2 bg-green-600 text-white rounded-md ml-[30px]'
        >
          Add
        </button>
        <button
          onClick={()=> setCount(0)}
          className='px-4 py-2 bg-red-600 text-white rounded-md ml-[30px]'
        >
          Restart
        </button>
      </div>

    </div>
  )
}

export default Index;