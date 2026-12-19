"use strict";

const VERSION = "2.0";
const UNKNOWN = "Todavía no lo sé";
const GOALS = ["Construir patrimonio a largo plazo", "Preparar mi jubilación", "Generar ingresos pasivos", "Alcanzar independencia financiera", "Invertir para una meta específica", "Preservar mi patrimonio", "Otro"];
const SERVICES = ["Arranque", "Acompañamiento 90 días", "No estoy seguro"];
const PRIORITIES = ["Aprender los fundamentos", "Entender acciones, ETFs, bonos y otros instrumentos", "Construir mi primer portafolio", "Analizar y comprender mi portafolio existente", "Aprender a analizar empresas y estados financieros", "Proyectar el crecimiento de mis inversiones", "Planificar mi jubilación", "Comprender cómo generar ingresos con inversiones", "Aprender a utilizar un bróker", "Entender costos e impuestos", "Gestionar y rebalancear mi portafolio", "Otro"];
const CAPITAL = ["Nada por ahora", "Más de $0 y menos de $1,000", "$1,000 a menos de $5,000", "$5,000 a menos de $20,000", "$20,000 a menos de $50,000", "$50,000 a menos de $100,000", "$100,000 o más", "Prefiero conversarlo durante la mentoría"];
const MONTHLY = ["Nada por ahora", "Más de $0 y menos de $100", "$100 a menos de $300", "$300 a menos de $500", "$500 a menos de $1,000", "$1,000 a menos de $2,000", "$2,000 o más", "Todavía no lo tengo definido"];
const HORIZONS = ["Menos de 3 años", "De 3 a menos de 5 años", "De 5 a menos de 10 años", "De 10 a menos de 20 años", "20 años o más", "No tengo una fecha definida"];
const FUNDS = ["No tengo", "Menos de 3 meses de gastos", "De 3 a menos de 6 meses", "De 6 a 12 meses", "Más de 12 meses", "No lo he calculado"];
const INCOME = ["Regulares y predecibles", "Variables, pero normalmente cubren mis gastos", "Muy variables o inciertos", "Actualmente no tengo ingresos regulares", "Prefiero conversarlo durante la mentoría"];
const EXPERIENCE = ["Nunca he invertido", "Depósitos a plazo fijo", "Bonos y renta fija", "Fondos de inversión o ETFs", "Acciones individuales", "REITs", "Inversiones inmobiliarias directas", "Monedas digitales", "Otros"];
const PORTFOLIO = ["No, quiero construir mi primer portafolio", "He invertido antes, pero actualmente no tengo posiciones", "Sí, actualmente tengo inversiones"];
const BROKER = ["No tengo cuenta", "Estoy en proceso de abrir una", "Sí, tengo cuenta"];
const KNOWLEDGE = ["Principiante: estoy empezando desde cero", "Básico: entiendo los instrumentos principales", "Intermedio: entiendo diversificación y comparación de instrumentos", "Avanzado: sé analizar portafolios y métricas financieras", "No estoy seguro"];
const DROP = ["Vendería todo", "Vendería una parte", "Mantendría mis inversiones", "Consideraría invertir más", "Dependería de las razones de la caída", "No estoy seguro"];
const DEBT = ["Sí", "No", "No estoy seguro"];
const MINOR = "Menos de 18 años";
const choice = (id, label, options, more = {}) => ({id, label, options, type:"choice", required:true, ...more});
const input = (id, label, type = "text", more = {}) => ({id, label, type, required:true, max:160, ...more});
const consent = (id,label,required = true) => ({id,label,type:"checkbox",required});
const step = (id,title,fields,help = "") => ({id,title,fields,help});
const other = (id,label,parent,value) => input(id,label,"text",{when:{parent,value}});

