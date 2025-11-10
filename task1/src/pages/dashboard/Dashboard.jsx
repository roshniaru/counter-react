import {useState} from 'react'

function subscribebtn() {
    const[isSubscribed,setIsSubscribe]= useState(false);
  return (
    <div >
    <button onClick={() => setIsSubscribe(!isSubscribed)}> {isSubscribed ? 'unsubscribe' : 'subscribe'}</button>
    </div>
  );
}

export default subscribebtn