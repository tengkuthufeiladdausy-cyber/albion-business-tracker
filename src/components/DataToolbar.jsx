export default function DataToolbar({search,setSearch,dateFrom,setDateFrom,dateTo,setDateTo,onRefresh}) {
  const input={padding:"9px 10px",borderRadius:8,border:"1px solid #2b3040",background:"#0d1016",color:"#eef0f6"};
  return <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"16px 0"}}>
    <input style={{...input,minWidth:220}} placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
    <input style={input} type="date" value={dateFrom} onChange={e=>setDateFrom(e.target.value)}/>
    <input style={input} type="date" value={dateTo} onChange={e=>setDateTo(e.target.value)}/>
    <button style={btn} onClick={()=>{setSearch("");setDateFrom("");setDateTo("");}}>Clear</button>
    <button style={btn} onClick={onRefresh}>↻ Refresh</button>
  </div>
}
const btn={padding:"9px 11px",borderRadius:8,border:"1px solid #343948",background:"#151922",color:"#d1d5db",fontWeight:700,cursor:"pointer"};
