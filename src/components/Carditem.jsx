import { useState } from "react";



function Carditem ({item}){

  const [count, setCount] = useState(1);


return(
    <>
    
<li className="flex flex-col w-full max-w-xs px-5 py-4 rounded-lg bg-blue-200 h-auto ">

<div className="flex justify-end  pb-4 ">
    <span className="text-xs font-normal bg-blue-500/80 rounded-2xl px-2 py-0.5 text-blue-200">128GB</span>
</div>

{/* immages */}
<div className="flex justify-center">
   <img  src={item.image}  alt={`Image of ${item.name}`} className="w-40 h-40 object-cover rounded-xl" 
   />
</div>

<h3 className=" text-xl font-bold pt-3 pl-1.5">{item.name} </h3>

<div className=" flex space-x-5 py-2 ">

<button className="flex text-center text-xl bg-blue-400/70 cursor-pointer active:scale-95 transition-all duration-300 ease-in-out justify-center items-center px-4 rounded-sm "
onClick={()=>setCount(()=>Math.max(1,count -1))}

>-</button>


<span className="bg-gray-100 text-xl flex flex-1 rounded-sm justify-center items-center py-1.5 ">{count}</span>

<button className="flex bg-blue-500/80 cursor-pointer active:scale-95 transition-all duration-300 ease-in-out justify-center items-center px-4 rounded-sm "
onClick={()=>setCount(()=>Math.max(1,count +1))}
>+</button>

</div>

<div>
  <span className="text-xl font-semibold">₹{item.price * count}</span>
</div>


</li>



    
    
    
    </>
);


}

export default Carditem;