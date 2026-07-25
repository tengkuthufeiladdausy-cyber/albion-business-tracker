import csv, io
from pathlib import Path
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, FileResponse
from sqlalchemy.orm import Session
from sqlalchemy import select
from openpyxl import Workbook
from openpyxl.styles import Font

from .database import Base, engine, get_db
from .models import CourierSession, FishingSession, RefiningSession, MarketTrade, AppSettings
from .schemas import *

Base.metadata.create_all(bind=engine)
app=FastAPI(title="Albion Business Tracker API",version="2.0.0-part6.1")
app.add_middleware(CORSMiddleware,allow_origins=["http://127.0.0.1:5173","http://localhost:5173"],allow_credentials=True,allow_methods=["*"],allow_headers=["*"])

def settings_row(db):
    x=db.get(AppSettings,1)
    if not x:
        x=AppSettings(id=1,starting_balance=0,goal_silver=1_000_000_000);db.add(x);db.commit();db.refresh(x)
    return x

def get404(db,m,i,label):
    x=db.get(m,i)
    if not x: raise HTTPException(404,f"{label} not found")
    return x

def cr(x): return CourierRead(id=x.id,date=x.date,duration_hours=x.duration_hours,trips=x.trips,order_cost=x.order_cost,pie_cost=x.pie_cost,journal_cost=x.journal_cost,repair_cost=x.repair_cost,sales=x.sales,pk_loss=x.pk_loss,notes=x.notes,created_at=x.created_at,total_cost=x.total_cost,profit=x.profit,roi=x.roi,silver_per_hour=x.silver_per_hour)
def fr(x): return FishingRead(id=x.id,date=x.date,duration_hours=x.duration_hours,bait_cost=x.bait_cost,pie_cost=x.pie_cost,journal_cost=x.journal_cost,repair_cost=x.repair_cost,sales=x.sales,pk_loss=x.pk_loss,notes=x.notes,created_at=x.created_at,total_cost=x.total_cost,profit=x.profit,roi=x.roi,silver_per_hour=x.silver_per_hour)
def rr(x): return RefiningRead(id=x.id,date=x.date,material_cost=x.material_cost,usage_fee=x.usage_fee,transport_cost=x.transport_cost,sales=x.sales,focus_used=x.focus_used,return_rate=x.return_rate,notes=x.notes,created_at=x.created_at,total_cost=x.total_cost,profit=x.profit,roi=x.roi,profit_per_10k_focus=x.profit_per_10k_focus)
def mr(x): return MarketRead(id=x.id,date=x.date,item_name=x.item_name,city=x.city,buy_price=x.buy_price,sell_price=x.sell_price,quantity=x.quantity,tax_percent=x.tax_percent,notes=x.notes,created_at=x.created_at,total_cost=x.total_cost,revenue=x.revenue,tax_cost=x.tax_cost,profit=x.profit,roi=x.roi)

@app.get("/")
def root(): return {"status":"online","part":"6.1"}

@app.get("/api/courier",response_model=list[CourierRead])
def gc(db:Session=Depends(get_db)): return [cr(x) for x in db.scalars(select(CourierSession).order_by(CourierSession.id.desc())).all()]
@app.post("/api/courier",response_model=CourierRead)
def cc(p:CourierCreate,db:Session=Depends(get_db)): x=CourierSession(**p.model_dump());db.add(x);db.commit();db.refresh(x);return cr(x)
@app.put("/api/courier/{i}",response_model=CourierRead)
def uc(i:int,p:CourierUpdate,db:Session=Depends(get_db)):
    x=get404(db,CourierSession,i,"Courier")
    for k,v in p.model_dump().items(): setattr(x,k,v)
    db.commit();db.refresh(x);return cr(x)
@app.delete("/api/courier/{i}")
def dc(i:int,db:Session=Depends(get_db)): x=get404(db,CourierSession,i,"Courier");db.delete(x);db.commit();return {"deleted":True}

@app.get("/api/fishing",response_model=list[FishingRead])
def gf(db:Session=Depends(get_db)): return [fr(x) for x in db.scalars(select(FishingSession).order_by(FishingSession.id.desc())).all()]
@app.post("/api/fishing",response_model=FishingRead)
def cf(p:FishingCreate,db:Session=Depends(get_db)): x=FishingSession(**p.model_dump());db.add(x);db.commit();db.refresh(x);return fr(x)
@app.put("/api/fishing/{i}",response_model=FishingRead)
def uf(i:int,p:FishingUpdate,db:Session=Depends(get_db)):
    x=get404(db,FishingSession,i,"Fishing")
    for k,v in p.model_dump().items(): setattr(x,k,v)
    db.commit();db.refresh(x);return fr(x)
@app.delete("/api/fishing/{i}")
def df(i:int,db:Session=Depends(get_db)): x=get404(db,FishingSession,i,"Fishing");db.delete(x);db.commit();return {"deleted":True}