const CORE = [
  step("contacto","Empecemos por tus datos",[
    input("nombre","Nombre y apellido","text",{autocomplete:"name"}),
    input("correo","Correo electrónico","email",{autocomplete:"email",max:254}),
    input("whatsapp","WhatsApp con código de país (opcional)","tel",{required:false,autocomplete:"tel",max:30})
  ]),
  step("residencia","¿Dónde vives y en qué rango de edad estás?",[
    choice("pais","País de residencia",["México","Ecuador","España","Estados Unidos","Argentina","Colombia","Perú","Chile","Otro"]),
    other("pais_otro","¿En qué país vives?","pais","Otro"),
    choice("edad","Rango de edad",[MINOR,"18–29 años","30–39 años","40–49 años","50–59 años","60–69 años","70 años o más","Prefiero no responder"])
  ]),
  step("servicio","¿Qué servicio te interesa?",[choice("servicio","Servicio",SERVICES)],
    "Puedes pasar de Arranque a Acompañamiento dentro de los 30 días siguientes a tu sesión inicial, sujeto a disponibilidad. Se descuenta todo lo que pagaste y se respetan las tarifas de la fecha en que contrataste Arranque."),
  step("objetivos","¿Qué quieres lograr con tus inversiones?",[
    choice("objetivo","Objetivo principal",GOALS),
    other("objetivo_otro","Cuéntame brevemente tu objetivo","objetivo","Otro"),
    choice("objetivo_secundario","Objetivo secundario (opcional)",GOALS,{required:false,excludeField:"objetivo",select:true}),
    other("objetivo_secundario_otro","¿Cuál es tu objetivo secundario?","objetivo_secundario","Otro")
  ]),
  step("horizonte","¿Cuándo crees que necesitarás utilizar una parte importante del dinero que inviertas?",[choice("horizonte","Horizonte",HORIZONS)]),
  step("capital","¿Cuánto capital tienes disponible para nuevas inversiones?",[choice("capital","Capital disponible",CAPITAL)],"Usa USD o su equivalente. Excluye tu fondo de emergencia y tus inversiones actuales."),
  step("aporte","¿Cuánto podrías aportar cada mes de forma sostenible?",[choice("aporte","Aporte mensual",MONTHLY)],"Usa USD o su equivalente."),
  step("emergencia","¿Cuántos meses de gastos cubre tu fondo de emergencia?",[choice("fondo","Fondo de emergencia",FUNDS)]),
  step("deudas","¿Tienes deudas con intereses altos?",[choice("deuda","Deudas con intereses altos",DEBT)]),
  step("ingresos","¿Qué tan estables son tus ingresos?",[choice("estabilidad","Estabilidad de ingresos",INCOME)]),
  step("experiencia","¿En qué has invertido?",[
    choice("experiencia","Experiencia",EXPERIENCE,{multi:true,exclusive:EXPERIENCE[0]}),
    input("experiencia_otro","¿En qué más has invertido? (opcional)","text",{required:false,when:{parent:"experiencia",value:"Otros"}})
  ],"Selecciona todas las opciones que correspondan."),
  step("portafolio","¿Tienes inversiones actualmente?",[choice("portafolio","Portafolio actual",PORTFOLIO)]),
  step("broker","¿Tienes cuenta en un bróker?",[choice("broker","Cuenta en un bróker",BROKER),other("broker_cual","¿Cuál o cuáles?","broker",BROKER[2])]),
  step("conocimiento","¿Cómo describirías tus conocimientos de inversión?",[choice("conocimiento","Conocimientos autodeclarados",KNOWLEDGE)]),
  step("caida","¿Cómo crees que reaccionarías ante esta caída?",[choice("reaccion","Reacción hipotética",DROP)],"Imagina que tienes $10,000 invertidos y su valor baja a $8,000 en un mes."),
  step("educacion","¿Qué quieres aprender en la mentoría?",[
    choice("prioridades","Prioridades educativas",PRIORITIES,{multi:true,limit:3}),
    input("expectativas","Dificultades, preocupaciones o expectativas adicionales (opcional)","textarea",{required:false,max:600})
  ],"Elige hasta tres en orden. La primera será tu prioridad principal."),
  step("confirmacion","Revisa y confirma tu solicitud",[
    consent("educativo","Entiendo que la mentoría tiene un propósito educativo."),
    consent("responsabilidad","Entiendo que las decisiones de inversión son mi responsabilidad."),
    consent("veracidad","Confirmo que mis respuestas reflejan mi situación según mi mejor conocimiento."),
    consent("privacidad","He leído el aviso de privacidad y acepto el tratamiento de mis datos para gestionar esta solicitud."),
    consent("kit","Quiero recibir por correo el newsletter y comunicaciones comerciales de Juan Votruba | Inversiones. Puedo cancelar mi suscripción.",false)
  ])
];

