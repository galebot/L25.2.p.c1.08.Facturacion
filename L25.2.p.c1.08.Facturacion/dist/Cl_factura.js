export default class Cl_factura {
constructor(){
  this.acSubTotal = 0;
  }
  procesarProducto(p) {this.acSubTotal += p.subTotalProducto();
     }
  
subTotalF(){
  return this.acSubTotal;
}
iva(){
return this.subTotalF() * 0.16;}

totalFactura(){
  return this.iva() + this.subTotalF();
}
}