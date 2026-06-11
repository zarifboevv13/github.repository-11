import { useState } from 'react'
import Salom from './components/Salom'
import Hisoblagich from './components/Hisoblagich'
import FoydalanuvchiKarti from './components/FoydalanuvchiKarti'
import Salomlashuv from './components/Salomlashuv'
import DynamicUser from './components/DynamicUser'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Salom />
      <Hisoblagich />
      <FoydalanuvchiKarti />
      <Salomlashuv />
      <DynamicUser />
    </>
  )
}

export default App