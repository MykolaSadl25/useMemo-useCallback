import { useState,useMemo,useCallback } from "react";

import Button from "./components/Button";
import "./App.css";



function App() {
  const [count, setCount] = useState(0);
  const [products,setProducts]=useState([
    {
      id: 1,
      name: "Ноутбук Apple MacBook Air M3",
      price: 54999,
      category: "Ноутбуки",
      inStock: true,
    },
    {
      id: 2,
      name: "Смартфон Samsung Galaxy S24",
      price: 38999,
      category: "Смартфони",
      inStock: false,
    },
    {
      id: 3,
      name: "Навушники Sony WH-1000XM5",
      price: 14500,
      category: "Аудіо",
      inStock: true,
    },
    {
      id: 4,
      name: 'Монітор LG UltraGear 27"',
      price: 12999,
      category: "Монітори",
      inStock: true,
    },
  ])

  const inStockCount = useMemo(()=>{
    return products.filter((item)=>item.inStock).length;
  },[products])


const outOfStockCount = useMemo(()=>{
    return products.filter((item)=>!item.inStock).length
  },[products]) 

const increaseCounter = ()=>{
    setCount(prev=>prev+1)
  }

const handleDelete = useCallback((id)=> {
    return setProducts(products.filter(product=>product.id !== id))
  },[products])

  return (
    <>
    <div>
      <span>В наявності : {inStockCount}</span>{" | "}
      <span>Немає в наявності : {outOfStockCount}</span>
    </div>
      <div>
        <h2>List of products</h2>
      <ul>
        {products.map((product) => {
          return (
            <li key={product.id}>
              <h2>{product.name}</h2>
              <p>{product.price}</p>
              <p>{product.category}</p>
              <p>{product.inStock ? "В наявності" : "Немає в наявності"}</p>
              <Button id={product.id} onDelete={handleDelete}/>
            </li>
          );
        })}
      </ul>
      </div>
      <div>
        <p>{count}</p>
        <button type="button" onClick={increaseCounter}>Збільшити</button>
      </div>
    </>
  );
}

export default App;
