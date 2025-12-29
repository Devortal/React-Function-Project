import React from 'react'


const App = () => {

  

  
  return (
    <div onWheel={(elem)=>{
      console.log(elem.deltaY)
    }}> 
      <div className='div1'></div>
      <div className='div2'></div>
      <div className='div3'></div>



      <input type="Text" onChange={(elem)=>{
        console.log(elem)
      }}></input>    </div>
  )
}

export default App
