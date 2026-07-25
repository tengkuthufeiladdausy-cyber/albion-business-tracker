import {useEffect,useMemo,useState} from "react";
import {ResponsiveContainer,AreaChart,Area,XAxis,YAxis,CartesianGrid,Tooltip,PieChart,Pie,Cell} from "recharts";
import MetricCard from "../components/MetricCard";
import {getDashboardSummary,getCourierSessions,getFishingSessions,getRefiningSessions,getMarketTrades} from "../api";

const COLORS=["#8b5cf6","#22c55e","#f59e0b","#3b82f6"];
const fs=v=>Number(v||0).toLocaleString("id-ID");
const short=v=>{const n=Number(v||0),a=Math.abs(n);if(a>=1e9)return `${(n/1e9).toFixed(2)}B`;if(a>=1e6)return `${(n/1e6).toFixed(2)}M`;if(a>=1e3)return `${(n/1e3).toFixed(1)}K`;return n.toLocaleString("id-ID")};
const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const sum=a=>a.reduce((t,x)=>t+Number(x.profit||0),0);

function build(days,sets){
  const out=[];
  for(let i=days-1;i>=0;i--){
    const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);const k=key(d);
    out.push({day:days===7?new Intl.DateTimeFormat("id-ID",{weekday:"short"}).format(d):`${d.getDate()}/${d.getMonth()+1}`,date:k,
      profit:sets.reduce((tot,s)=>tot+s.filter(x=>x.date===k).reduce((q,x)=>q+Number(x.profit||0),0),0)});
  }return out;
}