const INCOME_RANGE = ["Menos de $500","$500 a menos de $1,000","$1,000 a menos de $2,000","$2,000 a menos de $4,000","$4,000 o más"];
const VALUE_RANGE = ["Menos de $5,000","$5,000 a menos de $25,000","$25,000 a menos de $100,000","$100,000 a menos de $500,000","$500,000 o más"];
const yes = ["Sí","No"];
const prompt = (id,label,options,more = {}) => choice(id,label,[...options,UNKNOWN],more);
const branch = (id,title,fields,when) => ({...step(id,title,fields),when});
const goal = index => a => a.objetivo === GOALS[index];
const active = a => a.portafolio === PORTFOLIO[2];
const beginner = a => a.experiencia?.includes(EXPERIENCE[0]) && a.portafolio === PORTFOLIO[0];
const stopped = a => a.portafolio === PORTFOLIO[1];
const first = (a,i) => a.prioridades?.[0] === PRIORITIES[i];
const DYNAMIC = {
  goal:[
    branch("jubilacion","¿Cómo imaginas tu jubilación?",[
      prompt("retiro_edad","Edad objetivo",["Antes de los 55 años","55–59 años","60–64 años","65–69 años","70 años o más","Ya estoy jubilado"]),
      prompt("retiro_ingreso","Ingreso mensual deseado en USD de hoy",INCOME_RANGE),
      prompt("retiro_pension","¿Esperas recibir una pensión?",yes),
      prompt("retiro_inversion","¿Tienes inversiones destinadas a tu retiro?",yes)
    ],goal(1)),
    branch("pasivos","¿Qué buscas de tus ingresos pasivos?",[
      prompt("pasivo_ingreso","Ingreso mensual deseado en USD",INCOME_RANGE),
      prompt("pasivo_inicio","¿Cuándo quisieras empezar a recibirlo?",["Durante el próximo año","De 1 a menos de 3 años","De 3 a menos de 10 años","En 10 años o más"]),
      prompt("pasivo_destino","¿Qué harías con esos ingresos?",["Usarlos para gastos","Reinvertirlos","Combinar ambas opciones"])
    ],goal(2)),
    branch("crecimiento","¿Qué quieres entender sobre construir patrimonio?",[
      prompt("patrimonio_tema","¿Qué te gustaría comprender primero?",["Cómo crece una inversión con el tiempo","Cómo influyen los aportes","Cómo medir el progreso","Cómo diversificar"]),
      prompt("patrimonio_meta","Meta aproximada en USD",VALUE_RANGE)
    ],goal(0)),
    branch("independencia","¿Qué necesitas para tu independencia financiera?",[
      prompt("independencia_gastos","Gastos mensuales aproximados en USD",INCOME_RANGE),
      prompt("independencia_plazo","Plazo para cubrir tus gastos con otras fuentes de ingresos",HORIZONS.slice(0,-1)),
      prompt("independencia_fuentes","¿Tienes fuentes distintas de tu ingreso principal?",["Sí, regulares","Sí, ocasionales","No"])
    ],goal(3)),
    branch("especifica","Cuéntame sobre tu meta",[
      prompt("meta_tipo","Tipo de meta",["Vivienda","Educación","Negocio","Compra importante","Otra"]),
      prompt("meta_capital","Capital aproximado en USD",VALUE_RANGE),
      prompt("meta_fecha","¿Qué tan flexible es la fecha?",["Tiene fecha fija","Puedo moverla algunos meses","Puedo moverla un año o más"])
    ],goal(4)),
    branch("preservacion","¿Qué quisieras proteger de tu patrimonio?",[
      prompt("reserva_preocupacion","Principal preocupación",["Inflación","Pérdida de capital","Concentración","Moneda","País","Liquidez"]),
      prompt("reserva_proporcion","¿Qué parte podrías necesitar en los próximos tres años?",["Nada","Menos del 25%","Del 25% a menos del 50%","Del 50% a menos del 75%","75% o más"])
    ],goal(5))
  ],
  constraints:[
    branch("restricciones","¿Qué pasos puedes dar con tus finanzas?",[
      prompt("plan_fondo","¿Tienes un plan para construir tu fondo de emergencia?",["Ya estoy aportando","Tengo un plan y todavía estoy por empezar","Quisiera definir un plan"],{when:{values:{fondo:FUNDS.slice(0,2)}}}),
      prompt("plan_deuda","¿Tienes un plan para reducir las deudas?",["Ya lo estoy ejecutando","Tengo un plan y todavía estoy por empezar","Quisiera definir un plan"],{when:{values:{deuda:["Sí"]}}}),
      prompt("respaldo_ingresos","Si bajan tus ingresos, ¿qué respaldo adicional tendrías?",["Otros ingresos del hogar","Ingresos de otra actividad","Otro respaldo","Por ahora ninguno"],{when:{values:{estabilidad:INCOME.slice(1,4)}}}),
      prompt("capital_fecha","¿Cuándo crees que tendrías capital disponible?",["En menos de 6 meses","De 6 a menos de 12 meses","En 12 meses o más"],{when:{values:{capital:[CAPITAL[0]]}}}),
      prompt("plazo_flexible","Si necesitas usar ese dinero antes de tres años, ¿puedes ajustar la fecha?",["Sí","En parte","No"],{when:{values:{horizonte:[HORIZONS[0]]},not:{objetivo:GOALS[4]}}}),
      prompt("preocupacion_perdida","¿Qué sería lo más difícil de una caída?",["Necesitar el dinero durante la caída","No entender qué causó la caída","No saber cuánto tiempo podría durar","Tomar una decisión bajo presión"],{when:{values:{reaccion:DROP.slice(0,2)}}}),
      prompt("cambio_aporte","¿Podría cambiar tu aporte en los próximos meses?",["Podría aumentar","Podría bajar","Espero que se mantenga"],{when:{values:{aporte:[MONTHLY[0],MONTHLY[7]]}}})
    ],()=>true)
  ],
  experience:[
    branch("activo","¿Cómo gestionas tus inversiones actuales?",[
      prompt("portafolio_valor","Valor aproximado en USD",VALUE_RANGE),
      prompt("portafolio_estrategia","¿Tienes una estrategia definida?",["Sí, por escrito","Sí, de manera informal","No"]),
      prompt("portafolio_seleccion","¿Cómo eliges tus inversiones?",["Análisis propio","Reglas o índices","Ideas de terceros","Combino varios métodos"]),
      prompt("portafolio_revision","¿Con qué frecuencia las revisas?",["Semanalmente o más","Mensualmente","Trimestralmente","Anualmente o con menos frecuencia","Sin frecuencia definida"]),
      prompt("portafolio_caida","¿Qué hiciste la última vez que tus inversiones cayeron significativamente?",["Vendí todo","Vendí una parte","Mantuve mis posiciones","Compré más","Todavía no he vivido una caída así"])
    ],active),
    branch("primeros_pasos","¿Qué necesitas para empezar?",[
      prompt("inicio_preocupacion","Principal preocupación",["Equivocarme","Perder dinero","No saber qué pasos seguir","No tener suficiente tiempo"]),
      prompt("inicio_tiempo","Tiempo disponible para aprender por semana",["Menos de 1 hora","De 1 a menos de 3 horas","3 horas o más"])
    ],beginner),
    branch("retomar","¿Qué quisieras cambiar al retomar?",[
      prompt("retomar_motivo","¿Qué te llevó a dejar de invertir?",["Necesité el dinero","Experimenté pérdidas","Me faltó tiempo","Perdí confianza en mi estrategia","Otro motivo"]),
      prompt("retomar_cambio","¿Qué te gustaría hacer diferente?",["Aportar con regularidad","Entender mejor lo que compro","Seguir una estrategia","Gestionar mejor las caídas"])
    ],stopped)
  ],
  education:[
    branch("curso_fundamental","¿Qué revisas al analizar una empresa?",[prompt("educacion_metricas","Métricas que usas",["Ventas y crecimiento","Beneficios y márgenes","Flujo de caja","Deuda y solvencia","Valoración","Aún no uso métricas"],{multi:true,limit:3,exclusive:["Aún no uso métricas",UNKNOWN]})],a=>first(a,4)),
    branch("curso_etf","¿Qué quieres entender sobre los ETFs?",[prompt("educacion_etf","Tema prioritario",["Selección","Costos","Composición","Fiscalidad","Diversificación"])],a=>first(a,1)),
    branch("curso_portafolio","¿Qué quieres revisar de tu portafolio?",[prompt("educacion_cartera","Tema prioritario",["Concentración","Rendimiento","Riesgo","Costos","Estrategia"])],a=>active(a)&&first(a,3)),
    branch("curso_proyecciones","¿Qué te interesa proyectar?",[prompt("educacion_proyeccion","Tema prioritario",["Capital futuro","Ingresos periódicos","Tiempo para alcanzar una meta"])],a=>first(a,5)),
    branch("curso_broker","¿Con qué necesitas ayuda en un bróker?",[prompt("educacion_broker","Tema prioritario",["Selección","Apertura","Depósitos","Operaciones"])],a=>first(a,8)),
    branch("curso_impuestos","¿Qué quieres entender sobre costos e impuestos?",[prompt("educacion_impuestos","Tema prioritario",["Dividendos","Ganancias de capital","Transferencias","Declaraciones","Comisiones"])],a=>first(a,9)),
    branch("curso_rebalanceo","¿Cómo decides cuándo rebalancear?",[prompt("educacion_rebalanceo","Reglas y porcentajes objetivo",["Tengo reglas y porcentajes","Tengo porcentajes, pero no una regla","Tengo una regla, pero no porcentajes","Todavía no tengo reglas ni porcentajes"])],a=>first(a,10))
  ],
  secondary:[
    branch("segundo_objetivo","¿Qué quieres aclarar sobre tu segundo objetivo?",[prompt("segundo_enfoque","Tema para conversar",["Cómo definirlo","Cómo priorizarlo","Cómo compatibilizarlo con mi objetivo principal"])],a=>Boolean(a.objetivo_secundario))
  ]
};

