// Encaje de habitaciones y usos sobre los planos aportados. Metros; x desde la medianera izquierda (vista desde C/ Trinidad Grund), y desde C/ Vendeja.
// t: tipo (hab, suite, junior, comun, serv, circ, vacio) · luz: calle / interior
const ANCHO=20.85,FONDO=33.56;
const PLANTAS=[
{id:'pb',n:'Planta baja',h:3.5,z:0,e:[
 {n:"EAT'N · El Obrador",t:'comun',r:[[15.2,17.2,20.1,32.8]],d:'Restaurante y panadería abiertos a la calle Trinidad Grund, con el horno a la vista.'},
 {n:'Cocina',t:'serv',r:[[15.2,.7,20.1,17.2]],d:'Cocina, cámaras y entrada de mercancía por la calle Vendeja.'},
 {n:'Los Baños de Carratraca',t:'comun',r:[[.7,.7,5.7,20.6]],d:'Spa con vaso termal, sauna y dos cabinas. Recuerda los baños donde Trinidad recibía a sus viajeros.'},
 {n:"SHOPP'N y bar La Cueva",t:'comun',r:[[.7,20.6,5.7,32.8]],d:'La tienda del hotel y un bar de luz baja inspirado en la Cueva de Ardales.'},
 {n:'Patio de Trinidad',t:'patio',r:[[6.4,15.95,14.5,26.9]],d:'El patio principal, salón del hotel y sitio propuesto para la estatua.'},
 {n:'Zaguán y recepción',t:'comun',r:[[6.4,27.6,14.5,32.8]],d:'Entrada por la portada de mármol.'},
 {n:'Escalera imperial',t:'esc',r:[[6.4,11.1,14.5,15.95]],d:'Se restaura y sigue siendo el camino principal.'},
 {n:'Patio de Vendeja',t:'patio',r:[[6.4,4.6,14.5,8.8]],d:'Segundo patio, de luz y servicio.'},
 {n:'Entrada C/ Vendeja',t:'serv',r:[[6.4,.7,14.5,4]],d:'Acceso de personal, equipajes y evacuación.'},
 {n:'Paso',t:'circ',r:[[6.4,8.8,14.5,11.1]],d:'Paso entre patios y ascensores.'}]},
{id:'en',n:'Entreplanta',h:3.3,z:3.5,e:[
 {n:'001',t:'junior',luz:'calle',r:[[.6,27.75,8.7,32.8]]},{n:'002',t:'hab',luz:'calle',r:[[11.85,27.75,15.85,32.8]]},{n:'003',t:'hab',luz:'calle',r:[[15.85,27.75,20,32.8]]},
 {n:'004',t:'hab',luz:'interior',r:[[.6,21.95,4.3,27.5]]},{n:'005',t:'hab',luz:'interior',r:[[.6,16.4,4.3,21.95]]},{n:'006',t:'hab',luz:'interior',r:[[.6,10.85,4.3,16.4]]},
 {n:'007',t:'hab',luz:'interior',r:[[16.25,21.95,20,27.5]]},{n:'008',t:'hab',luz:'interior',r:[[16.25,16.4,20,21.95]]},
 {n:'009',t:'hab',luz:'calle',r:[[.6,.7,5.6,5.2]]},{n:'010',t:'hab',luz:'calle',r:[[5.6,.7,14.3,3.83]]},{n:'011',t:'hab',luz:'calle',r:[[15,.7,20,5.2]]},
 {n:'Oficinas y personal',t:'serv',r:[[15,5.2,20,11.4]],d:'Oficinas, vestuarios y comedor de personal.'},{n:'Lencería',t:'serv',r:[[.6,5.2,5.6,10.85]],d:'Lencería y oficio de planta.'},{n:'Almacén',t:'serv',r:[[16.25,11.4,20,16.4]],d:'Almacén y cuadros técnicos.'},
 {n:'Pasillo',t:'circ',r:[[4.3,10.85,5.6,27.5]]},{n:'Pasillo',t:'circ',r:[[15,11.4,16.25,27.5]]},{n:'Vacío del patio',t:'vacio',r:[[6.3,16.2,14.3,27]]},{n:'Vacío del portal',t:'vacio',r:[[8.85,27.75,11.7,32.8]]},
 {n:'Escalera imperial',t:'esc',r:[[6.3,9.45,14.3,16.2]]},{n:'Patinillo',t:'vacio',r:[[8.45,5.67,12.3,8.75]]},{n:'Paso',t:'circ',r:[[5.6,3.9,8.4,8.8],[12.4,3.9,15,8.8]]}]},
{id:'p1',n:'Planta primera',h:4.7,z:6.8,e:[
 {n:'Suite Trinidad',t:'suite',luz:'calle',r:[[4.75,27.7,12.1,32.85]],d:'El salón noble de los techos pintados, con el mirador a la calle. No se divide.'},
 {n:'101',t:'hab',luz:'calle',r:[[.31,27.7,4.75,32.85]]},{n:'102',t:'hab',luz:'calle',r:[[12.1,27.7,16.05,32.85]]},{n:'103',t:'hab',luz:'calle',r:[[16.05,27.7,20.1,32.85]]},
 {n:'104',t:'hab',luz:'interior',r:[[.31,21.9,5.43,26.4]]},{n:'105',t:'hab',luz:'interior',r:[[.31,17.4,5.43,21.9]]},{n:'106',t:'junior',luz:'interior',r:[[.31,9.4,4.2,17.4]]},{n:'107',t:'hab',luz:'interior',r:[[.31,5.1,5,9.4]]},
 {n:'108',t:'hab',luz:'calle',r:[[.31,.63,5,5.1]]},{n:'109',t:'junior',luz:'calle',r:[[5,.63,11.95,4.4]]},{n:'110',t:'junior',luz:'calle',r:[[11.95,.63,20.1,4.4]]},
 {n:'111',t:'hab',luz:'interior',r:[[14.95,4.5,20.1,8.9]]},{n:'112',t:'hab',luz:'interior',r:[[16.1,8.9,20.1,14]]},
 {n:'113',t:'hab',luz:'interior',r:[[14.95,17.95,20.1,22.1]]},{n:'114',t:'hab',luz:'interior',r:[[14.95,22.1,20.1,26.3]]},
 {n:'Oficio',t:'serv',r:[[16.4,15.2,20.1,17.95]],d:'Oficio de planta.'},{n:'Escalera de servicio',t:'esc',r:[[16.4,14,20.1,15.2]]},{n:'Paso',t:'circ',r:[[14.95,8.9,16.1,14],[14.95,14,16.4,17.95],[5,8.84,5.43,9.4],[4.2,9.4,5.43,17.4],[.31,26.4,5.43,27.7],[14.95,26.3,20.1,27.7]]},
 {n:'Patio',t:'vacio',r:[[7.68,18.4,12.6,24.1]]},{n:'Galería del patio',t:'circ',r:[[6.1,16.1,14.2,18.4],[6.1,24.1,14.2,27.1],[6.1,18.4,7.68,24.1],[12.6,18.4,14.2,24.1]]},{n:'Escalera imperial',t:'esc',r:[[6.1,9.45,14.2,15.5]]},{n:'Patinillo',t:'vacio',r:[[7.94,5.83,12.2,7.99]]},{n:'Paso',t:'circ',r:[[5,4.9,7.94,8.84],[12.2,4.9,14.95,8.84]]}]},
{id:'p2',n:'Planta segunda',h:4,z:11.5,e:[
 {n:'201',t:'hab',luz:'calle',r:[[.5,27.6,4.9,33]]},{n:'202',t:'hab',luz:'calle',r:[[4.9,27.95,8.6,33]]},{n:'203',t:'hab',luz:'calle',r:[[8.6,27.95,12.3,33]]},{n:'204',t:'hab',luz:'calle',r:[[12.3,27.95,16,33]]},{n:'205',t:'hab',luz:'calle',r:[[16,27.6,20.2,33]]},
 {n:'206',t:'hab',luz:'interior',r:[[.5,21.9,5.6,26.3]]},{n:'207',t:'hab',luz:'interior',r:[[.5,17.5,5.6,21.9]]},{n:'208',t:'junior',luz:'interior',r:[[.5,9.4,4.4,17.5]]},{n:'209',t:'hab',luz:'interior',r:[[.5,5,5.2,9.4]]},
 {n:'210',t:'hab',luz:'calle',r:[[.5,.5,5.2,5]]},{n:'211',t:'junior',luz:'calle',r:[[5.2,.5,12.2,4.3]]},{n:'212',t:'junior',luz:'calle',r:[[12.2,.5,20.2,4.3]]},
 {n:'213',t:'hab',luz:'interior',r:[[15,4.4,20.2,8.8]]},{n:'214',t:'hab',luz:'interior',r:[[16.2,8.8,20.2,14.1]]},{n:'215',t:'hab',luz:'interior',r:[[15,18.1,20.2,22.2]]},{n:'216',t:'hab',luz:'interior',r:[[15,22.2,20.2,26.3]]},
 {n:'Instalaciones',t:'serv',r:[[6.4,9.5,14.8,15.4]],d:'Antiguo archivo, sobre la cúpula: sala técnica.'},{n:'Escalera de servicio',t:'esc',r:[[16.8,14.9,20.2,18]]},{n:'Paso',t:'circ',r:[[15,8.8,16.2,14.9],[15,14.9,16.8,18.1],[5.2,9.3,5.6,9.4],[4.4,9.4,5.6,17.5],[.5,26.3,5.6,27.6],[15,26.3,20.2,27.6],[5.2,4.5,8.5,9.3],[12.8,4.5,15,9.3]]},
 {n:'Patio',t:'vacio',r:[[7.8,18.4,12.8,24.1]]},{n:'Galería del patio',t:'circ',r:[[6.1,16.1,14.5,18.4],[6.1,24.1,14.5,27.9],[6.1,18.4,7.8,24.1],[12.8,18.4,14.5,24.1]]},{n:'Patinillo',t:'vacio',r:[[8.5,5.85,12.75,8]]}]}];
