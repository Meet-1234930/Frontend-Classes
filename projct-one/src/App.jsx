import {useState} from 'react'
import './App.css'
import EventTodo from '.EventTodo'
// import Header from'./components/Header.jsx'
// import Footer from './components/footer.jsx'
// import Registration from './components/Registration.jsx'


// function App() {
//   const y=[2024,2025,2026]
//   const c={namee:"KIET",location:"Ghaziabad",estdyear:1998}
function App(){
  const[count,setCount]=useState(0)
  
  return (
    <div>
    <EventTodo/>
    </div>
  )
}

export default App
