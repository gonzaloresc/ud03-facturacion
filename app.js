"use strict";
// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: Taller
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

const configuracion = Object.freeze({
    iva: 0.21,
    moneda: { codigo: "EUR" }
})

const matricula = "5678 MJK";
const modelo = "Seat Ibiza";

const vehiculo = { matricula, modelo};


const facturaReparacion = {
  numero: "F-2026-0001",
  fecha: "2026-12-02",
  cliente: {
    nombre: "Gonzalo Rescalvo",
    nif: "12345678Z",
    email: "gonzalo@example.com"
  },
  vehiculo,
  concepto: "Mano de obra",
  horas: 2,
  precioHora: 45.99,
  pagada: false
};

// Campo
const campo = "horas";
console.log(facturaReparacion[campo]); // 2
console.log(facturaReparacion.campo);  // undefined

// Consultar, con punto, corchete o anidado
console.log(facturaReparacion.numero);
console.log(facturaReparacion["precioHora"]);
console.log(facturaReparacion.cliente.email);


facturaReparacion.horas = 3;            // Modificar
facturaReparacion.kilometros = 130;     // Crear
facturaReparacion.tieneAntenaRadio = true;     // Creo uno para borralo ahora
delete facturaReparacion.tieneAntenaRadio;     // Borrar

const importe = facturaReparacion.horas * facturaReparacion.precioHora;


// 1.2

// asignar a otra variable (es el mismo objeto)
const alias = facturaReparacion;
console.log(alias===facturaReparacion); // true

// copia superficial
const copiaSuperficial = {...facturaReparacion, numero: "F-2026-0001" };
console.log(copiaSuperficial===facturaReparacion); // false, son objetos distintos
console.log(copiaSuperficial.cliente===facturaReparacion.cliente); // true, los objetos de dentro son los mismos

// Crear duplicado
const duplicado = structuredClone(facturaReparacion);

duplicado.numero = "F-2026-0002";
duplicado.horas = 1;
duplicado.cliente.email = "lucia.martin@example.com";

console.log(duplicado.cliente.email); // lucia.martin@example.com
console.log(duplicado.cliente === facturaReparacion.cliente); // false

// Datos que quiero cambiar
duplicado.kilometros = 240;
const importeDuplicado = duplicado.horas * duplicado.precioHora;
duplicado.fecha = "2026-12-07";


// La copia con ... solo crea un objeto nuevo pero los objetos que tiene dentro siguen siendo los anteriores
// Lo que necesitamos es que cada objeto que tiene dentro sea un objeto independiente


// -------------------------------
// --           Ej 3            --
// -------------------------------

const importePiezas = 0;

const operaciones = {

  calcularBase() {
    return this.horas * this.precioHora + importePiezas;
  },
  calcularIva() {
    return this.calcularBase() * configuracion.iva;
  },
  calcularTotal() {
    return this.calcularBase() + this.calcularIva();
  }

}

// Añadir las operaciones a las facturas

facturaReparacion.calcularBase = operaciones.calcularBase;
facturaReparacion.calcularIva = operaciones.calcularIva;
facturaReparacion.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTotal = operaciones.calcularTotal;

// Método para pintar fichas
function pintarFichas(){
  pintarFicha("#ficha-principal", `Factura ${facturaReparacion.numero}`, {
    Fecha: facturaReparacion.fecha,
    Cliente: facturaReparacion.cliente.nombre,
    NIF: facturaReparacion.cliente.nif,
    Matricula: facturaReparacion.vehiculo.matricula,
    Concepto: facturaReparacion.concepto,
    Unidades: facturaReparacion.horas,
    "Precio por hora": facturaReparacion.precioHora +" "+ configuracion.moneda.codigo,
    Importe: importe +" "+ configuracion.moneda.codigo,
    Kilometros: facturaReparacion.kilometros + "km",
    Base: facturaReparacion.calcularBase(),
    IVA: facturaReparacion.calcularIva(),
    Total: facturaReparacion.calcularTotal()
  });

  pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    NIF: duplicado.cliente.nif,
    Matricula: duplicado.vehiculo.matricula,
    Concepto: duplicado.concepto,
    Unidades: duplicado.horas,
    "Precio por hora": duplicado.precioHora +" "+ configuracion.moneda.codigo,
    Importe: importeDuplicado +" "+ configuracion.moneda.codigo,
    Kilometros: duplicado.kilometros + "km",
    Base: duplicado.calcularBase(),
    IVA: duplicado.calcularIva(),
    Total: duplicado.calcularTotal()
  });
}

pintarFichas();

// Boton:

const botonRecalcular = document.querySelector("#recalcular");

// botonRecalcular.addEventListener("click", facturaReparacion.calcularTotal);
// El boton no tiene la funcion calcularBase()

botonRecalcular.addEventListener("click", () => {
  facturaReparacion.horas += 1;
  pintarFichas();
  mostrarEstado("Total recalculado:"+ facturaReparacion.calcularTotal() +" "+ configuracion.moneda.codigo);
});