function fieldActive(field,a) {
  const w = field.when;
  if (!w) return true;
  if (w.parent) return Array.isArray(a[w.parent]) ? a[w.parent].includes(w.value) : a[w.parent] === w.value;
  return Object.entries(w.values).every(([key,values])=>values.includes(a[key])) &&
    Object.entries(w.not || {}).every(([key,value])=>a[key] !== value);
}

function eligibleFields(screen,a) {
  return screen.fields.filter(field=>fieldActive(field,a)).slice(0,screen.id === "restricciones" ? 3 : undefined);
}

function route(a) {
  const dynamic = Object.values(DYNAMIC).flatMap(group =>
    group.filter(screen=>screen.when(a) && eligibleFields(screen,a).length));
  return [...CORE.slice(0,-1), ...dynamic.slice(0,5), CORE[CORE.length-1]];
}

function prune(a) {
  if (a.objetivo === a.objetivo_secundario) delete a.objetivo_secundario;
  const allowed = new Set(route(a).flatMap(s=>eligibleFields(s,a).map(f=>f.id)));
  Object.keys(a).filter(key=>!allowed.has(key)).forEach(key=>delete a[key]);
}

function validation(field,a) {
  const value = a[field.id];
  const empty = value == null || value === "" || (Array.isArray(value) && !value.length);
  if (field.type === "checkbox") return (value === true || (!field.required && (value === false || empty))) ? "" : "Marca esta casilla para continuar.";
  if (empty) return field.required ? "Completa este campo para continuar." : "";
  if (field.type === "choice") {
    const allowed = field.options.filter(option=>!field.excludeField || option!==a[field.excludeField]);
    const values = field.multi ? value : [value];
    const exclusive = [].concat(field.exclusive || []);
    if (!Array.isArray(values) || values.length > (field.limit || allowed.length) ||
        new Set(values).size !== values.length || values.some(v=>!allowed.includes(v)) ||
        (values.length > 1 && exclusive.some(v=>values.includes(v)))) return "Revisa tu selección.";
    return "";
  }
  if (typeof value !== "string" || value.trim() !== value || value.length > field.max) return "Revisa este campo.";
  if (field.type === "email" && !/^[^\s@<>,;()]+@[^\s@<>,;()]+\.[^\s@<>,;()]+$/.test(value)) return "Escribe un correo válido.";
  if (field.type === "tel" && (!/^\+[\d(). -]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g,"")))) return "Incluye el código de país, por ejemplo +593.";
  return "";
}

function diagnostics(a) {
  const alerts = [];
  if (FUNDS.slice(0,2).includes(a.fondo)) alerts.push("Fondo de emergencia inferior a tres meses");
  if (a.deuda === "Sí") alerts.push("Deudas con intereses altos");
  if (a.horizonte === HORIZONS[0]) alerts.push("Necesidad de liquidez en menos de tres años");
  if (INCOME.slice(2,4).includes(a.estabilidad)) alerts.push("Ingresos inciertos o sin regularidad");
  if (a.edad === MINOR) alerts.push("Menor de edad: revisión manual antes de contratar");
  if (a.experiencia?.includes(EXPERIENCE[0]) && a.portafolio && a.portafolio !== PORTFOLIO[0]) alerts.push("Confirmar la experiencia y la situación del portafolio");
  const missing = [a.deuda,a.fondo,a.estabilidad,a.horizonte].some(v=>!v || [DEBT[2],FUNDS[5],INCOME[4],HORIZONS[5]].includes(v));
  return {
    situacion: alerts.length ? "Requiere revisión" : missing ? "Información insuficiente" : "Sin alertas detectadas",
    nivel_educativo: KNOWLEDGE.slice(0,4).includes(a.conocimiento) ? a.conocimiento.split(":")[0] : "Por validar",
    acompanamiento: {Arranque:"Sesión puntual","Acompañamiento 90 días":"Acompañamiento"}[a.servicio] || "Por determinar",
    origen_acompanamiento:"Elección declarada, sujeta a revisión",
    revision_menor:a.edad === MINOR,
    alertas:alerts
  };
}

