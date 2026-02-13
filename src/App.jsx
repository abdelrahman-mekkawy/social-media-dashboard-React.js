import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MyComponent from "./components/MyComponent" 
import StatCard from "./components/StateCard"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  <h1 className="page-title">
      Your social media dashboard
      </h1>      <div className="dashboard">
        <MyComponent/>
        <StatCard label="المشاهدات اليوم" value="2,345" change="+3.45%" isNegative={false} />
        <StatCard label="المشتركين الجدد" value="123" change="-1.25%" isNegative={true} />
        <StatCard label="إجمالي الأرباح" value="$5,678" change="+4.12%" isNegative={false} />
      </div>
    </>
  )
}

export default App
