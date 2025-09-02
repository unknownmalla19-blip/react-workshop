import React from 'react'
 
const Mood = () => {
    const [Mood, setMood] = React.useState('')
 
    const Happy = () => {
        setMood('😊')
    }
 
    const Sad = ()=> {
        setMood('😢')}
 
    const LOL = () => {
        setMood ('😭')}
   
  return (
    <div>
        <h1> Mood:{Mood}</h1>
        <button onClick={Happy}>Happy</button>
        <button onClick={Sad}>Sad</button>
        <button onClick={LOL}>LOL</button>
    </div>
  )
}
 
export default Mood