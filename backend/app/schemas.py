from datetime import datetime
from pydantic import BaseModel, ConfigDict

class CourierCreate(BaseModel):
    date:str; duration_hours:float=0; trips:int=0; order_cost:float=0; pie_cost:float=0
    journal_cost:float=0; repair_cost:float=0; sales:float=0; pk_loss:float=0; notes:str=""
class CourierUpdate(CourierCreate): pass
class CourierRead(CourierCreate):
    id:int; created_at:datetime; total_cost:float; profit:float; roi:float; silver_per_hour:float
    model_config=ConfigDict(from_attributes=True)

class FishingCreate(BaseModel):
    date:str; duration_hours:float=0; bait_cost:float=0; pie_cost:float=0
    journal_cost:float=0; repair_cost:float=0; sales:float=0; pk_loss:float=0; notes:str=""
class FishingUpdate(FishingCreate): pass
class FishingRead(FishingCreate):
    id:int; created_at:datetime; total_cost:float; profit:float; roi:float; silver_per_hour:float
    model_config=ConfigDict(from_attributes=True)

class RefiningCreate(BaseModel):
    date:str; material_cost:float=0; usage_fee:float=0; transport_cost:float=0; sales:float=0
    focus_used:float=0; return_rate:float=0; notes:str=""
class RefiningUpdate(RefiningCreate): pass
class RefiningRead(RefiningCreate):
    id:int; created_at:datetime; total_cost:float; profit:float; roi:float; profit_per_10k_focus:float
    model_config=ConfigDict(from_attributes=True)

class MarketCreate(BaseModel):
    date:str; item_name:str=""; city:str=""; buy_price:float=0; sell_price:float=0
    quantity:int=0; tax_percent:float=0; notes:str=""
class MarketUpdate(MarketCreate): pass
class MarketRead(MarketCreate):
    id:int; created_at:datetime; total_cost:float; revenue:float; tax_cost:float; profit:float; roi:float
    model_config=ConfigDict(from_attributes=True)

class SettingsRead(BaseModel):
    starting_balance:float
    goal_silver:float

class SettingsUpdate(SettingsRead): pass

class DashboardSummary(BaseModel):
    total_profit:float
    total_modal:float
    total_sessions:int
    total_hours:float
    silver_per_hour:float
    goal:float
    starting_balance:float
    current_silver:float
    goal_progress_percent:float
