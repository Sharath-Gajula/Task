import React from 'react'
import { useEffect,useState } from "react";

function useDebounce(value,delay) {
    const[debounceval,setdebounceval] = useState(value);

    useEffect(() =>{
        const timer = setTimeout(()=>{
            setdebounceval(value);
        },delay);

    return ()=> {
        clearTimeout(timer)
    };
}, [value,delay]);
  return debounceval;
}

export default useDebounce


