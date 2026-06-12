/* ==========================================================================
   1. BASE DE DATOS DEL INVENTARIO (20 PERFUMES)
   ========================================================================== */
const perfumes = [
    // 🧔 FRAGANCIAS MASCULINAS
    { id: "H-01", genero: "hombre", marca: "Chanel", nombre: "Bleu de Chanel", modelo: "Eau de Parfum", precio: "$145.00", calidad: "Premium", duracion: "8-10h" },
    { id: "H-02", genero: "hombre", marca: "Dior", nombre: "Sauvage", modelo: "Eau de Parfum", precio: "$140.00", calidad: "Premium", duracion: "8-10h" },
    { id: "H-03", genero: "hombre", marca: "Giorgio Armani", nombre: "Acqua Di Giò", modelo: "Eau de Toilette", precio: "$110.00", calidad: "Diseñador", duracion: "5-7h" },
    { id: "H-04", genero: "hombre", marca: "Paco Rabanne", nombre: "1 Million", modelo: "Parfum", precio: "$125.00", calidad: "Diseñador", duracion: "10h+" },
    { id: "H-05", genero: "hombre", marca: "Jean Paul Gaultier", nombre: "Le Male Elixir", modelo: "Parfum", precio: "$135.00", calidad: "Diseñador", duracion: "10h+" },
    { id: "H-06", genero: "hombre", marca: "Creed", nombre: "Aventus", modelo: "Eau de Parfum", precio: "$365.00", calidad: "Nicho", duracion: "8-10h" },
    { id: "H-07", genero: "hombre", marca: "Tom Ford", nombre: "Oud Wood", modelo: "Eau de Parfum", precio: "$195.00", calidad: "Nicho", duracion: "6-8h" },
    { id: "H-08", genero: "hombre", marca: "Yves Saint Laurent", nombre: "Y", modelo: "Eau de Parfum", precio: "$130.00", calidad: "Premium", duracion: "9-11h" },
    { id: "H-09", genero: "hombre", marca: "Versace", nombre: "Eros", modelo: "Eau de Parfum", precio: "$115.00", calidad: "Diseñador", duracion: "8-10h" },
    { id: "H-10", genero: "hombre", marca: "Montblanc", nombre: "Explorer", modelo: "Eau de Parfum", precio: "$85.00", calidad: "Diseñador", duracion: "6-7h" },

    // 👩 FRAGANCIAS FEMENINAS
    { id: "M-01", genero: "mujer", marca: "Lancôme", nombre: "La Vie Est Belle", modelo: "Eau de Parfum", precio: "$120.00", calidad: "Premium", duracion: "8-10h" },
    { id: "M-02", genero: "mujer", marca: "Chanel", nombre: "Coco Mademoiselle", modelo: "Eau de Parfum", precio: "$150.00", calidad: "Premium", duracion: "8-10h" },
    { id: "M-03", genero: "mujer", marca: "Dior", nombre: "J'adore", modelo: "Eau de Parfum", precio: "$145.00", calidad: "Premium", duracion: "6-8h" },
    { id: "M-04", genero: "mujer", marca: "Carolina Herrera", nombre: "Good Girl", modelo: "Eau de Parfum", precio: "$130.00", calidad: "Diseñador", duracion: "7-9h" },
    { id: "M-05", genero: "mujer", marca: "Yves Saint Laurent", nombre: "