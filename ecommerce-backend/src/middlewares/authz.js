export const requireRoles = (...roles) => (req,res,next)=>{
  const role = req.user?.role;
  if(!role || !roles.includes(role)){
    return res.status(403).json({ status:'error', error:'Forbidden: rol insuficiente' });
  }
  next();
};

export const onlyUserAddsToOwnCart = (req,res,next)=>{
  if (req.user?.role !== 'user') {
    return res.status(403).json({ status:'error', error:'Solo usuarios pueden modificar su carrito' });
  }
  next();
};