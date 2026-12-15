// Un tablero por área. "embed" = el src del código de inserción de OneDrive (Insertar > Generar).
// "abrir" = enlace normal para abrir el libro en Excel para la web (opcional).
const TABLEROS=[
 {id:'restricciones',nombre:'Restricciones médicas',detalle:'Casos, tipos de restricción y seguimiento',color:'#e6261f',embed:'',abrir:''},
 {id:'ausentismo',nombre:'Ausentismo',detalle:'Días perdidos, causas y tendencia',color:'#0a5cff',embed:'',abrir:''},
 {id:'incidentes',nombre:'Incidentes y accidentes',detalle:'Casos abiertos, cierre y causas',color:'#ffb400',embed:'',abrir:''},
 {id:'vulnerables',nombre:'Población vulnerable',detalle:'Grupos de riesgo y controles',color:'#00a05a',embed:'',abrir:''},
 {id:'medicacion',nombre:'Inventario de medicación',detalle:'Stock, consumos y vencimientos',color:'#8f5cff',embed:'',abrir:''},
 {id:'insumos',nombre:'Seguimiento de insumos',detalle:'Entregas y existencias',color:'#00a3c4',embed:'',abrir:''},
 {id:'oxigeno',nombre:'Oxígeno portátil',detalle:'Verificación quincenal',color:'#ff6a3d',embed:'',abrir:''}
];
