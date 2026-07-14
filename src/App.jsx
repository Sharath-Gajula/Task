import { useState, useEffect, useCallback, useMemo } from "react";
import "./App.css";
import Productcard from "./components/Productcard";
import useDebounce from "./hooks/useDebounce";

function App() {
  const[products,setProducts] = useState([]);
  const[loading,setLoading] = useState(true);
  const[error,seterror] = useState(null);
  const[searchitem,setsearchitem] = useState("")
  
  const[selectedcatergory,setselectedcatergory] = useState("all")

  const debouncesearch = useDebounce(searchitem,300)
  useEffect(()=>{
      const fetchprod = async ()=>{
         try{
            const res = await fetch("https://fakestoreapi.com/products")
            const data = await res.json();
            setProducts(data);

         }
         catch(err){
          seterror("api not fecthed")
         }
         finally{
            setLoading(false);
         }
      };
      fetchprod()
  },[]);
  
  // const filterdprod = product.filter((p)=> 
  //     p.title
  //    .toLowerCase()
  //    .includes(debouncesearch.toLowerCase())
  // );
  
   const handlesearch = useCallback((e) => {
      setsearchitem(e.target.value);
   },[])
   
   //catgory
    const handlecategory = useCallback((e) => {
      setselectedcatergory(e.target.value);
   },[])
   
   //catgory for filtering the product
    const catgories = useMemo(() => {
    return [
        "all",
        ...new Set(products.map((p) => p.category))
    ];
    }, [products]);

   const filterdata = useMemo(()=> {
        return products.filter((product) => {

            const matchsearch = product.title
            .toLowerCase()
            .includes(debouncesearch.toLowerCase())
            
            const matchcatgory = 
            selectedcatergory = "all" || 
            product.category == selectedcatergory;
            
            return matchsearch && matchcatgory;

        });
   },[products,debouncesearch,selectedcatergory])

//   const filterdata = products.filter((product) =>
//       product.title
//      .toLowerCase()
//      .includes(debouncesearch.toLowerCase())
//   );



//   if(filterdata > 0){
//       console.log("data here")
//   }

  if(loading){
      return <h2>loading......</h2>
  }

    if(error){
      return <h2>error</h2>
  }
  return (
    <>
      <div className='app'>
          <h1>prodcuts listing app</h1>

         <input type="text" 
         placeholder='search '
         value={searchitem} 
         onChange={handlesearch}/>
        
        <select value={selectedcatergory}
        onChange={handlecategory}>
            {catgories.map((category) => (
               <option key={category} value= {category}>
                   {category}
               </option>
            ))}
        </select>

          <div className='product-grid'>
              {filterdata.length > 0 ? (
                 filterdata.map((p)=>(
                    <Productcard 
                        key = {p.id}
                        product={p}
                    />
                 ))
              ) : (
                  <p>no items</p>
              )}
          </div>
      </div>
    </>
  )
}

export default App
