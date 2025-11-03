
import './App.css';
import Header from './Components/Header';
import Home from './Pages/Home';
import Product from './Pages/Product';
import ContactUs from './Pages/ContactUs';
import AboutUs from './Pages/AboutUs';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './Components/Footer';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
import { CartProvider } from './Context/CartContext';


function App() {
  return (
    <div className="App">

   <BrowserRouter>
   <CartProvider>
    <Header/>
    <div className='container-fluid p-0' style={{minHeight:"64vh"}}>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='Product' element={<Product/>}/>
      <Route path='Aboutus' element={<AboutUs/>}/>
      <Route path='Contactus'element={<ContactUs/>}/>
      <Route path='Cart'element={<Cart/>}/>
      <Route path='Product/:id'element={<ProductDetails/>}/>

    </Routes>
    </div>
     <Footer/>
        </CartProvider>

    </BrowserRouter>
    </div>
  );
}

export default App;