export default function Dashboard(){
  const [summary,setSummary]=useState(null),[c,setC]=useState([]),[f,setF]=useState([]),[r,setR]=useState([]),[m,setM]=useState([]);
  const [loading,setLoading]=useState(true),[period,setPeriod]=useState(7),[refreshKey,setRefreshKey]=useState(0),[error,setError]=useState("");

  useEffect(()=>{let mounted=true;(async()=>{try{setLoading(true);setError("");
    const [s,cc,ff,rr,mm]=await Promise.all([getDashboardSummary(),getCourierSessions(),getFishingSessions(),getRefiningSessions(),getMarketTrades()]);
    if(!mounted)return;setSummary(s);setC(cc||[]);setF(ff||[]);setR(rr||[]);setM(mm||[]);
  }catch(e){console.error(e);if(mounted)setError("Gagal load dashboard.");}finally{if(mounted)setLoading(false)}})();return()=>{mounted=false}},[refreshKey]);

  const cp=useMemo(()=>sum(c),[c]),fp=useMemo(()=>sum(f),[f]),rp=useMemo(()=>sum(r),[r]),mp=useMemo(()=>sum(m),[m]);
  const chart=useMemo(()=>build(period,[c,f,r,m]),[period,c,f,r,m]);
  const income=[["Courier",Math.max(cp,0)],["Fishing",Math.max(fp,0)],["Refining",Math.max(rp,0)],["Market",Math.max(mp,0)]].map(([name,value])=>({name,value}));
  const incTotal=income.reduce((t,x)=>t+x.value,0);

  if(loading)return <div className="page"><div className="panel placeholder"><h2>Loading Albion data...</h2></div></div>;
  if(error||!summary)return <div className="page"><div className="panel placeholder"><h2>⚠️ Backend tidak terhubung</h2><p>{error}</p></div></div>;

  const goal=Number(summary.goal||1e9),cur=Number(summary.current_silver||0),prog=Number(summary.goal_progress_percent||0),remain=Math.max(goal-cur,0);

  return <div className="page">
    <div className="page-heading"><div><p className="eyebrow">ALBION BUSINESS TRACKER</p><h1>Dashboard</h1><p className="muted">Live summary semua aktivitas.</p></div>
      <div style={{display:"flex",gap:8}}><button style={small} onClick={()=>setRefreshKey(x=>x+1)}>↻ Refresh</button><div className="goal-pill">🎯 {fs(goal)} Silver</div></div>
    </div>

    <section className="metric-grid">
      <MetricCard label="Total Profit" value={short(summary.total_profit)} sub="Tracked profit"/>
      <MetricCard label="Total Modal" value={short(summary.total_modal)} sub="Semua aktivitas" accent="blue"/>
      <MetricCard label="Silver / Jam" value={short(summary.silver_per_hour)} sub="Courier + Fishing" accent="green"/>
      <MetricCard label="Progress Goal" value={`${prog.toFixed(2)}%`} sub={`${short(cur)} / ${short(goal)}`} accent="gold"/>
    </section>

    <section className="progress-panel panel">
      <div className="panel-title-row"><div><span className="panel-kicker">GOAL PROGRESS</span><h2>Menuju Target</h2></div><strong>{fs(cur)}</strong></div>
      <div className="progress-track"><div className="progress-fill" style={{width:`${Math.min(Math.max(prog,0),100)}%`}}/></div>
      <div className="progress-meta"><span>{prog.toFixed(2)}%</span><span>Starting Balance {fs(summary.starting_balance)} • Sisa {fs(remain)}</span></div>
    </section>

    <section className="dashboard-grid">
      <div className="panel chart-panel">
        <div className="panel-title-row"><div><span className="panel-kicker">PERFORMANCE</span><h2>Profit {period} Hari</h2></div>
          <div style={{display:"flex",gap:6}}><button style={period===7?active:small} onClick={()=>setPeriod(7)}>7D</button><button style={period===30?active:small} onClick={()=>setPeriod(30)}>30D</button></div>
        </div>
        <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart}>
          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#8b5cf6" stopOpacity={.5}/><stop offset="95%" stopColor="#8b5cf6" stopOpacity={.03}/></linearGradient></defs>
          <CartesianGrid stroke="#242834" strokeDasharray="4 4"/><XAxis dataKey="day" stroke="#7f8798"/><YAxis stroke="#7f8798" tickFormatter={short}/>
          <Tooltip formatter={v=>[`${fs(v)} Silver`,"Profit"]} contentStyle={{background:"#11141b",border:"1px solid #2b3040",borderRadius:10}}/>
          <Area type="monotone" dataKey="profit" stroke="#8b5cf6" fill="url(#g)" strokeWidth={3}/>
        </AreaChart></ResponsiveContainer></div>
      </div>

      <div className="panel chart-panel">
        <span className="panel-kicker">INCOME MIX</span><h2>Sumber Profit</h2>
        {incTotal<=0?<div className="placeholder"><h2>Belum ada profit</h2></div>:
        <div className="pie-area"><div className="pie-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={income} dataKey="value" nameKey="name" innerRadius={62} outerRadius={92} paddingAngle={4}>
          {income.map((x,i)=><Cell key={x.name} fill={COLORS[i]}/>)}</Pie></PieChart></ResponsiveContainer></div>
          <div className="legend">{income.map((x,i)=><div className="legend-row" key={x.name}><span className="legend-dot" style={{background:COLORS[i]}}/><span>{x.name}</span><strong>{(x.value/incTotal*100).toFixed(1)}%</strong></div>)}</div>
        </div>}
      </div>
    </section>

    <section className="panel activity-panel"><span className="panel-kicker">TRACKER STATUS</span><h2>Activity Summary</h2>
      <div className="next-grid">
        <div><strong>🚚 Courier</strong><span>{c.length} transaksi • {fs(cp)} Silver</span></div>
        <div><strong>🎣 Fishing</strong><span>{f.length} transaksi • {fs(fp)} Silver</span></div>
        <div><strong>🔨 Refining</strong><span>{r.length} transaksi • {fs(rp)} Silver</span></div>
        <div><strong>📈 Market</strong><span>{m.length} transaksi • {fs(mp)} Silver</span></div>
      </div>
    </section>
  </div>
}
const small={padding:"8px 10px",borderRadius:8,border:"1px solid #343948",background:"#151922",color:"#d1d5db",cursor:"pointer",fontWeight:700};
const active={...small,border:"1px solid rgba(139,92,246,.7)",color:"#c4b5fd",background:"rgba(139,92,246,.14)"};
