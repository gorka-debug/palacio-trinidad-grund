// Modelo financiero. Todo sin IVA, en euros corrientes. Única fuente de cifras de la web.
const HIP={hab:42,apertura:2030,adr26:345,ocup:[.60,.69,.75,.78,.78,.78,.78,.78,.78,.78],rampaADR:[.90,.95,.98,1,1,1,1,1,1,1],incADR:.025,ipc:.02,incPers:.025,
 desPax:1.8,desPen:.70,desPrecio26:20,restaurante26:820000,spa26:150000,tienda26:110000,eventos26:70000,rampaFB:[.70,.85,.95,1,1,1,1,1,1,1],
 fte:46,fteRampa:[.92,.96,1,1,1,1,1,1,1,1],costeFTE26:36500,mpFB:.29,comis:.11,varHab26:15,energia26:165000,mant26:95000,admin26:215000,otrosCoste:.35,fondo:.01,ibiSeg26:85000,
 gestion:.04,marketing:.02,reservas:.01,incentivo:.10,ffe:[.01,.02,.03,.03,.03,.03,.03,.03,.03,.03],desarrolloMes:10000,meses:36};
const OBRA=[
 ['Estudios previos, catas y arqueología',150,'previo'],['Consolidación estructural y forjados',1050,'obra'],['Cubiertas y aislamiento',420,'obra'],['Restauración: fachadas, portada, escalera, cúpula y techos',1350,'obra'],['Albañilería, particiones e insonorización',800,'obra'],['Instalaciones, clima y ascensores',1750,'obra'],['Acabados de habitaciones y baños',1134,'obra'],['Zonas comunes, obrador y cocina',560,'obra'],['Spa en planta baja',320,'obra'],['Mobiliario, equipamiento y menaje',1176,'equipo'],['Proyecto, dirección de obra, licencias e ICIO',720,'tecnico'],['Gestión del desarrollo SLEEP’N',360,'sleepn'],['Preapertura y puesta en marcha',380,'equipo'],['Imprevistos (11 % de la obra)',830,'reserva']];
const obraTotal=OBRA.reduce((s,x)=>s+x[1],0)*1000;
// Incentivo: solo desde el ejercicio siguiente a recuperar la obra con la caja acumulada. Cláusula: con resultado negativo se renuncia a marketing, reservas e incentivo.
function proyecta(o={}){const h={...HIP,...o},r=[];let acum=0;for(let i=0;i<10;i++){const y=h.apertura+i,n=y-2026,ip=(1+h.ipc)**n,oc=Math.min(.95,h.ocup[i]*(h.fOc||1)),adr=h.adr26*(1+h.incADR)**n*h.rampaADR[i],d=(y%4==0)?366:365,noches=h.hab*d*oc;
 const aloj=noches*adr,des=noches*h.desPax*h.desPen*h.desPrecio26*ip,rest=h.restaurante26*ip*h.rampaFB[i],otros=(h.spa26+h.tienda26+h.eventos26)*ip*h.rampaFB[i],ing=aloj+des+rest+otros;
 const pers=h.fte*h.fteRampa[i]*h.costeFTE26*(1+h.incPers)**n,mp=(des+rest)*h.mpFB,com=aloj*h.comis,vr=noches*h.varHab26*ip,en=h.energia26*ip,ma=h.mant26*ip*(i<2?.7:1),ad=h.admin26*ip,ot=otros*h.otrosCoste,fondo=aloj*h.fondo;
 const gasto=pers+mp+com+vr+en+ma+ad+ot+fondo,gop=ing-gasto,ibi=h.ibiSeg26*ip,ffe=ing*h.ffe[i],neg=gop-ing*(h.gestion+h.marketing+h.reservas)-ibi-ffe<0,base=ing*(neg?h.gestion:h.gestion+h.marketing+h.reservas),recup=acum>=obraTotal,inc=recup&&!neg?Math.max(0,gop)*h.incentivo:0,ebitda=gop-base-inc-ibi;acum+=ebitda-ffe;
 r.push({y,oc,adr,revpar:oc*adr,noches,aloj,fb:des+rest,otros,ing,pers,mp,com,vr,en,ma,ad,ot,fondo,gasto,gop,base,fg:ing*h.gestion,neg,recup,inc,fees:base+inc,ibi,ebitda,ffe,caja:ebitda-ffe})}return r}
function recupera(r,inv){let a=0;for(let i=0;i<r.length;i++){if(a+r[i].caja>=inv)return i+(inv-a)/r[i].caja;a+=r[i].caja}return null}
if(typeof module!=='undefined')module.exports={HIP,OBRA,obraTotal,proyecta,recupera};
