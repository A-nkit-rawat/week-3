import React, { useEffect, useState } from "react";
import Card from "./Card"
export default function Blogs() {
    const [items, setItems] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 10; // number of items per page

    useEffect(() => {
        const fetchData = async () => {
            try {
                const offset = (page - 1) * limit;

                const response = await fetch(
                    `https://api.spaceflightnewsapi.net/v4/blogs/?limit=${limit}&offset=${offset}`
                );

                const data = await response.json();

                setItems(data.results);

                // calculate total pages
                setTotalPages(Math.ceil(data.count % 5));
            } catch (error) {
                console.log("Error fetching data:", error);
            }
        };

        fetchData();
    }, [page]); // re-fetch when page changes

    return (
        <>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "auto auto auto",
                    backgroundColor: "#808080",
                    padding: "10px",
                    margin: "10px",
                }}
            >
                {items.map((ele) => (
                    <Card key={ele.id} data={ele} />
                ))}
            </div>

            {/* Pagination Controls */}
            <div style={{ textAlign: "center", margin: "20px" }}>
                <button 
                    onClick={() => setPage(page - 1)} 
                    disabled={page === 1}
                >
                    Previous
                </button>

                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setPage(index + 1)}
                        style={{
                            margin: "0 5px",
                            fontWeight: page === index + 1 ? "bold" : "normal",
                        }}
                    >
                        {index + 1}
                    </button>
                ))}

                <button 
                    onClick={() => setPage(page + 1)} 
                    disabled={page === totalPages}
                >
                    Next
                </button>
            </div>
        </>
    );
}