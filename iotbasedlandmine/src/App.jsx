import React from 'react'

const App = () => {

  const newlist = [1, 2, 3, 4, 5]

  return (
    <div>
      {
        newlist.map((i)=>{
        return <h1>{i}</h1>
      })
      }
    </div>
  )
}

export default App