import './App.css'
import img17 from "./assets/17.jpg";
import imgPro from "./assets/pro.jpg";
import imgProMax from "./assets/pro max.jpg";

import Footer  from './components/Footer';
import Header  from './components/Header';
  import HeroSection from "./components/HeroSection";
  import Carditem from "./components/Carditem";
import { useState } from 'react';

function App(){


let  [textherosection, setTextherosection] = useState("Sakthi Mobile Shop");

return(
<>

<Header  con="home" value={textherosection}/>
<HeroSection value={textherosection} setValue={setTextherosection} />

<section>
<h2 className="text-2xl font-bold  text-center pb-5 ">Shopping Cart</h2>
          <div className="bg-white p-4 rounded shadow">
   <ul className="space-y-2 flex space-x-20 flex-col justify-center items-center md:flex-row">

<Carditem              
item={{
name: "iPhone 17  ",
image: img17,
price: 79900,}}
/>

{/*  */}

<Carditem              
item={{
name: "iPhone 17 Pro",
image: imgPro,
price: 134900 ,}}
/>

<Carditem              
item={{
name: "iPhone 17 Pro Max",
image: imgProMax,
price: 149900}}
/>
   </ul>
</div>

</section>



<Footer />

</>
);}
export default App;