function statuses(a,visited) {
  return Object.fromEntries([...CORE,...Object.values(DYNAMIC).flat()].flatMap(screen=>screen.fields.map(field=>{
    const active = route(a).some(s=>s.id===screen.id) && eligibleFields(screen,a).includes(field);
    const shown = (visited[screen.id] || []).includes(field.id);
    const answered = active && a[field.id] != null && a[field.id] !== "" && (!Array.isArray(a[field.id]) || a[field.id].length > 0);
    return [field.id,{mostrada:shown,estado:active ? (answered ? "respondida" : "pendiente") : "omitida"}];
  })));
}

const STORAGE = "cuestionario_mentoria_v2";
const DAY = 86400000;
const $ = id => document.getElementById(id);
const meta = key => document.querySelector('meta[name="' + key + '"]').content;
const gas = globalThis.google?.script?.run;
const params = new URLSearchParams(location.search);
const demo = !gas && (location.protocol === "file:" ||
  (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) && params.get("demo") === "1"));
const serviceCopy = [
  ["Arranque","Sesión de 60 min, plan escrito y un seguimiento de 30 min el día 30."],
  ["Acompañamiento 90 días","Sesión de 90 min, plan escrito, dos seguimientos de 30 min los días 30 y 75, un mensaje semanal con respuesta en 48 h y revisión escrita el día 90."],
  ["No estoy seguro","Podemos conversarlo al revisar tu solicitud."]
];
const pages = [
  {id:"contacto", title:"Cuéntame sobre ti", sections:["contacto","residencia"]},
  {id:"servicio", title:"¿Qué servicio te interesa?", sections:["servicio"]},
  {id:"objetivos", title:"Tus objetivos de inversión", sections:["objetivos","horizonte"], branches:["goal","secondary"]},
  {id:"capital", title:"Capital y aportes", sections:["capital","aporte"]},
  {id:"emergencia", title:"Tu situación financiera", sections:["emergencia","deudas","ingresos"]},
  {id:"experiencia", title:"Tu experiencia de inversión", sections:["experiencia","portafolio","broker","conocimiento"]},
  {id:"caida", title:"¿Cómo reaccionarías ante una caída?", sections:["caida"]},
  {id:"educacion", title:"¿Qué quieres aprender en la mentoría?", sections:["educacion"], branches:["education"]},
  {id:"detalles", title:"Detalles para preparar tu sesión", sections:[], branches:["constraints","experience"]},
  {id:"confirmacion", title:"Revisa y confirma tu solicitud", sections:["confirmacion"]}
];

function pageRoute(answers) {
  const active = new Map(route(answers).map(section=>[section.id,section]));
  return pages.map(page=>{
    const branches = (page.branches || []).flatMap(group=>DYNAMIC[group].map(section=>section.id));
    const sections = [...page.sections,...branches].map(id=>active.get(id)).filter(Boolean);
    return {...page,sections};
  }).filter(page=>page.sections.length);
}

function currentPage(screens) {
  return screens.find(page=>page.id===state.screen)
    || screens.find(page=>page.sections.some(section=>section.id===state.screen))
    || screens[0];
}

function pageFields(page) {
  return page.sections.flatMap(section=>eligibleFields(section,state.answers));
}

const confirmation = CORE.find(section=>section.id==="confirmacion");
let state;
let sending = false;
let enteredAt = 0;

function node(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  Object.entries(attrs).forEach(([key,value])=>{
    if (value != null) element.setAttribute(key, value);
  });
  element.append(...children);
  return element;
}

function readSaved() {
  try {
    const draft = JSON.parse(localStorage.getItem(STORAGE));
    if (draft?.answers && draft?.visited && Date.now() - draft.updated < 7 * DAY) {
      // No atribuir al aviso vigente una aceptación guardada para otro aviso.
      const privacyVersion = meta("privacy-version");
      if (draft.privacyAcceptedVersion !== privacyVersion) {
        draft.answers.privacidad = false;
        delete draft.privacyAcceptedVersion;
      }
      return draft;
    }
    localStorage.removeItem(STORAGE);
  } catch (_) { /* El cuestionario también funciona sin almacenamiento local. */ }
  return null;
}

function save() {
  try { localStorage.setItem(STORAGE, JSON.stringify({...state,updated:Date.now()})); }
  catch (_) { /* El estado de la sesión sigue disponible en memoria. */ }
}

function chooseScreen(id) {
  for (const screen of ["start","resume","question","final"]) $(screen+"-screen").hidden = screen !== id;
  $("progress-area").hidden = id !== "question";
}

function track(name, details = {}) {
  document.dispatchEvent(new CustomEvent("mentoria:analytics",{detail:{name,...details}}));
}

function elapsed() {
  return Math.min(3600, Math.round((state.time + Math.max(0,Date.now()-enteredAt))/1000));
}

function start() {
  const landing = (meta("landing-level") || params.get("nivel") || "").toLowerCase();
  const service = {arranque:SERVICES[0],"90":SERVICES[1]}[landing];
  state = {answers:service?{servicio:service}:{},visited:{},screen:"contacto",time:0,attempt:null};
  enteredAt = Date.now();
  track("formulario_iniciado");
  render();
}

