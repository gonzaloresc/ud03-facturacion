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

pintarFicha("#ficha-principal", `Factura ${facturaReparacion.numero}`, {
  Fecha: facturaReparacion.fecha,
  Cliente: facturaReparacion.cliente.nombre,
  NIF: facturaReparacion.cliente.nif,
  Matricula: facturaReparacion.vehiculo.matricula,
  Concepto: facturaReparacion.concepto,
  Unidades: facturaReparacion.horas,
  "Precio por hora": facturaReparacion.precioHora +" "+ configuracion.moneda.codigo,
  Importe: importe +" "+ configuracion.moneda.codigo
});
