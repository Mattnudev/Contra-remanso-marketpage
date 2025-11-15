/* === 1. IMPORTA TUS FOTOS DE ARTESANÍA === */
// (¡Asegúrate de que las extensiones .jpg, .webp, .png sean correctas!)

//importados de artesania

import imgArtesania1 from './artesania_de_cobre.jpg';
import imgArtesania2 from './ceramica_de_quinchamali.jpg';
import imgArtesania3 from './chanchito_de_greda.jpg'; // Asumo que es .jpg, si no, cámbialo
import imgArtesania4 from './indio_picaro.webp';
import imgArtesania5 from './mascara_mapuche.jpg';
import imgArtesania6 from './vasija_de_greda.jpg';

//importados de ponchos

import imgPoncho1 from './chamanto_de_doñihue.jpg';
import imgPoncho2 from './manta_corralera.webp';
import imgPoncho3 from './poncho_alpaca.webp';
import imgPoncho4 from './poncho_de_lana_chilota.jpg';
import imgPoncho5 from './poncho_mapuche.webp';
import imgPoncho6 from './poncho_normal.webp';

//importados de sombreros

import imgSombrero1 from './bonete_huaicano.jpg';
import imgSombrero2 from './bonete_maulino.jpg'; 
import imgSombrero3 from './chupalla_paja.jpg';
import imgSombrero4 from './gorro_chilote.webp';
import imgSombrero5 from './sombrero_huaso.webp';
import imgSombrero6 from './sombrero_trenza_ancha.jpg';



/* === TU CATÁLOGO DE PRODUCTOS DE PRUEBA (CON URLs CORREGIDAS) === */

let all_product = [
  // --- ARTESANÍAS ---
  {
    id: 1,
    name: "Chanchito de greda",
    category: "artesanias",
    image: imgArtesania3, 
    new_price: 6000,
    old_price: 10000,
  },

  {
    id: 8,
    name: "Poncho de lana chilote",
    category: "ponchos",
    image: imgPoncho4, 
    new_price: 13000,
    old_price: 17000,
  },
 {
    id: 14,
    name: "Sombrero de huaso",
    category: "sombreros",
    image: imgSombrero5, 
    new_price: 18000,
    old_price: 20000,
  },

 {
    id: 5,
    name: "indio pícaro",
    category: "artesanias",
    image: imgArtesania4, 
    new_price: 5000,
    old_price: null
  },

   {
    id: 2,
    name: "Vasija de greda",
    category: "artesanias",
    image: imgArtesania6, 
    new_price: 5000,
    old_price: 8000,
  },


  {
    id: 3,
    name: "Artesanía en cobre",
    category: "artesanias",
    image: imgArtesania1, 
    new_price: 3000,
    old_price: 5000,
  },

  
  {
    id: 4,
    name: "Mascara mapuche",
    category: "artesanias",
    image: imgArtesania5, 
    new_price: 10000,
    old_price: null
  },


   {
    id: 6,
    name: "Ceramica de Quinchamalí",
    category: "artesanias",
    image: imgArtesania2, 
    new_price: 7000,
    old_price: null
  },


  // --- PONCHOS ---
  {
    id: 7,
    name: "Poncho",
    category: "ponchos",
    image: imgPoncho6, 
    new_price: 12000,
    old_price: 15000,
  },
  
  {
    id: 9,
    name: "Manta corralera",
    category: "ponchos",
    image: imgPoncho2, 
    new_price: 10000,
    old_price: 12000,
  },

  {
    id: 10,
    name: "Chamanto de Doñihue",
    category: "ponchos",
    image: imgPoncho1,
    new_price: 15000,
    old_price: null,
  },
  
  {
    id: 11,
    name: "Poncho mapuche",
    category: "ponchos",
    image: imgPoncho5, 
    new_price: 13000,
    old_price: null,
  },

  {
    id: 12,
    name: "Poncho de alpaca",
    category: "ponchos",
    image: imgPoncho3, 
    new_price: 18000,
    old_price: null,
  },



  // --- SOMBREROS ---
  {
    id: 13,
    name: "Chupalla de paja",
    category: "sombreros",
    image: imgSombrero3, 
    new_price: 12000,
    old_price: 15000,
  },
  
  {
    id: 15,
    name: "Gorro chilote",
    category: "sombreros",
    image: imgSombrero4, 
    new_price: 4000,
    old_price: 6000,
  },

  {
    id: 16,
    name: "Sombrero de trenza ancha",
    category: "sombreros",
    image: imgSombrero6, 
    new_price: 20000,
    old_price: null,
  },

  {
    id: 17,
    name: "Bonete maulino",
    category: "sombreros",
    image: imgSombrero2, 
    new_price: 22000,
    old_price: null,
  },

  {
    id: 18,
    name: "Bonete huicano",
    category: "sombreros",
    image: imgSombrero1, 
    new_price: 25000,
    old_price: null,
  },

];

export default all_product;   //otros archivos tienen acceso a estos productos