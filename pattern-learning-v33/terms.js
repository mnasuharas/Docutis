"use strict";
// Keys mirror the evidence index. Keep stable English identifiers in draft exchanges.
const termLabels={
  "typical-network":"Typical pigment network|Tipik pigment ağı|Typisches Pigmentnetz",
  "atypical-pigment-network":"Atypical pigment network|Atipik pigment ağı|Atypisches Pigmentnetz",
  "abrupt-cutoff":"Abrupt network cutoff|Ağın aniden sonlanması|Abrupter Netzabbruch",
  "negative-network":"Negative network|Negatif ağ|Negatives Netzwerk",
  "dots-globules":"Dots and globules|Noktalar ve globüller|Punkte und Globuli",
  "peripheral-streaks":"Peripheral streaks and pseudopods|Periferik uzantılar ve psödopodlar|Periphere Streifen und Pseudopodien",
  "blue-white-veil":"Blue-white veil|Mavi-beyaz tül|Blauweißer Schleier",
  regression:"Regression structures|Regresyon yapıları|Regressionsstrukturen",
  peppering:"Peppering|Biberlenme|Graue Granularität",
  "shiny-white":"Shiny white structures|Parlak beyaz yapılar|Glänzend weiße Strukturen",
  structureless:"Structureless area|Yapısız alan|Strukturloses Areal",
  "angulated-lines":"Angulated lines|Açılı çizgiler|Abgewinkelte Linien",
  "parallel-ridge-pattern":"Parallel ridge pattern|Paralel sırt paterni|Paralleles Leistenmuster",
  "parallel-furrow-pattern":"Parallel furrow pattern|Paralel oluk paterni|Paralleles Furchenmuster",
  "arborizing-vessels":"Arborising vessels|Ağaçsı dallanan damarlar|Arborisierende Gefäße",
  "dotted-vessels":"Dotted vessels|Noktasal damarlar|Punktgefäße",
  "glomerular-vessels":"Glomerular vessels|Glomerüler damarlar|Glomeruläre Gefäße",
  "polymorphous-vessels":"Polymorphous vessels|Polimorf damarlar|Polymorphe Gefäße",
  "hairpin-vessels":"Hairpin vessels|Firkete damarlar|Haarnadelgefäße",
  "comma-vessels":"Comma vessels|Virgül damarlar|Kommagefäße",
  lacunae:"Lacunae|Lakünler|Lakunen",
  "milia-like-cysts":"Milia-like cysts|Milia benzeri kistler|Milienartige Zysten",
  "comedo-like-openings":"Comedo-like openings|Komedon benzeri açıklıklar|Komedoartige Öffnungen",
  "fissures-ridges":"Fissures and ridges|Fissürler ve sırtlar|Furchen und Leisten",
  "maple-leaf-like-areas":"Leaf-like areas|Yaprak benzeri alanlar|Blattartige Areale",
  "spoke-wheel":"Spoke-wheel structures|Tekerlek parmağı yapıları|Radspeichenstrukturen",
  "blue-gray-ovoid-nests":"Blue-grey ovoid nests|Mavi-gri ovoid yuvalar|Blaugraue ovoide Nester"
};
if (typeof module!=="undefined") module.exports=termLabels;
