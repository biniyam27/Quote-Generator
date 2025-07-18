import React, { useEffect, useState } from 'react'
import quotes from '../Quotes json file.json'
import './quote.css'
function Quote() {
   const [data,setData]=useState({});
   
  const HandelQuote=()=>{
    setData(quotes[Math.floor(Math.random()*quotes.length)])
  }
useEffect(()=>{
   HandelQuote();
  },[])

  return (
  <div className='quote'>
    <h1>Motivational Quote</h1>
    <div className="container">
     <div className="data">
    <h4>"{data.quote}"</h4>
     <h2>..{data.author}..</h2>
   </div>
   <button className='btn' onClick={HandelQuote}>Generate</button>
    </div>
   
  </div>
  )
}

export default Quote