function notice() {
  const version = meta("privacy-version");
  const url = meta("privacy-url");
  const details = node("details",{class:"notice"},node("summary",{},"Aviso de privacidad · "+version));
  if (url && /^https:\/\//.test(url)) {
    details.append(node("a",{href:url,target:"_blank",rel:"noopener noreferrer"},"Leer el aviso de privacidad"));
  } else {
    details.append(
      node("p",{},"Juan Pablo Votruba es el responsable del tratamiento. Para consultas sobre tus datos, escribe a finanzas@juanvotruba.com."),
      node("p",{},"Usamos tus datos de contacto y tus respuestas para atender tu solicitud y preparar la mentoría. Guardamos la solicitud en Google Sheets. Conservamos las solicitudes que no se convierten en clientes hasta 90 días desde la última interacción."),
      node("p",{},"Si eliges recibir el newsletter, compartimos tu correo con Kit para gestionar la suscripción. Puedes darte de baja desde los correos."),
      node("p",{},"Puedes solicitar acceso, corrección o eliminación de tus datos y ejercer los demás derechos aplicables escribiendo a finanzas@juanvotruba.com.")
    );
  }
  return details;
}

function selectField(id,label,choices,value,placeholder,onChange) {
  const select = node("select",{id,name:id},node("option",{value:""},placeholder));
  choices.forEach(option=>select.append(node("option",{value:option},option)));
  select.value = value || "";
  select.addEventListener("change",()=>onChange(select));
  return node("div",{class:"field"},node("label",{for:id,class:"field-label"},label),select);
}

function priorityFields(field) {
  const chosen = state.answers[field.id] || [];
  const fields = Math.min(chosen.length + 1,field.limit);
  const labels = ["Prioridad principal","Segunda prioridad (opcional)","Tercera prioridad (opcional)"];
  return node("div",{},...Array.from({length:fields},(_,i)=>{
    const options = field.options.filter(option=>!chosen.includes(option) || chosen[i]===option);
    return selectField(field.id+"-"+i,labels[i],options,chosen[i],
      i ? "Sin prioridad adicional" : "Selecciona una opción",select=>{
        const next = [...chosen];
        if (select.value) next[i]=select.value;
        else next.splice(i,1);
        update(field.id,next,select);
      });
  }));
}

function optionField(field) {
  const a = state.answers;
  const choices = field.options.filter(v=>!field.excludeField || a[field.excludeField]!==v);
  if (field.id==="prioridades") return priorityFields(field);
  const compact = !field.multi && choices.length>3 && field.id!=="objetivo" && field.id!=="reaccion";
  if (field.select || compact) {
    return selectField(field.id,field.label,choices,a[field.id],
      field.required ? "Selecciona una opción" : "Sin objetivo secundario",
      select=>update(field.id,select.value,select));
  }
  const optionLayout = field.multi ? "options options-multi" :
    choices.length<=3 && field.id!=="servicio" ? "options options-short" : "options";
  const options = node("div",{class:optionLayout});
  const selected = field.multi ? a[field.id] || [] : [];
  choices.forEach((value,i)=>{
    const control = node("input",{type:field.multi?"checkbox":"radio",name:field.id,value});
    control.checked = field.multi ? selected.includes(value) : a[field.id] === value;
    const copy = field.id==="servicio"?serviceCopy[i]:null;
    const label = node("span",{},copy?.[0]||value);
    if (copy && i<2) { label.dataset.servicio=String(i); label.textContent=window.tarifaMentoria?.(i) || copy[0]; }
    if (copy) label.append(node("small",{},copy[1]));
    control.addEventListener("change",()=>{
      if (!field.multi) { update(field.id,value,control); return; }
      const exclusive = [].concat(field.exclusive || []);
      let values = selected.filter(v=>v!==value);
      if (control.checked) {
        values = exclusive.includes(value) ? [value] : [...values.filter(v=>!exclusive.includes(v)),value];
      }
      if (values.length > (field.limit || choices.length)) {
        control.checked = false;
        showError("Puedes elegir hasta "+field.limit+" opciones.");
        return;
      }
      update(field.id,values,control);
    });
    options.append(node("label",{class:"option"},control,label));
  });
  return node("fieldset",{},node("legend",{},field.label),options);
}

function renderField(field) {
  if (field.type==="choice") return optionField(field);
  const control = node(field.type==="textarea"?"textarea":"input",{
    id:field.id,name:field.id,type:field.type==="textarea"?null:field.type,
    autocomplete:field.autocomplete,maxlength:field.max,required:field.required?"":null
  });
  control.value = state.answers[field.id] || "";
  control.addEventListener("input",()=>update(field.id,control.value.trim()));
  return node("div",{class:"field"},node("label",{for:field.id,class:"field-label"},field.label),control);
}

function update(id,value,control) {
  const before = pageFields(currentPage(pageRoute(state.answers))).map(field=>field.id).join();
  state.answers[id] = value;
  prune(state.answers);
  if (id === "privacidad") {
    const privacyVersion = meta("privacy-version");
    state.privacyAcceptedVersion = value === true ? privacyVersion : null;
    // Conservar el ID de un envío anterior durante la transición del aviso.
    // El recibo del receptor identifica también las solicitudes ya registradas.
    if (state.attempt && state.attempt.privacy !== privacyVersion && value === true) {
      state.attempt = {...state.attempt, privacy:privacyVersion};
    } else {
      state.attempt = null;
    }
  } else {
    state.attempt = null;
  }
  $("form-error").hidden = true;
  const screens = pageRoute(state.answers);
  const after = pageFields(currentPage(screens)).map(field=>field.id).join();
  if (before!==after || ["objetivo","objetivo_secundario","experiencia","prioridades","educacion_metricas"].includes(id)) {
    render(false);
    const target = control?.name || id;
    const same = [...$("question-form").elements].find(e=>e.name===target &&
      (e.tagName==="SELECT" || !control || e.value===control.value));
    same?.focus({preventScroll:true});
  } else {
    updateProgress(screens);
    save();
  }
}

