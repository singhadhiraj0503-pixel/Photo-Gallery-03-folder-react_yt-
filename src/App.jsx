import React, { useEffect, useState } from 'react'
import axios from "axios";
import Card from './component/Card';

const App = () => {

  const [userData, setuserData] = useState([])

  const [index, setindex] = useState(1)

  let getData= async ()=>{
    let response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=100`)
    setuserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  return (
    <main className='w-full min-h-screen bg-amber-200 p-4 text-center'>

      <h1 className='text-4xl font-bold italic'>Photo Gallery</h1>

      {/* <button className='w-fit bg-green-700 text-white p-4 rounded-2xl text-xl font-semibold active:scale-[0.95]'
      onClick={getData}>Get Data</button> */}

      <div className="cards w-full min-h-screen bg-amber-700 p-4 mt-5 flex items-center justify-evenly gap-5 flex-wrap text-center font-semibold text-xl italic rounded-2xl">
        {userData.map(function(elem,idx){
          // console.log(elem);
          
          return <div key={idx}>
            <a href={elem.url}>
              <Card dl_url={elem.download_url} author={elem.author} />
            </a>
          </div>
        })}
      </div>

      <div className='w-full mt-5 flex items-center justify-center gap-10'>
        <button className='p-4 text-xl font-bold bg-amber-600 rounded-2xl active:scale-[0.95]'
        onClick={()=>{
          if(index>1){
            setindex(index-1)
          }
          console.log(index);
          
        }}>Prev</button>

        <h4 className='font-bold text-2xl'>Page {index}</h4>

        <button className='p-4 text-xl font-bold bg-amber-600 rounded-2xl active:scale-[0.95]'
        onClick={()=>{
          setindex(index+1)
          console.log(index);
          
        }}>Next</button>
      </div>

    </main>
  )
}

export default App