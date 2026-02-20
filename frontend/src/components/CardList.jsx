import { useState, useEffect } from "react"
import Card from "./Card"

export default () => {
    const [items, setItems] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch(`https://api.spaceflightnewsapi.net/v4/blogs/`, {
                "body": null,
                "method": "GET"
            });
            // const data = await fetch("https://https://api.spaceflightnewsapi.net/v4/blogs/")
            const res = await data.json()
            setItems(res.results);
        }
        const data = fetchData()
        
    }, [])
    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "auto auto auto",
            backgroundColor: "#808080",
            padding: "10px",
            margin: '10px'
        }}>
            {items.map((ele) => {
                return (<Card data={ele} />)
            }
            )}
        </div>
    )
}