function updateProgress(screens) {
  const number = screens.findIndex(s=>s.id===state.screen)+1;
  $("progress-label").textContent = "Paso "+number+" de "+screens.length;
  $("progress-bar").max = screens.length;
  $("progress-bar").value = number;
  $("back-button").disabled = number < 2 || sending;
  updateNextButton();
}

function updateNextButton() {
  const needsConfirmation = state?.screen==="confirmacion" &&
    confirmation.fields.some(field=>field.required && state.answers[field.id]!==true);
  $("next-button").disabled = sending || Boolean(needsConfirmation);
}

function render(focus = true) {
  const screens = pageRoute(state.answers);
  const current = currentPage(screens);
  state.screen = current.id;
  chooseScreen("question");
  updateProgress(screens);
  const title = node("h1",{id:"step-title",tabindex:"-1"},current.title);
  const root = $("question-content");
  root.replaceChildren(title);
  if (current.id==="caida") {
    root.append(node("p",{class:"help"},current.sections[0].help));
    root.append(node("figure",{class:"impact"},
      node("div",{},node("span",{"aria-hidden":"true"}),node("span",{},"$10,000")),
      node("div",{},node("span",{"aria-hidden":"true"}),node("span",{},"$8,000")),
      node("figcaption",{},"Caída hipotética del 20% en un mes.")));
  }
  if (current.id==="confirmacion") {
    const summary = node("details",{},node("summary",{},"Revisar datos de la solicitud"));
    summary.append(node("p",{},[state.answers.nombre,state.answers.correo,state.answers.servicio,state.answers.objetivo].filter(Boolean).join(" · ")));
    root.append(summary,notice());
  }
  if (current.id==="confirmacion") renderConfirmation(root);
  else for (const section of current.sections) renderSection(root,section);
  $("next-button").textContent = current.id==="confirmacion" ? (demo ? "Simular envío" : "Enviar solicitud") : "Siguiente";
  $("form-error").hidden = true;
  save();
  if (focus) {
    title.focus({preventScroll:true});
    window.scrollTo(0,0);
    track("formulario_progreso",{paso:screens.indexOf(current)+1,total:screens.length});
  }
}

function confirmationRow(field) {
  const box = node("input",{type:"checkbox",name:field.id,value:"true",required:field.required?"":null});
  box.checked = state.answers[field.id] === true;
  box.addEventListener("change",()=>update(field.id,box.checked));
  const description = node("span",{class:"confirmation-copy"},field.label);
  if (!field.required) description.prepend(node("small",{},"Newsletter opcional"));
  return node("label",{class:"confirmation-row"},box,description);
}

function renderConfirmation(root) {
  const required = confirmation.fields.filter(field=>field.required);
  const optional = confirmation.fields.filter(field=>!field.required);
  root.append(
    node("fieldset",{class:"confirmation-group"},
      node("legend",{},"Confirmaciones obligatorias"),
      node("div",{class:"confirmation-panel"},...required.map(confirmationRow))),
    node("div",{class:"confirmation-panel confirmation-optional"},...optional.map(confirmationRow))
  );
  markVisited(confirmation,confirmation.fields);
}

const labels = {
  horizonte:"¿Cuándo necesitarías usar una parte importante de lo invertido?",
  capital:"Capital disponible para invertir",
  aporte:"Aporte mensual sostenible",
  fondo:"¿Cuántos meses cubre tu fondo de emergencia?",
  estabilidad:"¿Qué tan estables son tus ingresos?",
  conocimiento:"¿Cómo describirías tus conocimientos de inversión?"
};

function sectionFields(section,fields) {
  const contents = node("div",{class:"question-section"});
  if (section.when) contents.append(node("h2",{},section.title));
  if (section.help && !["caida","aporte"].includes(section.id)) contents.append(node("p",{class:"help"},section.help));
  for (const field of fields) contents.append(renderField({...field,label:labels[field.id] || field.label}));
  return contents;
}

function renderSection(root,section) {
  const fields = eligibleFields(section,state.answers);
  const optional = fields.filter(field=>section.id==="objetivos" && field.id.startsWith("objetivo_secundario"));
  const main = fields.filter(field=>!optional.includes(field));
  if (main.length) root.append(sectionFields(section,main));
  if (optional.length) {
    const open = state.secondaryOpen ?? Boolean(state.answers.objetivo_secundario);
    const details = node("details",{class:"extra-field",open:open?"":null},
      node("summary",{},"Añadir un objetivo secundario"),sectionFields(section,optional));
    details.addEventListener("toggle",()=>{
      if (!state || !details.isConnected) return;
      state.secondaryOpen = details.open;
      if (details.open) markVisited(section,optional);
      save();
    });
    root.append(details);
  }
  const shown = optional.length && !state.answers.objetivo_secundario ? main : fields;
  markVisited(section,shown);
}

function markVisited(section,fields) {
  state.visited[section.id] = [...new Set([...(state.visited[section.id] || []),...fields.map(field=>field.id)])];
}

function showError(message,focus = false) {
  const el = $("form-error");
  el.textContent = message;
  el.hidden = false;
  if (focus) el.focus();
}

function navigate(delta) {
  const screens = pageRoute(state.answers);
  const target = screens[screens.findIndex(s=>s.id===state.screen)+delta];
  if (!target) return;
  state.screen = target.id;
  render();
}

function readReceipt(endpoint, id, signal) {
  return new Promise(resolve=>{
    const callback = "mentoriaAck_" + crypto.randomUUID().replace(/-/g,"");
    const url = new URL(endpoint);
    url.searchParams.set("recibo",id);
    url.searchParams.set("callback",callback);
    const script = document.createElement("script");
    const finish = value=>{
      clearTimeout(timer);
      signal.removeEventListener("abort",cancel);
      script.remove();
      delete window[callback];
      resolve(value);
    };
    const cancel = ()=>finish(false);
    const timer = setTimeout(cancel,4500);
    window[callback] = result=>finish(result === true);
    signal.addEventListener("abort",cancel,{once:true});
    script.onerror = cancel;
    script.src = url.href;
    document.head.append(script);
  });
}

