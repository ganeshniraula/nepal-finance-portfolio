import React, { useState } from "react";

const C = {
  crimson: "#DC143C", blue: "#003893", gold: "#F5A623",
  dark: "#0A0A0F", card: "#13131A", border: "#1E1E2E",
  text: "#E8E8F0", muted: "#8888A0", green: "#00C896",
  red: "#FF4D6D", purple: "#9B59B6", orange: "#E67E22",
  teal: "#00BCD4", pink: "#E91E63",
};

const fmt = (n) => "रू " + Number(n).toLocaleString("en-NP");
const fmtS = (n) => n >= 10000000 ? `रू ${(n/10000000).toFixed(2)}Cr` : n >= 100000 ? `रू ${(n/100000).toFixed(1)}L` : n >= 1000 ? `रू ${(n/1000).toFixed(1)}K` : `रू ${n}`;

const s = {
  app: { minHeight:"100vh", background:C.dark, color:C.text, fontFamily:"'Georgia',serif", paddingBottom:70 },
  header: { background:`linear-gradient(135deg,${C.blue} 0%,#001a4d 55%,${C.crimson} 100%)`, padding:"24px 16px 20px", position:"relative", overflow:"hidden" },
  hDeco: { position:"absolute", top:0, right:0, width:100, height:100, background:`linear-gradient(135deg,${C.crimson},${C.blue})`, opacity:0.12, borderRadius:"0 0 0 100px" },
  hTitle: { fontSize:20, fontWeight:"bold", color:"#fff", letterSpacing:1 },
  hSub: { fontSize:10, color:"rgba(255,255,255,0.6)", letterSpacing:2, textTransform:"uppercase" },
  hBal: { fontSize:30, fontWeight:"bold", color:"#fff", marginTop:12 },
  hBalLbl: { fontSize:10, color:"rgba(255,255,255,0.55)", marginBottom:2 },
  hStats: { display:"flex", gap:10, marginTop:12 },
  hStat: { background:"rgba(255,255,255,0.12)", borderRadius:10, padding:"8px 10px", flex:1 },
  hSV: { fontSize:13, fontWeight:"bold", color:"#fff" },
  hSL: { fontSize:9, color:"rgba(255,255,255,0.55)" },
  nav: { display:"flex", overflowX:"auto", background:C.card, borderBottom:`1px solid ${C.border}`, padding:"0 6px" },
  navI: (a) => ({ padding:"13px 13px", fontSize:11, cursor:"pointer", whiteSpace:"nowrap", color:a?C.gold:C.muted, borderBottom:a?`2px solid ${C.gold}`:"2px solid transparent", fontWeight:a?"bold":"normal" }),
  pg: { padding:14 },
  sec: { fontSize:11, color:C.muted, letterSpacing:2, textTransform:"uppercase", marginBottom:10 },
  card: { background:C.card, borderRadius:14, padding:14, border:`1px solid ${C.border}`, marginBottom:10 },
  row: { display:"flex", justifyContent:"space-between", alignItems:"center" },
  inp: { width:"100%", background:"#1a1a2a", border:`1px solid ${C.border}`, borderRadius:10, padding:"11px 13px", color:C.text, fontSize:13, outline:"none", boxSizing:"border-box", marginBottom:9 },
  sel: { width:"100%", background:"#1a1a2a", border:`1px solid ${C.border}`, borderRadius:10, padding:"11px 13px", color:C.text, fontSize:13, outline:"none", boxSizing:"border-box", marginBottom:9 },
  btn: (col=C.gold) => ({ width:"100%", padding:13, borderRadius:12, border:"none", background:`linear-gradient(135deg,${col},${col}bb)`, color:col===C.gold?C.dark:"#fff", fontWeight:"bold", fontSize:14, cursor:"pointer", marginTop:4 }),
  btnSm: (col=C.muted) => ({ padding:"6px 12px", borderRadius:8, border:"none", background:col+"22", color:col, fontWeight:"bold", fontSize:11, cursor:"pointer" }),
  badge: (col) => ({ background:col+"22", color:col, borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:"bold" }),
  tag: (col) => ({ display:"inline-block", background:col+"22", color:col, borderRadius:6, padding:"2px 7px", fontSize:10, marginRight:3 }),
  av: (col) => ({ width:38, height:38, borderRadius:10, background:`linear-gradient(135deg,${col},${col}77)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:"#fff", flexShrink:0 }),
  div: { height:1, background:C.border, margin:"10px 0" },
  grid2: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:9, marginBottom:12 },
  grid3: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:12 },
};

const initStocks = [
  { id:1, symbol:"NABIL", name:"Nabil Bank", shares:50, buyPrice:1200, currentPrice:1385, sector:"Banking" },
  { id:2, symbol:"CHCL", name:"Chilime Hydropower", shares:30, buyPrice:550, currentPrice:620, sector:"Hydropower" },
  { id:3, symbol:"NTC", name:"Nepal Telecom", shares:20, buyPrice:900, currentPrice:845, sector:"Telecom" },
  { id:4, symbol:"NICA", name:"NIC Asia Bank", shares:100, buyPrice:380, currentPrice:425, sector:"Banking" },
];

const initExpenses = [
  { id:1, desc:"Grocery - Bhatbhateni", amount:3500, category:"Food", date:"2025-04-05", type:"expense" },
  { id:2, desc:"Salary", amount:65000, category:"Income", date:"2025-04-01", type:"income" },
  { id:3, desc:"Diesel - मोटरसाइकल", amount:1200, category:"Transport", date:"2025-04-04", type:"expense" },
  { id:4, desc:"Freelance work", amount:15000, category:"Income", date:"2025-04-03", type:"income" },
  { id:5, desc:"Rent - Kathmandu", amount:18000, category:"Housing", date:"2025-04-01", type:"expense" },
  { id:6, desc:"Dashain Bonus", amount:10000, category:"Income", date:"2025-04-02", type:"income" },
];

const initLends = [
  { id:1, name:"Ram Prasad Sharma", phone:"9841000001", relation:"साथी (Friend)", amount:25000, date:"2025-03-10", dueDate:"2025-06-10", note:"Personal emergency", status:"pending", type:"lend" },
  { id:2, name:"Sita Devi Thapa", phone:"9851000002", relation:"आफन्त (Relative)", amount:50000, date:"2025-02-15", dueDate:"2025-05-15", note:"Wedding expense", status:"pending", type:"lend" },
  { id:3, name:"Hari Bahadur KC", phone:"9860000003", relation:"छिमेकी (Neighbor)", amount:10000, date:"2025-01-20", dueDate:"2025-04-20", note:"Medical bills", status:"returned", type:"lend" },
];

const initBorrows = [
  { id:1, name:"Bijay Maharjan", phone:"9841111111", relation:"साथी (Friend)", amount:15000, date:"2025-03-01", dueDate:"2025-05-01", note:"Borrowed for bike repair", status:"pending", type:"borrow" },
  { id:2, name:"Kamala Gurung", phone:"9851222222", relation:"दिदी (Sister)", amount:30000, date:"2025-02-01", dueDate:"2025-04-01", note:"Festival expenses", status:"pending", type:"borrow" },
];

const initLoans = [
  { id:1, name:"Nepal Bank Ltd", phone:"014200000", relation:"Bank", amount:500000, paid:120000, rate:12, startDate:"2024-01-01", tenure:60, note:"Home Loan", type:"loan", icon:"🏠" },
  { id:2, name:"Rastriya Banijya Bank", phone:"014211111", relation:"Bank", amount:200000, paid:80000, rate:14, startDate:"2024-06-01", tenure:24, note:"Vehicle Loan", type:"loan", icon:"🚗" },
];

const initGoals = [
  { id:1, name:"Ghar Kinne", icon:"🏠", target:5000000, saved:1250000, color:C.gold, deadline:"2028" },
  { id:2, name:"Gaadi Kinne", icon:"🚗", target:1500000, saved:480000, color:C.blue, deadline:"2026" },
  { id:3, name:"Pashupatinath Yatra", icon:"🛕", target:50000, saved:35000, color:C.crimson, deadline:"2025" },
  { id:4, name:"Emergency Fund", icon:"🛡️", target:200000, saved:120000, color:C.green, deadline:"2025" },
];

const initSavings = [
  { id:1, name:"Nepal Bank FD", amount:200000, rate:9.5, months:12, type:"Fixed Deposit" },
  { id:2, name:"Sahakari Account", amount:85000, rate:11, months:6, type:"Cooperative" },
  { id:3, name:"Provident Fund", amount:320000, rate:8.5, months:240, type:"PF/EPF" },
];

const TABS = ["📊 Home","📈 NEPSE","💰 Khata","🤝 Lend/Borrow","🏦 Loans","🎯 Goals","💾 Savings","➕ Add"];

export default function App() {
  const [tab, setTab] = useState(0);
  const [stocks, setStocks] = useState(initStocks);
  const [expenses, setExpenses] = useState(initExpenses);
  const [lends, setLends] = useState(initLends);
  const [borrows, setBorrows] = useState(initBorrows);
  const [loans, setLoans] = useState(initLoans);
  const [goals, setGoals] = useState(initGoals);
  const [savings, setSavings] = useState(initSavings);

  const portfolioVal = stocks.reduce((s,st)=>s+st.shares*st.currentPrice,0);
  const portfolioCost = stocks.reduce((s,st)=>s+st.shares*st.buyPrice,0);
  const portfolioGain = portfolioVal - portfolioCost;
  const totalIncome = expenses.filter(e=>e.type==="income").reduce((s,e)=>s+e.amount,0);
  const totalExpense = expenses.filter(e=>e.type==="expense").reduce((s,e)=>s+e.amount,0);
  const netCash = totalIncome - totalExpense;
  const totalSavingsAmt = savings.reduce((s,sv)=>s+sv.amount,0);
  const totalLent = lends.filter(l=>l.status==="pending").reduce((s,l)=>s+l.amount,0);
  const totalBorrowed = borrows.filter(b=>b.status==="pending").reduce((s,b)=>s+b.amount,0);
  const totalLoanDue = loans.reduce((s,l)=>s+(l.amount-l.paid),0);
  const totalAssets = portfolioVal + totalSavingsAmt + netCash + totalLent - totalBorrowed - totalLoanDue;

  return (
    <div style={s.app}>
      <div style={s.header}>
        <div style={s.hDeco}/>
        <div style={s.row}>
          <div>
            <div style={s.hTitle}>🏔️ Nepal Portfolio</div>
            <div style={s.hSub}>आर्थिक व्यवस्थापन</div>
          </div>
          <div style={{...s.badge(C.gold), fontSize:13}}>NPR रू</div>
        </div>
        <div style={s.hBalLbl}>कुल सम्पत्ति (Net Worth)</div>
        <div style={s.hBal}>{fmtS(totalAssets)}</div>
        <div style={s.hStats}>
          <div style={s.hStat}><div style={s.hSV}>{fmtS(portfolioVal)}</div><div style={s.hSL}>NEPSE</div></div>
          <div style={s.hStat}><div style={{...s.hSV,color:netCash>=0?C.green:C.red}}>{fmtS(Math.abs(netCash))}</div><div style={s.hSL}>Net Cash</div></div>
          <div style={s.hStat}><div style={{...s.hSV,color:C.crimson}}>{fmtS(totalLoanDue)}</div><div style={s.hSL}>Loan Due</div></div>
          <div style={s.hStat}><div style={{...s.hSV,color:C.teal}}>{fmtS(totalLent)}</div><div style={s.hSL}>Lent Out</div></div>
        </div>
      </div>

      <div style={s.nav}>
        {TABS.map((t,i)=>(
          <div key={i} style={s.navI(tab===i)} onClick={()=>setTab(i)}>{t}</div>
        ))}
      </div>

      {tab===0 && <Dashboard stocks={stocks} expenses={expenses} lends={lends} borrows={borrows} loans={loans} goals={goals}
        portfolioVal={portfolioVal} portfolioGain={portfolioGain} portfolioCost={portfolioCost}
        totalIncome={totalIncome} totalExpense={totalExpense} netCash={netCash} totalLent={totalLent}
        totalBorrowed={totalBorrowed} totalLoanDue={totalLoanDue}/>}
      {tab===1 && <NepseTab stocks={stocks} setStocks={setStocks}/>}
      {tab===2 && <KhataTab expenses={expenses} totalIncome={totalIncome} totalExpense={totalExpense} netCash={netCash}/>}
      {tab===3 && <LendBorrowTab lends={lends} setLends={setLends} borrows={borrows} setBorrows={setBorrows}/>}
      {tab===4 && <LoansTab loans={loans} setLoans={setLoans}/>}
      {tab===5 && <GoalsTab goals={goals} setGoals={setGoals}/>}
      {tab===6 && <SavingsTab savings={savings} setSavings={setSavings}/>}
      {tab===7 && <AddTab expenses={expenses} setExpenses={setExpenses} stocks={stocks} setStocks={setStocks}
        goals={goals} setGoals={setGoals} savings={savings} setSavings={setSavings}
        lends={lends} setLends={setLends} borrows={borrows} setBorrows={setBorrows}
        loans={loans} setLoans={setLoans}/>}
    </div>
  );
}

function Dashboard({stocks,expenses,lends,borrows,loans,goals,portfolioVal,portfolioGain,portfolioCost,totalIncome,totalExpense,netCash,totalLent,totalBorrowed,totalLoanDue}) {
  const gainPct = portfolioCost>0?((portfolioGain/portfolioCost)*100).toFixed(1):0;
  const recent = [...expenses].reverse().slice(0,3);
  const pendingLends = lends.filter(l=>l.status==="pending");
  const pendingBorrows = borrows.filter(b=>b.status==="pending");
  const nearGoal = [...goals].sort((a,b)=>(b.saved/b.target)-(a.saved/a.target))[0];
  const overdueLends = pendingLends.filter(l=>l.dueDate && new Date(l.dueDate)<new Date());

  return (
    <div style={s.pg}>
      <div style={s.sec}>अवलोकन — Overview</div>

      {overdueLends.length>0 && (
        <div style={{...s.card,background:"#2a0a0a",border:`1px solid ${C.crimson}44`}}>
          <div style={{color:C.crimson,fontWeight:"bold",fontSize:13}}>⚠️ Overdue Collections!</div>
          {overdueLends.map(l=>(
            <div key={l.id} style={{fontSize:12,color:C.muted,marginTop:4}}>• {l.name} — {fmt(l.amount)} (due {l.dueDate})</div>
          ))}
        </div>
      )}

      <div style={s.grid2}>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.muted}}>NEPSE P&L</div>
          <div style={{fontSize:17,fontWeight:"bold",color:portfolioGain>=0?C.green:C.red}}>{portfolioGain>=0?"▲":"▼"} {fmtS(Math.abs(portfolioGain))}</div>
          <div style={{fontSize:10,color:portfolioGain>=0?C.green:C.red}}>{gainPct}% return</div></div>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.muted}}>Monthly Net</div>
          <div style={{fontSize:17,fontWeight:"bold",color:netCash>=0?C.green:C.red}}>{netCash>=0?"▲":"▼"} {fmtS(Math.abs(netCash))}</div>
          <div style={{fontSize:10,color:C.muted}}>Rate: {totalIncome>0?((netCash/totalIncome)*100).toFixed(0):0}%</div></div>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.teal}}>💸 You Lent</div>
          <div style={{fontSize:17,fontWeight:"bold",color:C.teal}}>{fmtS(totalLent)}</div>
          <div style={{fontSize:10,color:C.muted}}>{pendingLends.length} pending</div></div>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.orange}}>🧾 You Owe</div>
          <div style={{fontSize:17,fontWeight:"bold",color:C.orange}}>{fmtS(totalBorrowed)}</div>
          <div style={{fontSize:10,color:C.muted}}>{pendingBorrows.length} to repay</div></div>
      </div>

      <div style={s.card}>
        <div style={s.sec}>Income vs Expense</div>
        <div style={s.row}>
          <div><div style={{fontSize:10,color:C.green}}>▲ आय</div><div style={{fontWeight:"bold",color:C.green,fontSize:13}}>{fmt(totalIncome)}</div></div>
          <div style={{textAlign:"right"}}><div style={{fontSize:10,color:C.red}}>▼ खर्च</div><div style={{fontWeight:"bold",color:C.red,fontSize:13}}>{fmt(totalExpense)}</div></div>
        </div>
        <div style={{marginTop:8,height:8,borderRadius:4,background:C.border,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${Math.min(totalIncome>0?(totalIncome/(totalIncome+totalExpense))*100:0,100)}%`,background:`linear-gradient(90deg,${C.green},${C.gold})`,borderRadius:4}}/>
        </div>
      </div>

      {nearGoal && (
        <div style={s.card}>
          <div style={s.sec}>🎯 Top Goal Progress</div>
          <div style={s.row}>
            <div style={{fontSize:24}}>{nearGoal.icon}</div>
            <div style={{flex:1,marginLeft:10}}>
              <div style={{fontWeight:"bold"}}>{nearGoal.name}</div>
              <div style={{height:6,borderRadius:3,background:C.border,marginTop:6,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${Math.min((nearGoal.saved/nearGoal.target)*100,100)}%`,background:nearGoal.color,borderRadius:3}}/>
              </div>
              <div style={{fontSize:10,color:C.muted,marginTop:4}}>{fmt(nearGoal.saved)} / {fmt(nearGoal.target)}</div>
            </div>
            <div style={{...s.badge(nearGoal.color),marginLeft:8}}>{((nearGoal.saved/nearGoal.target)*100).toFixed(0)}%</div>
          </div>
        </div>
      )}

      <div style={s.card}>
        <div style={s.sec}>🕐 Recent Transactions</div>
        {recent.map(e=>(
          <div key={e.id} style={{...s.row,paddingBottom:8,marginBottom:8,borderBottom:`1px solid ${C.border}`}}>
            <div><div style={{fontSize:12}}>{e.desc}</div><div style={{fontSize:10,color:C.muted}}>{e.date} · {e.category}</div></div>
            <div style={{color:e.type==="income"?C.green:C.red,fontWeight:"bold",fontSize:12}}>{e.type==="income"?"+":"-"}{fmt(e.amount)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NepseTab({stocks}) {
  const total=stocks.reduce((s,st)=>s+st.shares*st.currentPrice,0);
  const cost=stocks.reduce((s,st)=>s+st.shares*st.buyPrice,0);
  const gain=total-cost;
  const SC={Banking:C.blue,Hydropower:C.green,Telecom:C.gold,Insurance:C.crimson,Microfinance:C.purple,Manufacturing:C.orange};
  return (
    <div style={s.pg}>
      <div style={s.sec}>NEPSE शेयर बजार</div>
      <div style={s.grid3}>
        {[{l:"Portfolio",v:fmtS(total),c:C.text},{l:"Gain/Loss",v:fmtS(Math.abs(gain)),c:gain>=0?C.green:C.red},{l:"Return",v:`${cost>0?((gain/cost)*100).toFixed(1):0}%`,c:gain>=0?C.green:C.red}].map((x,i)=>(
          <div key={i} style={{...s.card,margin:0,padding:10}}>
            <div style={{fontSize:9,color:C.muted}}>{x.l}</div>
            <div style={{fontSize:13,fontWeight:"bold",color:x.c}}>{x.v}</div>
          </div>
        ))}
      </div>
      {stocks.map(st=>{
        const gl=(st.currentPrice-st.buyPrice)*st.shares;
        const pct=((st.currentPrice-st.buyPrice)/st.buyPrice*100).toFixed(2);
        const col=SC[st.sector]||C.muted;
        return (
          <div key={st.id} style={s.card}>
            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={s.av(col)}>{st.symbol[0]}</div>
                <div><div style={{fontWeight:"bold"}}>{st.symbol}</div><div style={{fontSize:10,color:C.muted}}>{st.name}</div><span style={s.tag(col)}>{st.sector}</span></div>
              </div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:"bold"}}>रू {st.currentPrice}</div><div style={{fontSize:10,color:gl>=0?C.green:C.red}}>{gl>=0?"▲":"▼"} {pct}%</div></div>
            </div>
            <div style={s.div}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span><span style={{color:C.muted}}>Shares: </span>{st.shares}</span>
              <span><span style={{color:C.muted}}>Buy: </span>रू {st.buyPrice}</span>
              <span style={{color:gl>=0?C.green:C.red,fontWeight:"bold"}}>{gl>=0?"+":""}{fmt(gl)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function KhataTab({expenses,totalIncome,totalExpense,netCash}) {
  const [filter,setFilter]=useState("all");
  const CC={Food:C.gold,Transport:C.blue,Housing:C.crimson,Income:C.green,Health:C.pink,Education:C.purple,Entertainment:C.orange,Utilities:"#607D8B",Remittance:C.teal,"Dashain Bonus":C.gold,Agriculture:"#8BC34A"};
  const ICONS={Food:"🍚",Transport:"🚗",Housing:"🏠",Income:"💵",Health:"💊",Education:"📚",Entertainment:"🎬",Utilities:"💡",Remittance:"📤","Dashain Bonus":"🎉",Agriculture:"🌾"};
  const filtered=filter==="all"?expenses:expenses.filter(e=>e.type===filter);
  return (
    <div style={s.pg}>
      <div style={s.sec}>खाता किताब — Ledger</div>
      <div style={s.grid3}>
        <div style={{...s.card,margin:0,padding:10}}><div style={{fontSize:9,color:C.muted}}>आय</div><div style={{fontSize:14,fontWeight:"bold",color:C.green}}>{fmtS(totalIncome)}</div></div>
        <div style={{...s.card,margin:0,padding:10}}><div style={{fontSize:9,color:C.muted}}>खर्च</div><div style={{fontSize:14,fontWeight:"bold",color:C.red}}>{fmtS(totalExpense)}</div></div>
        <div style={{...s.card,margin:0,padding:10}}><div style={{fontSize:9,color:C.muted}}>बचत</div><div style={{fontSize:14,fontWeight:"bold",color:netCash>=0?C.green:C.red}}>{fmtS(Math.abs(netCash))}</div></div>
      </div>
      <div style={{display:"flex",gap:7,marginBottom:12}}>
        {["all","income","expense"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} style={{...s.btnSm(filter===f?C.gold:C.muted),flex:1}}>{f==="all"?"सबै":f==="income"?"आय":"खर्च"}</button>
        ))}
      </div>
      {[...filtered].reverse().map(e=>{
        const col=CC[e.category]||C.muted;
        return (
          <div key={e.id} style={{...s.card,padding:"11px 13px"}}>
            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={s.av(col)}>{ICONS[e.category]||"💰"}</div>
                <div><div style={{fontSize:12,fontWeight:"bold"}}>{e.desc}</div><div style={{fontSize:10,color:C.muted}}>{e.date}</div><span style={s.tag(col)}>{e.category}</span></div>
              </div>
              <div style={{color:e.type==="income"?C.green:C.red,fontWeight:"bold",fontSize:12}}>{e.type==="income"?"+":"-"}{fmt(e.amount)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LendBorrowTab({lends,setLends,borrows,setBorrows}) {
  const [view,setView]=useState("lend");
  const totalLent=lends.filter(l=>l.status==="pending").reduce((s,l)=>s+l.amount,0);
  const totalOwed=borrows.filter(b=>b.status==="pending").reduce((s,b)=>s+b.amount,0);
  const isOverdue=(d)=>d&&new Date(d)<new Date();
  const markDone=(id,type)=>{
    if(type==="lend") setLends(prev=>prev.map(l=>l.id===id?{...l,status:"returned"}:l));
    else setBorrows(prev=>prev.map(b=>b.id===id?{...b,status:"returned"}:b));
  };
  const list=view==="lend"?lends:borrows;
  const REL_ICONS={"साथी (Friend)":"👫","आफन्त (Relative)":"👨‍👩‍👧","छिमेकी (Neighbor)":"🏘️","सहकर्मी (Colleague)":"💼","दाजुभाइ (Brother)":"👬","दिदी (Sister)":"👯","Bank":"🏦","Other":"👤"};

  return (
    <div style={s.pg}>
      <div style={s.sec}>🤝 Lend & Borrow — उधारो</div>
      <div style={s.grid2}>
        <div style={{...s.card,margin:0,background:"#0a1a1a"}}>
          <div style={{fontSize:10,color:C.teal}}>💸 तपाईंले दिनुभएको</div>
          <div style={{fontSize:18,fontWeight:"bold",color:C.teal}}>{fmt(totalLent)}</div>
          <div style={{fontSize:10,color:C.muted}}>{lends.filter(l=>l.status==="pending").length} people owe you</div>
        </div>
        <div style={{...s.card,margin:0,background:"#1a0a0a"}}>
          <div style={{fontSize:10,color:C.orange}}>🧾 तपाईंले लिनुभएको</div>
          <div style={{fontSize:18,fontWeight:"bold",color:C.orange}}>{fmt(totalOwed)}</div>
          <div style={{fontSize:10,color:C.muted}}>{borrows.filter(b=>b.status==="pending").length} to repay</div>
        </div>
      </div>

      <div style={{display:"flex",gap:7,marginBottom:12}}>
        <button onClick={()=>setView("lend")} style={{...s.btnSm(view==="lend"?C.teal:C.muted),flex:1}}>💸 Lent Out ({lends.length})</button>
        <button onClick={()=>setView("borrow")} style={{...s.btnSm(view==="borrow"?C.orange:C.muted),flex:1}}>🧾 Borrowed ({borrows.length})</button>
      </div>

      {list.map(item=>{
        const overdue=item.status==="pending"&&isOverdue(item.dueDate);
        const color=view==="lend"?C.teal:C.orange;
        return (
          <div key={item.id} style={{...s.card,border:`1px solid ${overdue?C.crimson+"66":item.status==="returned"?C.green+"44":C.border}`}}>
            {overdue && <div style={{background:C.crimson+"22",color:C.crimson,fontSize:10,padding:"4px 8px",borderRadius:6,marginBottom:8,fontWeight:"bold"}}>⚠️ OVERDUE — Due was {item.dueDate}</div>}
            {item.status==="returned" && <div style={{background:C.green+"22",color:C.green,fontSize:10,padding:"4px 8px",borderRadius:6,marginBottom:8,fontWeight:"bold"}}>✅ Settled / Returned</div>}

            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{...s.av(color),fontSize:18}}>{REL_ICONS[item.relation]||"👤"}</div>
                <div>
                  <div style={{fontWeight:"bold",fontSize:14}}>{item.name}</div>
                  <div style={{fontSize:10,color:C.muted}}>{item.relation}</div>
                  {item.phone && <a href={`tel:${item.phone}`} style={{fontSize:11,color:color,textDecoration:"none"}}>📞 {item.phone}</a>}
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:"bold",color:color,fontSize:15}}>{fmt(item.amount)}</div>
                {item.dueDate && <div style={{fontSize:10,color:C.muted}}>Due: {item.dueDate}</div>}
                <div style={{fontSize:10,color:C.muted}}>From: {item.date}</div>
              </div>
            </div>

            {item.note && <div style={{fontSize:11,color:C.muted,marginTop:8,background:C.border,padding:"6px 10px",borderRadius:8}}>📝 {item.note}</div>}

            <div style={{display:"flex",gap:7,marginTop:10}}>
              {item.phone && <a href={`tel:${item.phone}`} style={{...s.btnSm(color),flex:1,textAlign:"center",textDecoration:"none",display:"block",padding:"7px 0"}}>📞 Call</a>}
              {item.phone && <a href={`sms:${item.phone}`} style={{...s.btnSm(C.blue),flex:1,textAlign:"center",textDecoration:"none",display:"block",padding:"7px 0"}}>💬 SMS</a>}
              {item.status==="pending" && (
                <button onClick={()=>markDone(item.id,view)} style={{...s.btnSm(C.green),flex:1}}>✅ Settled</button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function LoansTab({loans,setLoans}) {
  const totalDue=loans.reduce((s,l)=>s+(l.amount-l.paid),0);
  return (
    <div style={s.pg}>
      <div style={s.sec}>🏦 ऋण — Bank Loans</div>
      <div style={s.grid2}>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.muted}}>Total Borrowed</div><div style={{fontSize:17,fontWeight:"bold"}}>{fmtS(loans.reduce((s,l)=>s+l.amount,0))}</div></div>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.crimson}}>Still Due</div><div style={{fontSize:17,fontWeight:"bold",color:C.crimson}}>{fmtS(totalDue)}</div></div>
      </div>
      {loans.map(loan=>{
        const due=loan.amount-loan.paid;
        const paidPct=((loan.paid/loan.amount)*100).toFixed(0);
        const monthlyEMI=loan.rate&&loan.tenure?(loan.amount*(loan.rate/100/12)*Math.pow(1+loan.rate/100/12,loan.tenure))/(Math.pow(1+loan.rate/100/12,loan.tenure)-1):0;
        return (
          <div key={loan.id} style={s.card}>
            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={s.av(C.crimson)}>{loan.icon||"🏦"}</div>
                <div>
                  <div style={{fontWeight:"bold"}}>{loan.name}</div>
                  <div style={{fontSize:10,color:C.muted}}>{loan.note} · {loan.rate}% p.a.</div>
                  {loan.phone && <a href={`tel:${loan.phone}`} style={{fontSize:10,color:C.teal,textDecoration:"none"}}>📞 {loan.phone}</a>}
                </div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{color:C.crimson,fontWeight:"bold"}}>{fmt(due)} due</div>
                {monthlyEMI>0 && <div style={{fontSize:10,color:C.muted}}>EMI: {fmt(Math.round(monthlyEMI))}/mo</div>}
              </div>
            </div>
            <div style={{marginTop:10}}>
              <div style={{...s.row,fontSize:10,color:C.muted,marginBottom:4}}>
                <span>Paid: {fmt(loan.paid)}</span><span>{paidPct}% done</span>
              </div>
              <div style={{height:7,borderRadius:4,background:C.border,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${paidPct}%`,background:`linear-gradient(90deg,${C.green},${C.teal})`,borderRadius:4}}/>
              </div>
            </div>
            <div style={{display:"flex",gap:7,marginTop:10}}>
              <button onClick={()=>{
                const amt=prompt(`Record payment for ${loan.name} (NPR):`);
                if(amt&&!isNaN(amt)) setLoans(prev=>prev.map(l=>l.id===loan.id?{...l,paid:Math.min(l.paid+Number(amt),l.amount)}:l));
              }} style={{...s.btnSm(C.green),flex:1,textAlign:"center"}}>+ Record Payment</button>
              {loan.phone && <a href={`tel:${loan.phone}`} style={{...s.btnSm(C.teal),flex:1,textAlign:"center",textDecoration:"none",display:"block",padding:"6px 0"}}>📞 Call Bank</a>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GoalsTab({goals,setGoals}) {
  return (
    <div style={s.pg}>
      <div style={s.sec}>लक्ष्य — Financial Goals</div>
      {goals.map(g=>{
        const pct=Math.min((g.saved/g.target)*100,100).toFixed(0);
        return (
          <div key={g.id} style={s.card}>
            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{fontSize:26}}>{g.icon}</div>
                <div><div style={{fontWeight:"bold"}}>{g.name}</div><div style={{fontSize:10,color:C.muted}}>Target by {g.deadline}</div></div>
              </div>
              <div style={s.badge(g.color)}>{pct}%</div>
            </div>
            <div style={{marginTop:10}}>
              <div style={{height:7,borderRadius:4,background:C.border,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct}%`,background:g.color,borderRadius:4}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:10,marginTop:5}}>
                <span style={{color:g.color}}>Saved: {fmt(g.saved)}</span>
                <span style={{color:C.muted}}>Left: {fmt(g.target-g.saved)}</span>
              </div>
            </div>
            <button onClick={()=>{
              const amt=prompt(`Add savings to "${g.name}" (NPR):`);
              if(amt&&!isNaN(amt)) setGoals(prev=>prev.map(x=>x.id===g.id?{...x,saved:x.saved+Number(amt)}:x));
            }} style={{...s.btnSm(g.color),width:"100%",textAlign:"center",marginTop:10,padding:"8px 0"}}>+ Add Savings</button>
          </div>
        );
      })}
    </div>
  );
}

function SavingsTab({savings}) {
  const total=savings.reduce((s,sv)=>s+sv.amount,0);
  const totalInt=savings.reduce((s,sv)=>s+sv.amount*(sv.rate/100)*(sv.months/12),0);
  const TC={"Fixed Deposit":C.gold,"Cooperative":C.green,"PF/EPF":C.blue,"Recurring Deposit":C.crimson,"Savings Account":C.teal,"Debenture":C.purple};
  return (
    <div style={s.pg}>
      <div style={s.sec}>बचत — Savings & Deposits</div>
      <div style={s.grid2}>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.muted}}>Total Deposited</div><div style={{fontSize:17,fontWeight:"bold"}}>{fmtS(total)}</div></div>
        <div style={{...s.card,margin:0}}><div style={{fontSize:10,color:C.green}}>Expected Interest</div><div style={{fontSize:17,fontWeight:"bold",color:C.green}}>{fmtS(totalInt)}</div></div>
      </div>
      {savings.map(sv=>{
        const interest=sv.amount*(sv.rate/100)*(sv.months/12);
        const col=TC[sv.type]||C.muted;
        return (
          <div key={sv.id} style={s.card}>
            <div style={s.row}>
              <div style={{display:"flex",alignItems:"center",gap:9}}>
                <div style={s.av(col)}>🏦</div>
                <div><div style={{fontWeight:"bold"}}>{sv.name}</div><span style={s.tag(col)}>{sv.type}</span></div>
              </div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:"bold"}}>{fmt(sv.amount)}</div><div style={{fontSize:10,color:C.muted}}>{sv.rate}% p.a.</div></div>
            </div>
            <div style={s.div}/>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:11}}>
              <span style={{color:C.muted}}>{sv.months>=12?`${sv.months/12}yr`:`${sv.months}mo`}</span>
              <span style={{color:C.green}}>+{fmt(Math.round(interest))}</span>
              <span style={{fontWeight:"bold"}}>{fmtS(sv.amount+interest)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function AddTab({expenses,setExpenses,stocks,setStocks,goals,setGoals,savings,setSavings,lends,setLends,borrows,setBorrows,loans,setLoans}) {
  const [sub,setSub]=useState(0);
  const SUBS=["💰 Khata","📈 NEPSE","💸 Lend","🧾 Borrow","🏦 Loan","🎯 Goal","💾 Savings"];
  const today=new Date().toISOString().slice(0,10);

  const [kF,setKF]=useState({desc:"",amount:"",category:"Food",type:"expense",date:today});
  const [nF,setNF]=useState({symbol:"",name:"",shares:"",buyPrice:"",currentPrice:"",sector:"Banking"});
  const [lF,setLF]=useState({name:"",phone:"",relation:"साथी (Friend)",amount:"",date:today,dueDate:"",note:""});
  const [bF,setBF]=useState({name:"",phone:"",relation:"साथी (Friend)",amount:"",date:today,dueDate:"",note:""});
  const [loF,setLoF]=useState({name:"",phone:"",amount:"",paid:"0",rate:"",tenure:"",note:"",icon:"🏠",startDate:today});
  const [gF,setGF]=useState({name:"",icon:"🏠",target:"",saved:"",deadline:"2027"});
  const [svF,setSvF]=useState({name:"",amount:"",rate:"",months:"12",type:"Fixed Deposit"});

  const RELATIONS=["साथी (Friend)","आफन्त (Relative)","छिमेकी (Neighbor)","सहकर्मी (Colleague)","दाजुभाइ (Brother)","दिदी (Sister)","Other"];

  return (
    <div style={s.pg}>
      <div style={s.sec}>नयाँ थप्नुहोस् — Add New</div>
      <div style={{display:"flex",overflowX:"auto",gap:6,marginBottom:14,paddingBottom:4}}>
        {SUBS.map((t,i)=>(
          <button key={i} onClick={()=>setSub(i)} style={{...s.btnSm(sub===i?C.gold:C.muted),whiteSpace:"nowrap",padding:"7px 11px"}}>{t}</button>
        ))}
      </div>

      {sub===0 && (
        <div style={s.card}>
          <div style={s.sec}>Add Transaction</div>
          <input style={s.inp} placeholder="विवरण (Description)" value={kF.desc} onChange={e=>setKF({...kF,desc:e.target.value})}/>
          <input style={s.inp} placeholder="रकम (Amount NPR)" type="number" value={kF.amount} onChange={e=>setKF({...kF,amount:e.target.value})}/>
          <select style={s.sel} value={kF.type} onChange={e=>setKF({...kF,type:e.target.value})}>
            <option value="income">आय (Income)</option><option value="expense">खर्च (Expense)</option>
          </select>
          <select style={s.sel} value={kF.category} onChange={e=>setKF({...kF,category:e.target.value})}>
            {["Food","Transport","Housing","Health","Education","Entertainment","Utilities","Income","Dashain Bonus","Festival","Agriculture","Remittance","Business","Other"].map(c=><option key={c}>{c}</option>)}
          </select>
          <input style={s.inp} type="date" value={kF.date} onChange={e=>setKF({...kF,date:e.target.value})}/>
          <button style={s.btn(C.green)} onClick={()=>{
            if(!kF.desc||!kF.amount)return alert("Please fill description and amount!");
            setExpenses(p=>[...p,{...kF,id:Date.now(),amount:Number(kF.amount)}]);
            setKF({desc:"",amount:"",category:"Food",type:"expense",date:today});
            alert("✅ Transaction added!");
          }}>✅ Add Transaction</button>
        </div>
      )}

      {sub===1 && (
        <div style={s.card}>
          <div style={s.sec}>Add NEPSE Stock</div>
          <input style={s.inp} placeholder="Symbol (e.g. NABIL)" value={nF.symbol} onChange={e=>setNF({...nF,symbol:e.target.value.toUpperCase()})}/>
          <input style={s.inp} placeholder="Company Name" value={nF.name} onChange={e=>setNF({...nF,name:e.target.value})}/>
          <input style={s.inp} placeholder="Shares (किट्टा)" type="number" value={nF.shares} onChange={e=>setNF({...nF,shares:e.target.value})}/>
          <input style={s.inp} placeholder="Buy Price (रू)" type="number" value={nF.buyPrice} onChange={e=>setNF({...nF,buyPrice:e.target.value})}/>
          <input style={s.inp} placeholder="Current Price (रू)" type="number" value={nF.currentPrice} onChange={e=>setNF({...nF,currentPrice:e.target.value})}/>
          <select style={s.sel} value={nF.sector} onChange={e=>setNF({...nF,sector:e.target.value})}>
            {["Banking","Hydropower","Telecom","Insurance","Microfinance","Manufacturing","Hotels","Finance","Development Bank"].map(x=><option key={x}>{x}</option>)}
          </select>
          <button style={s.btn(C.blue)} onClick={()=>{
            if(!nF.symbol||!nF.shares)return alert("Please fill symbol and shares!");
            setStocks(p=>[...p,{...nF,id:Date.now(),shares:Number(nF.shares),buyPrice:Number(nF.buyPrice),currentPrice:Number(nF.currentPrice)}]);
            setNF({symbol:"",name:"",shares:"",buyPrice:"",currentPrice:"",sector:"Banking"});
            alert("✅ Stock added!");
          }}>📈 Add Stock</button>
        </div>
      )}

      {sub===2 && (
        <div style={s.card}>
          <div style={{...s.sec,color:C.teal}}>💸 Record Money Lent — उधारो दिनुभयो</div>
          <input style={s.inp} placeholder="Person's Full Name *" value={lF.name} onChange={e=>setLF({...lF,name:e.target.value})}/>
          <input style={s.inp} placeholder="📞 Phone Number (फोन नम्बर)" type="tel" value={lF.phone} onChange={e=>setLF({...lF,phone:e.target.value})}/>
          <select style={s.sel} value={lF.relation} onChange={e=>setLF({...lF,relation:e.target.value})}>
            {RELATIONS.map(x=><option key={x}>{x}</option>)}
          </select>
          <input style={s.inp} placeholder="Amount Lent (NPR) *" type="number" value={lF.amount} onChange={e=>setLF({...lF,amount:e.target.value})}/>
          <label style={{fontSize:11,color:C.muted,display:"block",marginBottom:4}}>Date Lent</label>
          <input style={s.inp} type="date" value={lF.date} onChange={e=>setLF({...lF,date:e.target.value})}/>
          <label style={{fontSize:11,color:C.muted,display:"block",marginBottom:4}}>Expected Return Date</label>
          <input style={s.inp} type="date" value={lF.dueDate} onChange={e=>setLF({...lF,dueDate:e.target.value})}/>
          <input style={s.inp} placeholder="📝 Note / Reason (कारण)" value={lF.note} onChange={e=>setLF({...lF,note:e.target.value})}/>
          <button style={s.btn(C.teal)} onClick={()=>{
            if(!lF.name||!lF.amount)return alert("Please fill name and amount!");
            setLends(p=>[...p,{...lF,id:Date.now(),amount:Number(lF.amount),status:"pending",type:"lend"}]);
            setLF({name:"",phone:"",relation:"साथी (Friend)",amount:"",date:today,dueDate:"",note:""});
            alert("✅ Lend record saved!");
          }}>💸 Save Lend Record</button>
        </div>
      )}

      {sub===3 && (
        <div style={s.card}>
          <div style={{...s.sec,color:C.orange}}>🧾 Record Money Borrowed — उधारो लिनुभयो</div>
          <input style={s.inp} placeholder="Person's Full Name *" value={bF.name} onChange={e=>setBF({...bF,name:e.target.value})}/>
          <input style={s.inp} placeholder="📞 Phone Number (फोन नम्बर)" type="tel" value={bF.phone} onChange={e=>setBF({...bF,phone:e.target.value})}/>
          <select style={s.sel} value={bF.relation} onChange={e=>setBF({...bF,relation:e.target.value})}>
            {RELATIONS.map(x=><option key={x}>{x}</option>)}
          </select>
          <input style={s.inp} placeholder="Amount Borrowed (NPR) *" type="number" value={bF.amount} onChange={e=>setBF({...bF,amount:e.target.value})}/>
          <label style={{fontSize:11,color:C.muted,display:"block",marginBottom:4}}>Date Borrowed</label>
          <input style={s.inp} type="date" value={bF.date} onChange={e=>setBF({...bF,date:e.target.value})}/>
          <label style={{fontSize:11,color:C.muted,display:"block",marginBottom:4}}>Repayment Due Date</label>
          <input style={s.inp} type="date" value={bF.dueDate} onChange={e=>setBF({...bF,dueDate:e.target.value})}/>
          <input style={s.inp} placeholder="📝 Note / Reason (कारण)" value={bF.note} onChange={e=>setBF({...bF,note:e.target.value})}/>
          <button style={s.btn(C.orange)} onClick={()=>{
            if(!bF.name||!bF.amount)return alert("Please fill name and amount!");
            setBorrows(p=>[...p,{...bF,id:Date.now(),amount:Number(bF.amount),status:"pending",type:"borrow"}]);
            setBF({name:"",phone:"",relation:"साथी (Friend)",amount:"",date:today,dueDate:"",note:""});
            alert("✅ Borrow record saved!");
          }}>🧾 Save Borrow Record</button>
        </div>
      )}

      {sub===4 && (
        <div style={s.card}>
          <div style={{...s.sec,color:C.crimson}}>🏦 Add Bank Loan — ऋण थप्नुहोस्</div>
          <select style={s.sel} value={loF.icon} onChange={e=>setLoF({...loF,icon:e.target.value})}>
            {[["🏠","Home Loan"],["🚗","Vehicle Loan"],["📚","Education Loan"],["💼","Business Loan"],["🌾","Agriculture Loan"],["🏦","Other Bank Loan"]].map(([ic,lb])=><option key={ic} value={ic}>{ic} {lb}</option>)}
          </select>
          <input style={s.inp} placeholder="Bank / Institution Name *" value={loF.name} onChange={e=>setLoF({...loF,name:e.target.value})}/>
          <input style={s.inp} placeholder="📞 Bank Phone Number" type="tel" value={loF.phone} onChange={e=>setLoF({...loF,phone:e.target.value})}/>
          <input style={s.inp} placeholder="Total Loan Amount (NPR) *" type="number" value={loF.amount} onChange={e=>setLoF({...loF,amount:e.target.value})}/>
          <input style={s.inp} placeholder="Already Paid (NPR)" type="number" value={loF.paid} onChange={e=>setLoF({...loF,paid:e.target.value})}/>
          <input style={s.inp} placeholder="Interest Rate % p.a." type="number" value={loF.rate} onChange={e=>setLoF({...loF,rate:e.target.value})}/>
          <input style={s.inp} placeholder="Tenure (Months e.g. 60)" type="number" value={loF.tenure} onChange={e=>setLoF({...loF,tenure:e.target.value})}/>
          <input style={s.inp} placeholder="📝 Note (e.g. Home Loan Kathmandu)" value={loF.note} onChange={e=>setLoF({...loF,note:e.target.value})}/>
          <button style={s.btn(C.crimson)} onClick={()=>{
            if(!loF.name||!loF.amount)return alert("Please fill bank name and amount!");
            setLoans(p=>[...p,{...loF,id:Date.now(),amount:Number(loF.amount),paid:Number(loF.paid||0),rate:Number(loF.rate||0),tenure:Number(loF.tenure||0)}]);
            setLoF({name:"",phone:"",amount:"",paid:"0",rate:"",tenure:"",note:"",icon:"🏠",startDate:today});
            alert("✅ Loan record added!");
          }}>🏦 Add Loan Record</button>
        </div>
      )}

      {sub===5 && (
        <div style={s.card}>
          <div style={s.sec}>Add Financial Goal</div>
          <input style={s.inp} placeholder="Goal Name *" value={gF.name} onChange={e=>setGF({...gF,name:e.target.value})}/>
          <select style={s.sel} value={gF.icon} onChange={e=>setGF({...gF,icon:e.target.value})}>
            {["🏠","🚗","🛕","✈️","🎓","💍","🏥","🛡️","📱","🌾","💼","🎉"].map(i=><option key={i}>{i}</option>)}
          </select>
          <input style={s.inp} placeholder="Target Amount (NPR) *" type="number" value={gF.target} onChange={e=>setGF({...gF,target:e.target.value})}/>
          <input style={s.inp} placeholder="Already Saved (NPR)" type="number" value={gF.saved} onChange={e=>setGF({...gF,saved:e.target.value})}/>
          <input style={s.inp} placeholder="Deadline Year (e.g. 2027)" value={gF.deadline} onChange={e=>setGF({...gF,deadline:e.target.value})}/>
          <button style={s.btn(C.crimson)} onClick={()=>{
            if(!gF.name||!gF.target)return alert("Please fill goal name and target!");
            setGoals(p=>[...p,{...gF,id:Date.now(),target:Number(gF.target),saved:Number(gF.saved||0),color:C.gold}]);
            setGF({name:"",icon:"🏠",target:"",saved:"",deadline:"2027"});
            alert("✅ Goal added!");
          }}>🎯 Add Goal</button>
        </div>
      )}

      {sub===6 && (
        <div style={s.card}>
          <div style={s.sec}>Add Savings / Deposit</div>
          <input style={s.inp} placeholder="Bank / Institution Name *" value={svF.name} onChange={e=>setSvF({...svF,name:e.target.value})}/>
          <input style={s.inp} placeholder="Amount (NPR) *" type="number" value={svF.amount} onChange={e=>setSvF({...svF,amount:e.target.value})}/>
          <input style={s.inp} placeholder="Interest Rate % p.a." type="number" value={svF.rate} onChange={e=>setSvF({...svF,rate:e.target.value})}/>
          <input style={s.inp} placeholder="Duration (Months)" type="number" value={svF.months} onChange={e=>setSvF({...svF,months:e.target.value})}/>
          <select style={s.sel} value={svF.type} onChange={e=>setSvF({...svF,type:e.target.value})}>
            {["Fixed Deposit","Cooperative","PF/EPF","Recurring Deposit","Savings Account","Hydropower IPO","Debenture"].map(t=><option key={t}>{t}</option>)}
          </select>
          <button style={s.btn(C.gold)} onClick={()=>{
            if(!svF.name||!svF.amount)return alert("Please fill bank name and amount!");
            setSavings(p=>[...p,{...svF,id:Date.now(),amount:Number(svF.amount),rate:Number(svF.rate||0),months:Number(svF.months||12)}]);
            setSvF({name:"",amount:"",rate:"",months:"12",type:"Fixed Deposit"});
            alert("✅ Savings added!");
          }}>💾 Add Savings</button>
        </div>
      )}
    </div>
  );
}