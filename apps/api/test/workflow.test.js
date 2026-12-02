import test from 'node:test';
import assert from 'node:assert/strict';
import {createPO,approvePO,receivePO,postInvoice} from '../src/services.js';
import {db} from '../src/store.js';

test('purchase-to-pay workflow receives goods and creates supplier invoice',()=>{
  const po=createPO({vendorId:'V-1001',items:[{sku:'SKU-300',qty:3}]},'Procurement');
  approvePO(po.id,'Manager'); const before=db.products.find(p=>p.id==='SKU-300').stock;
  receivePO(po.id,'Warehouse');
  assert.equal(db.products.find(p=>p.id==='SKU-300').stock,before+3);
  assert.ok(db.invoices.some(i=>i.reference===po.id&&i.type==='Purchase'));
});
test('rejects invalid purchase order line',()=>{
  assert.throws(()=>createPO({vendorId:'V-1001',items:[{sku:'BAD',qty:-1}]},'Procurement'),/valid SKU/);
});
test('rejects receiving a purchase order before approval',()=>{
  const po=createPO({vendorId:'V-1002',items:[{sku:'SKU-300',qty:1}]},'Procurement');
  assert.throws(()=>receivePO(po.id,'Warehouse'),/Only approved/);
});
test('duplicate invoice posting is rejected',()=>{
  const inv=db.invoices[0]; inv.status='Unpaid'; postInvoice(inv.id,'Finance');
  assert.throws(()=>postInvoice(inv.id,'Finance'),/already been posted/);
});
