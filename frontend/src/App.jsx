import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HomePage from './landing_page/home/HomePage';
import AboutPage from './landing_page/about/AboutPage';
import PricingPage from './landing_page/pricing/PricingPage';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <HomePage></HomePage>
      <AboutPage></AboutPage>
      <PricingPage></PricingPage> */}
    </>
  )
}

export default App
