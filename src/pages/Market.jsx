import ConfirmModal from "../components/ConfirmModal";
import { useEffect, useMemo, useState } from "react";
import { createMarketTrade, deleteMarketTrade, getMarketTrades, updateMarketTrade } from "../api";
import DataToolbar from "../components/DataToolbar";
import Pagination from "../components/Pagination";
import ExportButtons from "../components/ExportButtons";

const pageSize = 10;
const emptyForm = {
  date:"2026-01-01",
  item_name:"",
  city:"",
  quantity:"",
  buy_price:"",
  sell_price:"",
  tax_percent:"4",
  notes:""
};

const silver = (v) => Number(v || 0).toLocaleString("id-ID");

export default function Market() {
  const [form,setForm] = useState(emptyForm);
  const [rows,setRows] = useState([]);
  const [editingId,setEditingId] = useState(null);
  const [loading,setLoading] = useState(true);
  const [search,setSearch] = useState("");
  const [dateFrom,setDateFrom] = useState("");
  const [dateTo,setDateTo] = useState("");
  const [page,setPage] = useState(1);
  const [deleteId,setDeleteId] = useState(null);

  async function load() {
    try {
      setLoading(true);
      const data = await getMarketTrades();
      setRows(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(()=>{ load(); },[]);
  useEffect(()=>{ setPage(1); },[search,dateFrom,dateTo]);

  const preview = useMemo(()=>{

    const totalCost = Number(form.buy_price||0)*Number(form.quantity||0);
    const revenue = Number(form.sell_price||0)*Number(form.quantity||0);
    const taxCost = revenue*(Number(form.tax_percent||0)/100);
    const profit = revenue-taxCost-totalCost;
    const roi = totalCost>0 ? profit/totalCost*100 : 0;
    return { totalCost, revenue, taxCost, profit, roi };

  },[form]);

  const filtered = rows.filter(item => {
    const s = !search || JSON.stringify(item).toLowerCase().includes(search.toLowerCase());
    const f = !dateFrom || item.date >= dateFrom;
    const t = !dateTo || item.date <= dateTo;
    return s && f && t;
  });
  const shown = filtered.slice((page-1)*pageSize,page*pageSize);

  function change(e) { setForm(p=>({...p,[e.target.name]:e.target.value})); }
  function reset() { setEditingId(null); setForm({...emptyForm,date:new Date().toISOString().slice(0,10)}); }

  async function save(e) {
    e.preventDefault();
    const payload = {
      date: form.date,
      item_name: form.item_name,
      city: form.city,
      quantity: Number(form.quantity || 0),
      buy_price: Number(form.buy_price || 0),
      sell_price: Number(form.sell_price || 0),
      tax_percent: Number(form.tax_percent || 0),
      notes: form.notes || ""
    };
    if (editingId) await updateMarketTrade(editingId,payload);
    else await createMarketTrade(payload);
    reset();
    await load();
  }

  function edit(item) {
    setEditingId(item.id);
    setForm({
      date: item.date,
      item_name: item.item_name,
      city: item.city,
      quantity: item.quantity,
      buy_price: item.buy_price,
      sell_price: item.sell_price,
      tax_percent: item.tax_percent,
      notes: item.notes || ""
    });
    window.scrollTo({top:0,behavior:"smooth"});
  }

  async function remove(id) {
    try {
      await deleteMarketTrade(id);
      await load();
      toast.success("History berhasil dihapus.");
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus history.");
    }
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ALBION BUSINESS TRACKER</p>
          <h1>📈 Market</h1>
          <p className="muted">Analyze trades and margins</p>
        </div>
        <ExportButtons kind="market" />
      </div>

      <section className="dashboard-grid">
        <div className="panel">
          <span className="panel-kicker">{editingId ? "EDIT" : "NEW SESSION"}</span>
          <h2>Market Input</h2>
          <form onSubmit={save} style={grid}>
            <Field label="Date" type="date" name="date" value={form.date} onChange={change} />
<Field label="Item Name" type="text" name="item_name" value={form.item_name} onChange={change} />
<Field label="City" type="text" name="city" value={form.city} onChange={change} />
<Field label="Quantity" type="number" name="quantity" value={form.quantity} onChange={change} />
<Field label="Buy Price" type="number" name="buy_price" value={form.buy_price} onChange={change} />
<Field label="Sell Price" type="number" name="sell_price" value={form.sell_price} onChange={change} />
<Field label="Tax (%)" type="number" name="tax_percent" value={form.tax_percent} onChange={change} />
            <label style={{gridColumn:"1 / -1"}}>
              <span className="metric-label">Notes</span>
              <textarea rows={4} style={{...input,resize:"vertical"}} name="notes" value={form.notes} onChange={change} />
            </label>
            <button style={primary} type="submit">{editingId ? "Save Changes" : "Save"}</button>
            {editingId && <button type="button" style={secondary} onClick={reset}>Cancel</button>}
          </form>
        </div>

        <div className="panel">
          <span className="panel-kicker">LIVE CALCULATION</span>
          <h2>Preview</h2>
          <div className="next-grid" style={{gridTemplateColumns:"repeat(2,1fr)"}}>
            <Box title="Modal" value={silver(preview.totalCost)} />
            <Box title="Revenue" value={silver(preview.revenue)} />
            <Box title="Tax Cost" value={silver(preview.taxCost)} />
            <Box title="Profit" value={silver(preview.profit)} />
            <Box title="ROI" value={preview.roi.toFixed(2) + '%'} noSilver />
          </div>
        </div>
      </section>

      <section className="panel" style={{marginTop:16}}>
        <div className="panel-title-row">
          <div><span className="panel-kicker">HISTORY</span><h2>Market History</h2></div>
          <strong>{filtered.length} transaksi</strong>
        </div>

        <DataToolbar {...{search,setSearch,dateFrom,setDateFrom,dateTo,setDateTo,onRefresh:load}} />

        {loading ? <p className="muted">Loading...</p> :
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:1500}}>
            <thead><tr>{["Date","Item","City","Qty","Buy","Sell","Tax %","Modal","Revenue","Tax Cost","Profit","ROI","Notes","Actions"].map(h=><th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>
              {shown.map(item=><tr key={item.id}>
                <td style={td}>{item.date}</td>
<td style={td}>{item.item_name || '-'}</td>
<td style={td}>{item.city || '-'}</td>
<td style={td}>{item.quantity}</td>
<td style={td}>{silver(item.buy_price)}</td>
<td style={td}>{silver(item.sell_price)}</td>
<td style={td}>{Number(item.tax_percent||0).toFixed(2)+'%'}</td>
<td style={td}>{silver(item.total_cost)}</td>
<td style={td}>{silver(item.revenue)}</td>
<td style={td}>{silver(item.tax_cost)}</td>
<td style={td}>{silver(item.profit)}</td>
<td style={td}>{Number(item.roi||0).toFixed(2)+'%'}</td>
                <td style={td}>{item.notes || "-"}</td>
                <td style={td}>
                  <button style={editBtn} onClick={()=>edit(item)}>Edit</button>{" "}
                  <button style={delBtn} onClick={()=>setDeleteId(item.id)}>Delete</button>
                </td>
              </tr>)}
            </tbody>
          </table>
        </div>}

        <Pagination page={page} setPage={setPage} total={filtered.length} pageSize={pageSize} />
      </section>
      <ConfirmModal
        open={!!deleteId}
        title="Hapus Data?"
        message="Data yang sudah dihapus tidak bisa dikembalikan."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          remove(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}

function Field({label,...props}) {
  return <label><span className="metric-label">{label}</span><input {...props} style={input} /></label>;
}
function Box({title,value,noSilver=false}) {
  return <div><strong>{title}</strong><span>{value}{!noSilver && " Silver"}</span></div>;
}

const grid={marginTop:18,display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:12};
const input={width:"100%",marginTop:6,padding:10,borderRadius:8,border:"1px solid #2b3040",background:"#0d1016",color:"#eef0f6"};
const primary={padding:"11px 14px",borderRadius:9,border:"1px solid rgba(139,92,246,.45)",background:"linear-gradient(135deg,#7c3aed,#4f46e5)",color:"white",fontWeight:800,cursor:"pointer"};
const secondary={...primary,background:"#151922",border:"1px solid #343948"};
const th={textAlign:"left",padding:11,color:"#858d9e",fontSize:11,borderBottom:"1px solid #242834",whiteSpace:"nowrap"};
const td={padding:11,borderBottom:"1px solid #1d212b",fontSize:12,whiteSpace:"nowrap"};
const editBtn={padding:"6px 9px",borderRadius:7,border:"1px solid rgba(59,130,246,.4)",background:"rgba(59,130,246,.08)",color:"#60a5fa",cursor:"pointer"};
const delBtn={...editBtn,border:"1px solid rgba(239,68,68,.4)",background:"rgba(239,68,68,.08)",color:"#f87171"};
