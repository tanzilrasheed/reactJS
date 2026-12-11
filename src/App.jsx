import { useState } from "react";

function App() {
  let listItems = [
    "do exercise", 
    "don't do exercise", 
    "you should do exercise"
  ]
  function kuchBhi() {
    return <li></li>
  }
  return (
    <>
    <ul>
      <p>this is my todo</p>
      {listItems.map(function(task) {
        return <li>{task}</li>
      })}
    </ul>
    </>
  )
}

export default App;