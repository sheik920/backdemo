import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Products from './components/Products'
import ProductList from './components/ProductList';
import ProductDetails  from './components/ProductDetails';
import NavBar from './components/Navbar';
import {BrowserRouter as Router, Routes, Route,Link} from "react-router-dom";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NewProduct from './components/NewProduct';


function App() {
  return(
    <div className="app">
     
      <Router>
        <NavBar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
            <Route path="/products" element={<Products/>}> 
            <Route index element={<ProductList/>}/>
            <Route path="list" element={<ProductList/>}/>
             <Route path= "details"element={<ProductDetails/>}/>
              </Route>
           <Route path="/login" element={<Login/>}/>
           <Route path="/newproduct" element={<NewProduct/>}/>
             <Route path="/signup" element={<Signup/>}/>
             
        </Routes>
      </Router>
       </div>
  );
}

export default App;
