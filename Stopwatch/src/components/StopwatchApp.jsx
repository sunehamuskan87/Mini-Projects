import React, { useState } from 'react'

const StopwatchApp = () => {
   const [show, setShow] = useState(false);

   function handleClick() {
    setShow(!show);
   }

  return (
    <div>
      <button onClick={handleClick}>{show === false? 'Show Message' : 'Hide Message'}</button>
      {show === true? (<p>I love coding</p>) : ('')}
    </div>
  )
}

export default StopwatchApp