async function send(payload) {
  if (demo) {
    if (params.get("error")==="1") return {ok:false,code:"ALMACENAMIENTO"};
    return {ok:true,solicitud_id:payload.solicitud_id};
  }
  const endpoint = meta("apps-script-url");
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint)) return {ok:false,code:"CONFIG"};
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),36000);
  try {
    // El POST cruza de GitHub a Google. Su respuesta opaca no confirma el guardado.
    const posting = fetch(endpoint,{method:"POST",mode:"no-cors",
      headers:{"Content-Type":"text/plain;charset=UTF-8"},
      body:JSON.stringify(payload),signal:controller.signal});
    // El recibo solo indica si se guardó ese identificador; no devuelve datos del cliente.
    posting.catch(()=>{});
    for (let i=0;i<10 && !controller.signal.aborted;i++) {
      await new Promise(resolve=>setTimeout(resolve,2200));
      if (controller.signal.aborted) break;
      if (await readReceipt(endpoint,payload.solicitud_id,controller.signal)) {
        return {ok:true,solicitud_id:payload.solicitud_id};
      }
    }
    return {ok:false,code:"ALMACENAMIENTO"};
  } finally {
    clearTimeout(timeout);
  }
}

async function submit() {
  const answers = {...state.answers,kit:state.answers.kit===true};
  if (!state.attempt) {
    const id = demo ? "demo-" + Date.now() : crypto.randomUUID();
    state.attempt = {id,duration:elapsed(),privacy:meta("privacy-version")};
  }
  save();
  const attempt = state.attempt;
  const payload = {version:VERSION,solicitud_id:attempt.id,respuestas:answers,
    visitadas:state.visited,duracion_seg:attempt.duration,aviso_version:attempt.privacy,website:$("website").value};
  sending = true;
  for (const el of $("question-form").elements) el.disabled = true;
  $("next-button").textContent = "Guardando…";
  try {
    const result = await send(payload);
    if (!result?.ok || result.solicitud_id!==attempt.id) {
      showError({
        CONFIG:"El receptor del formulario todavía no está configurado.",
        DATOS:"Revisa tus respuestas o recarga el formulario para actualizar el aviso de privacidad.",
        LIMITE:"Espera unos minutos antes de volver a enviar.",
        ALMACENAMIENTO:"No pudimos confirmar el guardado. Vuelve a intentarlo desde esta pantalla."
      }[result?.code] || "No pudimos confirmar el guardado. Vuelve a intentarlo.",true);
      return;
    }
    try { localStorage.removeItem(STORAGE); } catch (_) {}
    state = null;
    track("formulario_completado",{duracion_seg:payload.duracion_seg});
    if (!demo) {
      location.assign("https://mentoria.juanvotruba.com/gracias.html");
      return;
    }
    chooseScreen("final");
    const firstName = answers.nombre.trim().split(/\s+/)[0];
    const chosen = answers.servicio && answers.servicio !== SERVICES[2] ? "Elegiste " + answers.servicio + ". " : "";
    $("final-title").textContent = demo ? "Prueba local completada" : "¡Listo, " + firstName + "!";
    $("final-note").textContent = demo
      ? "El envío fue simulado. Tus respuestas no se enviaron a Google Sheets, correo ni Kit."
      : chosen + "Recibí tu solicitud. Te confirmo por correo en menos de 24 horas hábiles y coordinamos la fecha de tu sesión. Revisa también la carpeta de spam.";
    $("final-title").focus();
  } catch (_) {
    showError("No pudimos confirmar el guardado. Tus respuestas siguen disponibles para reintentar.",true);
  } finally {
    sending = false;
    for (const el of $("question-form").elements) el.disabled = false;
    $("next-button").textContent = demo ? "Simular envío" : "Enviar solicitud";
    updateNextButton();
  }
}

$("question-form").addEventListener("submit",event=>{
  event.preventDefault();
  if (sending || $("next-button").disabled) return;
  const screens = pageRoute(state.answers);
  const current = currentPage(screens);
  const validate = current.id==="confirmacion" ? screens : [current];
  const invalidPage = validate.find(page=>pageFields(page).some(field=>validation(field,state.answers)));
  if (invalidPage) {
    const field = pageFields(invalidPage).find(f=>validation(f,state.answers));
    if (invalidPage.id!==current.id) {
      state.screen = invalidPage.id;
      render();
    }
    showError((labels[field.id] || field.label) + " " + validation(field,state.answers),true);
    return;
  }
  if (current.id==="confirmacion") void submit();
  else navigate(1);
});
$("back-button").addEventListener("click",()=>navigate(-1));
$("start-button").addEventListener("click",start);
$("restart-button").addEventListener("click",start);
$("resume-button").addEventListener("click",()=>{
  enteredAt = Date.now();
  prune(state.answers);
  render();
});
window.addEventListener("pagehide",()=>{
  if (state && enteredAt) {
    state.time += Math.max(0,Date.now()-enteredAt);
    enteredAt = 0;
    save();
    track("formulario_salida",{paso:pageRoute(state.answers).findIndex(s=>s.id===state.screen)+1});
  }
});
window.addEventListener("pageshow",event=>{
  if (event.persisted && state && !enteredAt) enteredAt = Date.now();
});
$("demo-notice").hidden = !demo;
state = readSaved();
chooseScreen(state ? "resume" : "start");
