import React from 'react'

function Profilecard(props) {
  return (
    <div>
        <h1>name:{props.name}</h1>
        <h2>age:{props.age}</h2>
        <h2>hobby:{props.hobby}</h2>
    </div>
  )
}

export default Profilecard