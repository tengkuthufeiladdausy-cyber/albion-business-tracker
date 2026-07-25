from datetime import datetime
from sqlalchemy import Integer, Float, String, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from .database import Base


class CourierSession(Base):
    __tablename__ = "courier_sessions"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[str] = mapped_column(String, default="")
    duration_hours: Mapped[float] = mapped_column(Float, default=0)
    trips: Mapped[int] = mapped_column(Integer, default=0)
    order_cost: Mapped[float] = mapped_column(Float, default=0)
    pie_cost: Mapped[float] = mapped_column(Float, default=0)
    journal_cost: Mapped[float] = mapped_column(Float, default=0)
    repair_cost: Mapped[float] = mapped_column(Float, default=0)
    sales: Mapped[float] = mapped_column(Float, default=0)
    pk_loss: Mapped[float] = mapped_column(Float, default=0)
    notes: Mapped[str] = mapped_column(String, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    @property
    def total_cost(self):
        return self.order_cost+self.pie_cost+self.journal_cost+self.repair_cost+self.pk_loss
    @property
    def profit(self): return self.sales-self.total_cost
    @property
    def roi(self): return self.profit/self.total_cost*100 if self.total_cost>0 else 0
    @property
    def silver_per_hour(self): return self.profit/self.duration_hours if self.duration_hours>0 else 0


class FishingSession(Base):
    __tablename__ = "fishing_sessions"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[str] = mapped_column(String, default="")
    duration_hours: Mapped[float] = mapped_column(Float, default=0)
    bait_cost: Mapped[float] = mapped_column(Float, default=0)
    pie_cost: Mapped[float] = mapped_column(Float, default=0)
    journal_cost: Mapped[float] = mapped_column(Float, default=0)
    repair_cost: Mapped[float] = mapped_column(Float, default=0)
    sales: Mapped[float] = mapped_column(Float, default=0)
    pk_loss: Mapped[float] = mapped_column(Float, default=0)
    notes: Mapped[str] = mapped_column(String, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    @property
    def total_cost(self):
        return self.bait_cost+self.pie_cost+self.journal_cost+self.repair_cost+self.pk_loss
    @property
    def profit(self): return self.sales-self.total_cost
    @property
    def roi(self): return self.profit/self.total_cost*100 if self.total_cost>0 else 0
    @property
    def silver_per_hour(self): return self.profit/self.duration_hours if self.duration_hours>0 else 0


class RefiningSession(Base):
    __tablename__ = "refining_sessions"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[str] = mapped_column(String, default="")
    material_cost: Mapped[float] = mapped_column(Float, default=0)
    usage_fee: Mapped[float] = mapped_column(Float, default=0)
    transport_cost: Mapped[float] = mapped_column(Float, default=0)
    sales: Mapped[float] = mapped_column(Float, default=0)
    focus_used: Mapped[float] = mapped_column(Float, default=0)
    return_rate: Mapped[float] = mapped_column(Float, default=0)
    notes: Mapped[str] = mapped_column(String, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    @property
    def total_cost(self): return self.material_cost+self.usage_fee+self.transport_cost
    @property
    def profit(self): return self.sales-self.total_cost
    @property
    def roi(self): return self.profit/self.total_cost*100 if self.total_cost>0 else 0
    @property
    def profit_per_10k_focus(self): return self.profit/self.focus_used*10000 if self.focus_used>0 else 0


class MarketTrade(Base):
    __tablename__ = "market_trades"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    date: Mapped[str] = mapped_column(String, default="")
    item_name: Mapped[str] = mapped_column(String, default="")
    city: Mapped[str] = mapped_column(String, default="")
    buy_price: Mapped[float] = mapped_column(Float, default=0)
    sell_price: Mapped[float] = mapped_column(Float, default=0)
    quantity: Mapped[int] = mapped_column(Integer, default=0)
    tax_percent: Mapped[float] = mapped_column(Float, default=0)
    notes: Mapped[str] = mapped_column(String, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    @property
    def total_cost(self): return self.buy_price*self.quantity
    @property
    def revenue(self): return self.sell_price*self.quantity
    @property
    def tax_cost(self): return self.revenue*(self.tax_percent/100)
    @property
    def profit(self): return self.revenue-self.tax_cost-self.total_cost
    @property
    def roi(self): return self.profit/self.total_cost*100 if self.total_cost>0 else 0


class AppSettings(Base):
    __tablename__ = "app_settings"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, default=1)
    starting_balance: Mapped[float] = mapped_column(Float, default=0)
    goal_silver: Mapped[float] = mapped_column(Float, default=1_000_000_000)
