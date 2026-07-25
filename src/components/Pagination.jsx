export default function Pagination({page,setPage,total,pageSize=10}) {
  const pages=Math.max(1,Math.ceil(total/pageSize));
  if(total<=pageSize) return null;
  return <div style={{display:"flex",justifyContent:"flex-end",alignItems:"center",gap:8,marginTop:14}}>
    <button style={btn} disabled={page<=1} onClick={()=>setPage(p=>Math.max(1,p-1))}>←</button>
    <span className="muted">Page {page} / {pages}</span>
    <button style={btn} disabled={page>=pages} onClick={()=>setPage(p=>Math.min(pages,p+1))}>→</button>
  </div>
}
const btn={padding:"7px 10px",borderRadius:8,border:"1px solid #343948",background:"#151922",color:"#d1d5db",cursor:"pointer"};
