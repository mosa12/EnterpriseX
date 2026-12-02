from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
from decimal import Decimal, ROUND_HALF_UP
from typing import List
app=FastAPI(title='EnterpriseX Analytics Service',version='1.0.0',description='Finance processing and deterministic demo analytics')
class Line(BaseModel):
 account_code:str=Field(min_length=4,max_length=12)
 debit:Decimal=Field(default=Decimal('0'),ge=0)
 credit:Decimal=Field(default=Decimal('0'),ge=0)
class Journal(BaseModel):
 reference:str=Field(min_length=3,max_length=40)
 lines:List[Line]=Field(min_length=2)
class Tax(BaseModel):
 taxable_amount:Decimal=Field(gt=0)
 rate_percent:Decimal=Field(ge=0,le=100)
 inclusive:bool=False
@app.get('/health')
def health():return {'status':'ok','service':'enterprisex-analytics','mode':'demo'}
@app.post('/finance/validate-journal')
def validate_journal(p:Journal):
 if any(x.debit>0 and x.credit>0 for x in p.lines):raise HTTPException(422,'A journal line cannot contain both debit and credit')
 d=sum((x.debit for x in p.lines),Decimal('0'));c=sum((x.credit for x in p.lines),Decimal('0'))
 return {'reference':p.reference,'balanced':d==c and d>0,'total_debit':str(d),'total_credit':str(c),'difference':str(abs(d-c))}
@app.post('/finance/calculate-tax')
def calculate_tax(p:Tax):
 rate=p.rate_percent/Decimal(100)
 if p.inclusive:base=p.taxable_amount/(1+rate);tax=p.taxable_amount-base;total=p.taxable_amount
 else:base=p.taxable_amount;tax=base*rate;total=base+tax
 q=lambda x:str(x.quantize(Decimal('0.01'),rounding=ROUND_HALF_UP))
 return {'base_amount':q(base),'tax_amount':q(tax),'total_amount':q(total),'rate_percent':str(p.rate_percent),'inclusive':p.inclusive}
@app.get('/reports/summary')
def summary():return {'period':'FY2026 demo','revenue':4280000,'purchase_spend':511000,'inventory_value':1145000,'receivables':282500,'gross_margin_percent':48.9}
