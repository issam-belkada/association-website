import Navbare from './Components/Navbare/Navbare';
import './App.css';
import { Outlet } from "react-router-dom";
import Footer from './Components/Footer/Footer';

function App() {
  return (
    <>
      <Navbare />
      <Outlet />
      <Footer/>
    </>
  );
}

export default App;
