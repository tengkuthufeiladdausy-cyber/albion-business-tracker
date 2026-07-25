import { getExportUrl, getActivityExcelUrl, getExcelExportUrl } from "../api";

export default function ExportButtons({ kind }) {
  const btn = {
    padding:"8px 10px", borderRadius:8, border:"1px solid #343948",
    background:"#151922", color:"#d1d5db", fontWeight:700, cursor:"pointer"
  };
  const go = (url) => { window.location.href = url; };

  return (
    <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
      <button style={btn} onClick={()=>go(getExportUrl(kind))}>CSV</button>
      <button style={btn} onClick={()=>go(getActivityExcelUrl(kind))}>Excel</button>
      <button style={btn} onClick={()=>go(getExcelExportUrl())}>All Excel</button>
    </div>
  );
}