// Huecos laterales dibujados en los planos (metros desde C/ Vendeja), por planta: izquierda y derecha
const LATERAL={en:[[[6.9,7.8],[8.8,9.8],[11,11.7],[12.5,13.6],[14.7,15.4],[16.2,17.2],[19,20.2]],[[5.9,6.8],[7.5,8.4],[9.9,10.9],[14.4,15.4]]],p1:[[[7.1,8.1],[9.9,11.2],[16.5,17.6],[19.6,20.9]],[[5.8,6.6],[7.3,8.5],[10.6,11.9],[16,17.7],[20.4,21.6],[22.9,23.9]]],p2:[[[5.8,6.8],[10.95,12.05],[12.6,13.9],[16.1,17.2],[19.1,20],[21,22.1]],[[5.1,6.6],[7.8,9.3],[10.8,12.3],[18.5,19.4],[21.1,22.1]]]};
for(const p of PLANTAS)for(const e of p.e)if(e.luz==='interior'){const[a,b,,d]=e.r[0];e.hueco=LATERAL[p.id][a<ANCHO/2?0:1].some(([u,v])=>Math.min(v,d)-Math.max(u,b)>.6)}
for(const p of PLANTAS)for(const e of p.e)e.m=e.r.reduce((s,[a,b,c,d])=>s+(c-a)*(d-b),0);
const HABS=PLANTAS.flatMap(p=>p.e.filter(e=>e.luz).map(e=>({...e,p:p.n})));
if(typeof module!=='undefined')module.exports={PLANTAS,LATERAL,HABS,ANCHO,FONDO};
