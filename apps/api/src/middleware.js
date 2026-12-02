export function requestContext(req,res,next){
  req.requestId = req.headers['x-request-id'] || crypto.randomUUID();
  res.setHeader('x-request-id',req.requestId); next();
}
export function requireRole(...roles){
  return (req,res,next)=>{
    const role=req.headers['x-demo-role'] || 'Admin';
    if(!roles.includes(role) && role!=='Admin') return res.status(403).json({error:{code:'FORBIDDEN',message:'Your demo role cannot perform this action.'},requestId:req.requestId});
    req.actor=role; next();
  };
}
export function errorHandler(err,req,res,next){
  console.error(JSON.stringify({level:'error',requestId:req.requestId,message:err.message}));
  res.status(err.status || 500).json({error:{code:err.code || 'INTERNAL_ERROR',message:err.status ? err.message : 'Unexpected server error'},requestId:req.requestId});
}
