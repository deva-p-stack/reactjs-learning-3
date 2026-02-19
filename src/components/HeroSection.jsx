// import profile from "../assets/devaprabhu.jpg";
// import logo from "../assets/logo-1.png";
import shop from "..//assets/shop.jpg";

import { useState } from "react";


function HeroSection({ setValue}) {

  // duplicate passing the use state
    const [inputValue, setInputValue] = useState("");


    // button onclick function to passing the value to parent componments
     const handleSubmit = () => {
    setValue(inputValue);   
  };

  return (
    <>
    <section className="flex flex-col md:flex-row items-center justify-around px-20 max-w-7xl mx-auto py-10  min-h-[90vh] gap-10">



<div className ="flex w-full justify-center items-center mr-30 pr-5 ">
<img className="w-[80%]  object-fill rounded-xl" src={shop} alt="shop_image" />
</div>




        <div className="max-w-sm w-full gap-8 rounded-2xl bg-blue-200 h-auto p-5">
{/* forms  */}
          <div className="flex justify-between flex-col space-y-5 px-5 items-center flex-wrap">

            <div className="">
              <h3 className="text-xl font-semibold">Login form</h3>
            </div>
          
    {/*  */}


<div className=" flex  space-y-5 w-full flex-col ">
  {/* passing the value duplcate state */}
<input  onChange={(e)=> setInputValue(e.target.value)} className="py-2 bg-blue-300/80 text-blue-900 px-4 rounded-lg" type="text" name="name" id="name"  aria-label="User Name" placeholder="Enter the User Name " />
</div>

<div>
  {/* passing the value to original state  */}
  <button type="button" onClick={handleSubmit} className="py-2 px-5 bg-blue-100 text-blue-900 rounded-lg cursor-pointer active:scale-95">Submit</button>
</div>




          </div>







        

        </div>

      </section>
    </>
  );
}

export default HeroSection;
