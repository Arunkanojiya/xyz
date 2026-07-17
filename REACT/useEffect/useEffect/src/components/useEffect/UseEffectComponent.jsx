import {React,useEffect} from 'react'

const UseEffectComponent = () => {

    useEffect(()=>{
        const fetchData = async() => {
            const api =await fetch('https://jsonplaceholder.typicode.com/posts');
            const result = await api.json();
            console.table(result);
        }
        fetchData();
    },[])
  
    return (
    <div>useEffectComponent</div>
  )
}

export default UseEffectComponent