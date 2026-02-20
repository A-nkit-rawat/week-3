export default ({data})=>{
    return (
    <div style={{border:"2px solid black",borderRadius:"4px",margin:"4px",padding:"4px"} }>
        
        <div>
            <span style={{fontSize:"20px"}}>Title : </span><span className="doto">{data.title}</span>
        </div>
        <div>
            <span style={{fontSize:"20px"}}>Author : </span><span>{data.authors[0].name}</span>
        </div>
        <div>
            <span style={{fontSize:"20px"}}>Summary : </span><span>{data.summary}</span>
        </div>
        <div>
            <span style={{fontSize:"20px"}}>Published_at : </span><span>{data.published_at}</span>
        </div>
    </div>)
}