from fastapi.testclient import TestClient
from app.main import app
client = TestClient(app)

def test_health():
    assert client.get("/health").json()["status"] == "ok"

def test_balanced_journal():
    r = client.post("/finance/validate-journal", json={"reference":"J-1","lines":[{"account":"1000","debit":"100","credit":"0"},{"account":"4000","debit":"0","credit":"100"}]})
    assert r.status_code == 200 and r.json()["balanced"]

def test_unbalanced_journal_rejected():
    r = client.post("/finance/validate-journal", json={"reference":"J-2","lines":[{"account":"1000","debit":"100","credit":"0"},{"account":"4000","debit":"0","credit":"90"}]})
    assert r.status_code == 422

def test_tax():
    r = client.post("/finance/tax", json={"taxable_amount":"1000","rate_percent":"18"})
    assert r.json()["tax"] == "180.00"
