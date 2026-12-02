import {db,id,audit,now} from './store.js';

export function createPO(input,actor){
  if(!input.vendorId || !Array.isArray(input.items) || !input.items.length) throw Object.assign(new Error('Vendor and at least one line item are required.'),{status:400});
  const vendor=db.vendors.find(v=>v.id===input.vendorId);
  if(!vendor) throw Object.assign(new Error('Vendor not found.'),{status:404});
  const items=input.items.map(x=>{
    const p=db.products.find(p=>p.id===x.sku);
    if(!p || !Number.isInteger(x.qty) || x.qty<=0) throw Object.assign(new Error('Each line needs a valid SKU and positive whole-number quantity.'),{status:400});
    return {sku:p.id,qty:x.qty,price:Number(p.price)};
  });
  const po={id:id('PO'),vendorId:vendor.id,vendor:vendor.name,items,total:items.reduce((s,x)=>s+x.qty*x.price,0),status:'Pending approval',createdAt:now()};
  db.purchaseOrders.unshift(po); db.approvals.unshift({id:id('APR'),type:'Purchase order',reference:po.id,requestedBy:actor,status:'Pending'});
  audit('Created','Purchase order',po.id,actor); return po;
}
export function approvePO(poId,actor){
  const po=db.purchaseOrders.find(x=>x.id===poId);
  if(!po) throw Object.assign(new Error('Purchase order not found.'),{status:404});
  if(po.status!=='Pending approval') throw Object.assign(new Error('Only pending purchase orders can be approved.'),{status:409});
  po.status='Approved';
  const a=db.approvals.find(x=>x.reference===poId); if(a) a.status='Approved';
  audit('Approved','Purchase order',poId,actor); return po;
}
export function receivePO(poId,actor){
  const po=db.purchaseOrders.find(x=>x.id===poId);
  if(!po) throw Object.assign(new Error('Purchase order not found.'),{status:404});
  if(po.status!=='Approved') throw Object.assign(new Error('Only approved purchase orders can be received.'),{status:409});
  if(db.receipts.some(r=>r.poId===poId)) throw Object.assign(new Error('This purchase order has already been received.'),{status:409});
  const receipt={id:id('GRN'),poId,status:'Posted',date:now()};
  // In-memory demo atomic section: validate all lines before mutating any stock.
  const lines=po.items.map(line=>({product:db.products.find(p=>p.id===line.sku),line}));
  if(lines.some(x=>!x.product)) throw Object.assign(new Error('Receipt contains an unknown SKU.'),{status:400});
  for(const {product,line} of lines){ product.stock+=line.qty; db.stockLedger.unshift({id:id('MOV'),sku:line.sku,qty:line.qty,type:'Goods receipt',reference:receipt.id,date:now()}); }
  db.receipts.unshift(receipt); po.status='Received';
  db.invoices.unshift({id:id('BILL'),type:'Purchase',party:po.vendor,reference:po.id,amount:po.total,status:'Unpaid',date:now()});
  audit('Goods received','Purchase order',poId,actor); return receipt;
}
export function postInvoice(invoiceId,actor){
  const inv=db.invoices.find(x=>x.id===invoiceId);
  if(!inv) throw Object.assign(new Error('Invoice not found.'),{status:404});
  if(inv.status==='Posted' || inv.status==='Paid') throw Object.assign(new Error('Invoice has already been posted.'),{status:409});
  inv.status='Posted';
  db.journals.unshift({id:id('JRN'),reference:invoiceId,debit:inv.amount,credit:inv.amount,status:'Balanced',date:now()});
  audit('Posted','Invoice',invoiceId,actor); return inv;
}
export function recordPayment(invoiceId,amount,actor){
  const inv=db.invoices.find(x=>x.id===invoiceId);
  if(!inv) throw Object.assign(new Error('Invoice not found.'),{status:404});
  if(!Number.isFinite(amount)||amount<=0||amount>inv.amount) throw Object.assign(new Error('Payment must be positive and cannot exceed invoice amount.'),{status:400});
  const payment={id:id('PAY'),invoiceId,amount,date:now(),status:'Recorded'};
  db.payments.unshift(payment); inv.status=amount===inv.amount?'Paid':'Partially paid';
  audit('Payment recorded','Payment',payment.id,actor); return payment;
}
export function createSalesOrder(input,actor){
  if(!input.customer || !Array.isArray(input.items)||!input.items.length) throw Object.assign(new Error('Customer and line items are required.'),{status:400});
  const items=input.items.map(x=>{const p=db.products.find(p=>p.id===x.sku);if(!p||!Number.isInteger(x.qty)||x.qty<=0)throw Object.assign(new Error('Invalid sales order line.'),{status:400});return {sku:p.id,qty:x.qty,price:p.price};});
  const order={id:id('SO'),customer:String(input.customer).slice(0,100),items,total:items.reduce((s,x)=>s+x.qty*x.price,0),status:'Confirmed',createdAt:now()};
  db.salesOrders.unshift(order); audit('Created','Sales order',order.id,actor); return order;
}
export function fulfilSalesOrder(orderId,actor){
  const order=db.salesOrders.find(x=>x.id===orderId);
  if(!order) throw Object.assign(new Error('Sales order not found.'),{status:404});
  if(order.status!=='Confirmed') throw Object.assign(new Error('Order is not available for fulfilment.'),{status:409});
  const lines=order.items.map(l=>({p:db.products.find(p=>p.id===l.sku),l}));
  if(lines.some(x=>!x.p || x.p.stock<x.l.qty)) throw Object.assign(new Error('Insufficient stock for one or more lines.'),{status:409});
  for(const {p,l} of lines){p.stock-=l.qty;db.stockLedger.unshift({id:id('MOV'),sku:l.sku,qty:-l.qty,type:'Sales fulfilment',reference:orderId,date:now()});}
  order.status='Fulfilled'; const invoice={id:id('INV'),type:'Sales',party:order.customer,reference:order.id,amount:order.total,status:'Unpaid',date:now()};
  db.invoices.unshift(invoice); audit('Fulfilled','Sales order',orderId,actor); return {order,invoice};
}
