import  { useState } from 'react'

function Components() {
  const [count, setCount]=useState(0)
  return (
    <div>
      <h1>{count}</h1>
<button onClick={() => setCount( count+1)}>
  like 
</button>
<button onClick ={()=> setCount(count-1)}> dislike

</button>



 </div>
  );
} 



export default Components;

