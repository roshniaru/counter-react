import React from 'react'

function Login(props) {
    console.log(props.isLoggedin)
    if (props.isLoggedin === true)
        return (
            <div>
                you are logged in !
            </div>
        )
    else {
        return (
            <div>
                you are not logged in !
            </div>
        )
    }
}

export default Login