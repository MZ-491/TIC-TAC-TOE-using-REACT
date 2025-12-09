import React from 'react'

const Square = (prop) => {
  return (
    <div
    onClick={prop.onclick}
    style={{
        border: "1px solid",
        height: "75px",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }}>{prop.value}</div>
  )
}

export default Square