import { randomUUID } from 'node:crypto';

const now = () => new Date().toISOString();
export const db = {
  vendors: [
    {id:'V-1001',name:'Northstar Components',email:'accounts@northstar.example',status:'Active',terms:'Net 30'},
    {id:'V-1002',name:'Apex Office Supplies',email:'billing@apex.example',status:'Active',terms:'Net 15'},
    {id:'V-1003',name:'BluePeak Logistics',email:'ops@bluepeak.example',status:'Active',terms:'Net 30'}
  ],
  products: [
    {id:'SKU-100',name:'Industrial Sensor',category:'Electronics',price:125,stock:84,reorder:20},
    {id:'SKU-200',name:'Control Module',category:'Electronics',price:240,stock:36,reorder:12},
    {id:'SKU-300',name:'Packing Kit',category:'Operations',price:18,stock:210,reorder:50},
    {id:'SKU-400',name:'Safety Relay',category:'Electronics',price:89,stock:8,reorder:15}
  ],
  purchaseOrders: [
    {id:'PO-2401',vendorId:'V-1001',vendor:'Northstar Components',items:[{sku:'SKU-100',qty:20,price:125}],total:2500,status:'Approved',createdAt:now()},
    {id:'PO-2402',vendorId:'V-1002',vendor:'Apex Office Supplies',items:[{sku:'SKU-300',qty:50,price:18}],total:900,status:'Pending approval',createdAt:now()}
  ],
  receipts: [], stockLedger: [{id:'MOV-001',sku:'SKU-100',qty:84,type:'Opening balance',reference:'SEED',date:now()}],
  salesOrders: [{id:'SO-8101',customer:'Meridian Systems',items:[{sku:'SKU-200',qty:2,price:240}],total:480,status:'Confirmed',createdAt:now()}],
  invoices: [{id:'INV-5001',type:'Sales',party:'Meridian Systems',reference:'SO-8101',amount:480,status:'Unpaid',date:now()}],
  payments: [], approvals: [{id:'APR-001',type:'Purchase order',reference:'PO-2402',requestedBy:'Procurement',status:'Pending'}],
  journals: [], audit: [], accounts: [
    {code:'1000',name:'Cash',type:'Asset'},{code:'1200',name:'Inventory',type:'Asset'},
    {code:'2000',name:'Accounts Payable',type:'Liability'},{code:'4000',name:'Sales Revenue',type:'Revenue'},
    {code:'5000',name:'Cost of Goods Sold',type:'Expense'}
  ]
};
export function id(prefix){ return `${prefix}-${randomUUID().slice(0,8).toUpperCase()}`; }
export function audit(action, entity, reference, actor='Admin', detail='') {
  db.audit.unshift({id:id('AUD'),action,entity,reference,actor,detail,date:now()});
}
export { now };
