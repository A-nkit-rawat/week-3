// import { useCallback, useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import Card from './components/Card'
import CardList from './components/CardList'
import NavBar from './components/NavBar'

function App() {
  return (
    <div>
      <NavBar></NavBar>
      <CardList/>
    </div>

  )
}
//   const [search, setSearch] = useState("")
//   const [option, setOption] = useState([])
//   const [page, setPage] = useState(1);
//   const [total, setTotal] = useState(0);
//   const [flag, setFlag] = useState(true);
//   const limit = 10;
//   const values = ["first", "second", "third", "forth", "5"]
//   const handleInput = (e) => {
//     const value = e.target.value;
//     if (value.trim() == "") {

//     }
//     else {
//       //api call 
//     }
//     setPage(1);
//     setSearch(value);

//   }
//   useEffect(() => {
//     if (search.trim() != "") {
//       const id = setTimeout(async () => {
//         //backend api call
//         const data = await fetch(`http://localhost:3000/?page${page}&limit=${limit}&q=${search}`)
//         const options = await data.json()
//         setTotal(options.total)
//         setOption(options.items)
//         setPage(page + 1);
//         setFlag(true);
//       }, 1000)
//       return () => {
//         clearInterval(id);
//       }
//     }


//   }, [search])
//   // useEffect(()=>{

//   // })
//   const handleOptions = async () => {
//     console.log("working")
//     console.log(option.length)
//     console.log(total)
//     if (option.length >= total) {
//       setFlag(false);
//     }
//     else if (flag == true) {
//       setFlag(false)
//       const data = await fetch(`http://localhost:3000/?page${page}&limit${limit}&q=${search}`)
//       const res = await data.json();
//       setOption([...option, ...res.items])
//       setPage(page + 1)
//       setFlag(true)
//     }

//   }

//   return (
//     <>
//       <div>
//         {JSON.stringify(option)}
//       </div>
//       <div className="card">

//         <label htmlFor="">Search item: </label>
//         <input type="text" onChange={(e) => {
//           console.log(e.target.value)
//           handleInput(e)
//         }} value={search} /><br />
//         <select size={5} onChange={(e) => {
//           setSearch(e.target.value)
//         }} onScrollEnd={handleOptions}>
//           {option.map((ele) => {
//             return <option value={ele}>{ele}</option>
//           })}
//         </select>
//       </div>
//     </>
//   )
// }

export default App
