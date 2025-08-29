import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import './App.css'
import Home from './components/Home'
import WomensItems from './components/WomensItems';
import MensItems from './components/MensItems';
import KidsItems from "./components/KidsItems";
import HomeItems from "./components/HomeItems";
import Cart from "./components/Cart";
import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";




function App() {

  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/womens' element={<WomensItems />} />
          <Route path='/mens' element={<MensItems />} />
          <Route path='/kids' element={<KidsItems />} />
          <Route path='/home' element={<HomeItems />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="bottom-center"
        autoClose={800}
        theme="light"
        hideProgressBar={true}
      />
      {/* <Cart/> */}

    </>
  )
}

export default App
