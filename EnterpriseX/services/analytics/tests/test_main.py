from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health():assert client.get('/health').json()['status']=='ok'
def test_balanced_journal():
 r=client.post('/finance/validate-journal',json={'reference':'JE-TEST','lines':[{'account_code':'1000','debit':'100','credit':'0'},{'account_code':'4000','debit':'0','credit':'100'}]});assert r.status_code==200 and r.json()['balanced'] is True
def test_unbalanced_journal():
 r=client.post('/finance/validate-journal',json={'reference':'JE-TEST','lines':[{'account_code':'1000','debit':'100','credit':'0'},{'account_code':'4000','debit':'0','credit':'90'}]});assert r.json()['balanced'] is False
def test_tax():
 r=client.post('/finance/calculate-tax',json={'taxable_amount':'1000','rate_percent':'18'});assert r.json()['tax_amount']=='180.00'
def test_invalid_tax():assert client.post('/finance/calculate-tax',json={'taxable_amount':'-1','rate_percent':'18'}).status_code==422