@app.get("/api/refining",response_model=list[RefiningRead])
def gr(db:Session=Depends(get_db)): return [rr(x) for x in db.scalars(select(RefiningSession).order_by(RefiningSession.id.desc())).all()]
@app.post("/api/refining",response_model=RefiningRead)
def crr(p:RefiningCreate,db:Session=Depends(get_db)): x=RefiningSession(**p.model_dump());db.add(x);db.commit();db.refresh(x);return rr(x)
@app.put("/api/refining/{i}",response_model=RefiningRead)
def ur(i:int,p:RefiningUpdate,db:Session=Depends(get_db)):
    x=get404(db,RefiningSession,i,"Refining")
    for k,v in p.model_dump().items(): setattr(x,k,v)
    db.commit();db.refresh(x);return rr(x)
@app.delete("/api/refining/{i}")
def dr(i:int,db:Session=Depends(get_db)): x=get404(db,RefiningSession,i,"Refining");db.delete(x);db.commit();return {"deleted":True}

@app.get("/api/market",response_model=list[MarketRead])
def gm(db:Session=Depends(get_db)): return [mr(x) for x in db.scalars(select(MarketTrade).order_by(MarketTrade.id.desc())).all()]
@app.post("/api/market",response_model=MarketRead)
def cm(p:MarketCreate,db:Session=Depends(get_db)): x=MarketTrade(**p.model_dump());db.add(x);db.commit();db.refresh(x);return mr(x)
@app.put("/api/market/{i}",response_model=MarketRead)
def um(i:int,p:MarketUpdate,db:Session=Depends(get_db)):
    x=get404(db,MarketTrade,i,"Market")
    for k,v in p.model_dump().items(): setattr(x,k,v)
    db.commit();db.refresh(x);return mr(x)
@app.delete("/api/market/{i}")
def dm(i:int,db:Session=Depends(get_db)): x=get404(db,MarketTrade,i,"Market");db.delete(x);db.commit();return {"deleted":True}

@app.get("/api/settings",response_model=SettingsRead)
def gs(db:Session=Depends(get_db)):
    x=settings_row(db);return SettingsRead(starting_balance=x.starting_balance,goal_silver=x.goal_silver)
@app.put("/api/settings",response_model=SettingsRead)
def us(p:SettingsUpdate,db:Session=Depends(get_db)):
    x=settings_row(db);x.starting_balance=p.starting_balance;x.goal_silver=max(p.goal_silver,1);db.commit();db.refresh(x);return SettingsRead(starting_balance=x.starting_balance,goal_silver=x.goal_silver)

@app.get("/api/dashboard/summary",response_model=DashboardSummary)
def dash(db:Session=Depends(get_db)):
    c=db.scalars(select(CourierSession)).all();f=db.scalars(select(FishingSession)).all();r=db.scalars(select(RefiningSession)).all();m=db.scalars(select(MarketTrade)).all();s=settings_row(db)
    profit=sum(x.profit for x in c)+sum(x.profit for x in f)+sum(x.profit for x in r)+sum(x.profit for x in m)
    modal=sum(x.total_cost for x in c)+sum(x.total_cost for x in f)+sum(x.total_cost for x in r)+sum(x.total_cost for x in m)
    hours=sum(x.duration_hours for x in c)+sum(x.duration_hours for x in f);current=max(s.starting_balance+profit,0)
    return DashboardSummary(total_profit=profit,total_modal=modal,total_sessions=len(c)+len(f)+len(r)+len(m),total_hours=hours,silver_per_hour=profit/hours if hours else 0,goal=s.goal_silver,starting_balance=s.starting_balance,current_silver=current,goal_progress_percent=current/s.goal_silver*100 if s.goal_silver else 0)

EXPORTS={
"courier":("Courier",CourierSession,["ID","Date","Hours","Trips","Order Cost","Pie","Journal","Repair","PK Loss","Total Cost","Sales","Profit","ROI","Silver/Hour","Notes"],lambda x:[x.id,x.date,x.duration_hours,x.trips,x.order_cost,x.pie_cost,x.journal_cost,x.repair_cost,x.pk_loss,x.total_cost,x.sales,x.profit,x.roi,x.silver_per_hour,x.notes]),
"fishing":("Fishing",FishingSession,["ID","Date","Hours","Bait","Pie","Journal","Repair","PK Loss","Total Cost","Sales","Profit","ROI","Silver/Hour","Notes"],lambda x:[x.id,x.date,x.duration_hours,x.bait_cost,x.pie_cost,x.journal_cost,x.repair_cost,x.pk_loss,x.total_cost,x.sales,x.profit,x.roi,x.silver_per_hour,x.notes]),
"refining":("Refining",RefiningSession,["ID","Date","Material","Usage Fee","Transport","Total Cost","Sales","Profit","ROI","Focus","Return Rate","Profit/10K","Notes"],lambda x:[x.id,x.date,x.material_cost,x.usage_fee,x.transport_cost,x.total_cost,x.sales,x.profit,x.roi,x.focus_used,x.return_rate,x.profit_per_10k_focus,x.notes]),
"market":("Market",MarketTrade,["ID","Date","Item","City","Qty","Buy","Sell","Tax %","Modal","Revenue","Tax Cost","Profit","ROI","Notes"],lambda x:[x.id,x.date,x.item_name,x.city,x.quantity,x.buy_price,x.sell_price,x.tax_percent,x.total_cost,x.revenue,x.tax_cost,x.profit,x.roi,x.notes])
}

