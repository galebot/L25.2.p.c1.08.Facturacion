import Cl_producto from "./Cl_producto";

export default class Cl_factura {
   private acSubTotal: number = 0;
constructor(){}
  
procesarProducto (p: Cl_producto) {this.acSubTotal += p.subTotalProducto();
     }
  
subTotalF(): number {
  return this.acSubTotal;
} 

iva(): number{
return this.acSubTotal * 0.16;}

totalFactura(): number{
  return this.iva() + this.acSubTotal;
}
}