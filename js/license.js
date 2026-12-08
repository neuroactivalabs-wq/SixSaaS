// Licencias de SixSaaS ligadas al ID de este teléfono (sin servidor).
// El cliente envía su ID por WhatsApp con el comprobante y recibe un código que solo sirve en este teléfono.
// Solo se aceptan licencias de SixSaaS: 'sixsaas' (Full) y 'academia'. Las apps Neuro tienen las suyas.
/* NXL1 · Licencias de Neuroactiva Labs ligadas al ID de cada teléfono.
   La app solo trae la llave PÚBLICA: comprueba códigos, no los crea.
   Mensaje firmado: "NXL1|<app>|<plan>|<ID>"  ·  Código: firma ECDSA P-256 en base32 (103 letras, en grupos de 6). */
var NXLic=(function(){
var PUB={kty:'EC',crv:'P-256',x:'L58SCsJZhUeCDLz1ZhYOe79DoHNDObKSF4KftJ38Mbw',y:'jZYVUqlgVp59nI0Pnm46tO0Jkffe7qLsYO1bq6JRVKg'};
var A='0123456789ABCDEFGHJKMNPQRSTVWXYZ',IK='nx-id';
function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function limpiar(s){return String(s==null?'':s).toUpperCase().replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[^0-9A-Z]/g,'')}
function id(){var v=lsg(IK);if(!v||!/^[0-9A-HJKMNP-TV-Z]{8}$/.test(v)){var a=new Uint8Array(8);crypto.getRandomValues(a);v='';for(var i=0;i<8;i++)v+=A[a[i]&31];lss(IK,v)}return v}
function idFmt(){var v=id();return v.slice(0,4)+'-'+v.slice(4)}
function extraer(t){var u=String(t||'').toUpperCase(),m=u.match(/[0-9A-Z]{6}(?:[\s\-–—_.]+[0-9A-Z]{1,6}){17}/);return limpiar(m?m[0]:u)}
function dec(s){var b=0,v=0,o=[];for(var i=0;i<s.length;i++){var k=A.indexOf(s[i]);if(k<0)return null;v=(v<<5)|k;b+=5;if(b>=8){b-=8;o.push((v>>>b)&255);v&=(1<<b)-1}}return new Uint8Array(o)}
/* planes: [[id,nombre],...]. Devuelve {codigo,plan,nombre} o null. */
function verificar(app,planes,texto){try{var c=extraer(texto);if(c.length!==103||!(window.crypto&&crypto.subtle))return Promise.resolve(null);var sig=dec(c);if(!sig||sig.length!==64)return Promise.resolve(null);var dev=id();
 return crypto.subtle.importKey('jwk',PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']).then(function(k){var i=0;function sig1(){if(i>=planes.length)return null;var p=planes[i++];
  return crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,sig,new TextEncoder().encode('NXL1|'+app+'|'+p[0]+'|'+dev)).then(function(ok){return ok?{codigo:c,plan:p[0],nombre:p[1]}:sig1()})}return sig1()}).catch(function(){return null})}catch(e){return Promise.resolve(null)}}
return {id:id,idFmt:idFmt,verificar:verificar,extraer:extraer};
})();

export const PRODUCTOS = { sixsaas: [['full', 'Full']], academia: [['completa', 'Completa']] };
export const deviceId = () => NXLic.idFmt();

export async function verifyLicense(raw, soloApp = null) {
  for (const app of soloApp ? [soloApp] : Object.keys(PRODUCTOS)) {
    const r = await NXLic.verificar(app, PRODUCTOS[app], raw);
    if (r) return { ok: true, key: r.codigo, data: { m: app, plan: r.plan } };
  }
  const c = NXLic.extraer(raw);
  return { ok: false, error: c.length === 103 ? 'telefono' : 'formato' };
}

export const ERRORES = {
  formato: 'Ese código no está completo. Cópialo completo, tal como te lo enviamos.',
  telefono: 'Ese código no es para este teléfono o no es de SixSaaS. Revisa que lo pediste con el ID que ves aquí.',
};