def exp(db,kind):
    if kind not in EXPORTS: raise HTTPException(404,"Unknown export type")
    title,model,headers,rowfn=EXPORTS[kind]
    items=db.scalars(select(model).order_by(model.id)).all()
    return title,headers,[rowfn(x) for x in items]

@app.get("/api/export/{kind}.csv")
def csv_export(kind:str,db:Session=Depends(get_db)):
    title,headers,rows=exp(db,kind);s=io.StringIO();w=csv.writer(s);w.writerow(headers);w.writerows(rows)
    return StreamingResponse(iter([s.getvalue().encode("utf-8-sig")]),media_type="text/csv",headers={"Content-Disposition":f'attachment; filename="{kind}.csv"'})

def add_sheet(wb,title,headers,rows):
    ws=wb.create_sheet(title);ws.append(headers)
    for c in ws[1]: c.font=Font(bold=True)
    for row in rows: ws.append(row)
    ws.freeze_panes="A2"
    for col in ws.columns:
        width=min(max(max(len(str(c.value or "")) for c in col)+2,10),32)
        ws.column_dimensions[col[0].column_letter].width=width

def wb_response(wb,name):
    bio=io.BytesIO();wb.save(bio);bio.seek(0)
    return StreamingResponse(bio,media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",headers={"Content-Disposition":f'attachment; filename="{name}"'})

@app.get("/api/export/activity/{kind}.xlsx")
def xlsx_one(kind:str,db:Session=Depends(get_db)):
    title,headers,rows=exp(db,kind);wb=Workbook();wb.remove(wb.active);add_sheet(wb,title,headers,rows);return wb_response(wb,f"{kind}.xlsx")

@app.get("/api/export/all.xlsx")
def export_all_excel(
    db: Session = Depends(get_db)
):
    wb = Workbook()

    # Remove the default blank sheet.
    if wb.active is not None:
        wb.remove(wb.active)

    # COURIER
    courier_items = db.scalars(
        select(CourierSession)
        .order_by(CourierSession.id)
    ).all()

    add_sheet(
        wb,
        "Courier",
        EXPORTS["courier"][2],
        [
            EXPORTS["courier"][3](item)
            for item in courier_items
        ]
    )

    # FISHING
    fishing_items = db.scalars(
        select(FishingSession)
        .order_by(FishingSession.id)
    ).all()

    add_sheet(
        wb,
        "Fishing",
        EXPORTS["fishing"][2],
        [
            EXPORTS["fishing"][3](item)
            for item in fishing_items
        ]
    )

    # REFINING
    refining_items = db.scalars(
        select(RefiningSession)
        .order_by(RefiningSession.id)
    ).all()

    add_sheet(
        wb,
        "Refining",
        EXPORTS["refining"][2],
        [
            EXPORTS["refining"][3](item)
            for item in refining_items
        ]
    )

    # MARKET
    market_items = db.scalars(
        select(MarketTrade)
        .order_by(MarketTrade.id)
    ).all()

    add_sheet(
        wb,
        "Market",
        EXPORTS["market"][2],
        [
            EXPORTS["market"][3](item)
            for item in market_items
        ]
    )

    # Sanity check: this endpoint must always create exactly these 4 sheets.
    expected_sheets = [
        "Courier",
        "Fishing",
        "Refining",
        "Market"
    ]

    if wb.sheetnames != expected_sheets:
        raise HTTPException(
            status_code=500,
            detail={
                "message": "Excel sheet generation failed",
                "expected": expected_sheets,
                "actual": wb.sheetnames
            }
        )

    return wb_response(
        wb,
        "albion_tracker_all_v62.xlsx"
    )


@app.get("/api/export/debug")
def export_debug():
    return {
        "backend_version": "6.2-export-fix",
        "expected_all_excel_sheets": [
            "Courier",
            "Fishing",
            "Refining",
            "Market"
        ]
    }


@app.get("/api/backup/database")
def backup():
    p=Path(str(engine.url).replace("sqlite:///","",1))
    if not p.is_absolute(): p=Path(__file__).resolve().parent.parent/p
    if not p.exists(): raise HTTPException(404,"SQLite file not found")
    return FileResponse(str(p),media_type="application/octet-stream",filename="albion_tracker_backup.db")
