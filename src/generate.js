const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');

const pptx = new pptxgen();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Lakshith S. Lokesh';
pptx.subject = 'MSc Data Science research presentation based on Singh (2022)';
pptx.title = 'Key Oracle Security Challenges and Effective Solutions for Ensuring Robust Database Protection';
pptx.company = 'MSc Data Science';
pptx.lang = 'en-IN';
pptx.theme = { headFontFace: 'Aptos', bodyFontFace: 'Aptos', lang: 'en-US' };
pptx.defineSlideMaster({
  title: 'DARK', background: { color: '0A1220' },
  objects: [
    { line: { x: 0.48, y: 7.08, w: 12.37, h: 0, line: { color: '29374A', width: 0.6 } } },
    { text: { text: 'ORACLE DATABASE SECURITY  /  RESEARCH REVIEW', options: { x: 0.5, y: 7.13, w: 8.5, h: 0.18, fontFace: 'Aptos', fontSize: 8, color: '91A0B4', charSpacing: 1.2, margin: 0 } } },
  ],
  slideNumber: { x: 12.25, y: 7.12, color: '91A0B4', fontFace: 'Aptos', fontSize: 8 }
});

const C = { navy:'0A1220', panel:'111C2B', panel2:'162334', line:'2B3C50', cyan:'49D7E5', cyan2:'9AEAF0', amber:'F3B957', white:'F4F7FA', gray:'BBC6D3', muted:'7F90A5', ink:'122033', pale:'F2F6F8', paper:'FAFCFD', red:'DD795F', green:'76C7A4' };
const W=13.333, H=7.5, FONT='Aptos', HEAD='Aptos';
const sh=pptx.ShapeType;
function tx(s,text,x,y,w,h,opt={}) { s.addText(text,{x,y,w,h,fontFace:opt.fontFace||FONT,fontSize:opt.fontSize||16,color:opt.color||C.white,bold:!!opt.bold,breakLine:false,margin:0,fit:'shrink',valign:opt.valign||'mid',align:opt.align||'left',charSpacing:opt.charSpacing||0,transparency:opt.transparency||0,paraSpaceAfterPt:0,...opt}); }
function rect(s,x,y,w,h,fill,line='none',radius=0.12,transparency=0){ s.addShape(radius?sh.roundRect:sh.rect,{x,y,w,h,rectRadius:radius,line:{color:line==='none'?fill:line,width:line==='none'?0:0.8,transparency:line==='none'?100:0},fill:{color:fill,transparency},radius}); }
function line(s,x1,y1,x2,y2,color=C.line,width=1,dash='solid',end='none'){s.addShape(sh.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color,width,dashType:dash,beginArrowType:'none',endArrowType:end}})}
function circle(s,x,y,d,fill,lineColor=fill,lineW=0){s.addShape(sh.ellipse,{x,y,w:d,h:d,fill:{color:fill},line:{color:lineColor,width:lineW}})}
function label(s,text,x,y,w,color=C.cyan){tx(s,text.toUpperCase(),x,y,w,0.2,{fontSize:9,bold:true,color,charSpacing:1.8});}
function title(s,kicker,headline,subtitle='',dark=true){ label(s,kicker,0.65,0.42,10,dark?C.cyan:'087E8B'); tx(s,headline,0.65,0.72,12,0.55,{fontFace:HEAD,fontSize:28,bold:true,color:dark?C.white:C.ink}); if(subtitle) tx(s,subtitle,0.66,1.33,11.9,0.35,{fontSize:12.5,color:dark?C.gray:'59697B'}); }
function note(s,text){s.addNotes(text)}
function addGrid(s,x,y,w,h,step=0.28,color='1A293A'){ for(let a=x;a<x+w;a+=step)line(s,a,y,a,y+h,color,0.25);for(let b=y;b<y+h;b+=step)line(s,x,b,x+w,b,color,0.25); }
function shield(s,cx,cy,scale,stroke=C.cyan,fill=C.navy){
  const points=[[-0.55,-0.52],[0.55,-0.52],[0.5,0.13],[0.28,0.48],[0,0.68],[-0.28,0.48],[-0.5,0.13]];
  const pts=points.map(([x,y])=>({x:cx+x*scale,y:cy+y*scale}));
  // Outlined polygon composed as individual crisp vector segments for editability.
  pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];line(s,p.x,p.y,q.x,q.y,stroke,2.2)});
  line(s,cx-0.19*scale,cy+0.02*scale,cx-0.03*scale,cy+0.18*scale,stroke,2.8);
  line(s,cx-0.03*scale,cy+0.18*scale,cx+0.25*scale,cy-0.13*scale,stroke,2.8);
}
function cylinder(s,x,y,w,h,color=C.cyan){
  s.addShape(sh.rect,{x:x,y:y+h*0.14,w,h:h*0.7,fill:{color:C.panel2},line:{color,width:1.1}});
  s.addShape(sh.ellipse,{x,y,w,h:h*0.28,fill:{color:C.panel2},line:{color,width:1.1}});
  s.addShape(sh.ellipse,{x,y:y+h*0.72,w,h:h*0.28,fill:{color:C.panel2},line:{color,width:1.1}});
  line(s,x+0.08,y+h*0.48,x+w-0.08,y+h*0.48,color,0.7);
}
function source(s,pages,dark=true){ tx(s,`Source: Singh (2022), pp. ${pages}`,0.66,6.83,6.7,0.16,{fontSize:8,color:dark?'8190A3':'6D7B89'}); }

// 1 — editorial cover: protective perimeter around a data core.
{
 const s=pptx.addSlide(); s.background={color:C.navy}; addGrid(s,7.15,0,6.18,7.08,0.3,'152436');
 rect(s,7.52,0.65,5.35,5.85,'0D1928','25384D',0.16);
 // Network traces
 [[7.8,1.3,9,1.3],[9,1.3,10,2],[10,2,11.45,2],[8.1,4.9,9.5,4.9],[9.5,4.9,10,4.3],[10,4.3,11.6,4.3],[11.6,2,11.6,4.3]].forEach(a=>line(s,...a,'2C6070',0.85));
 [[7.8,1.3],[9,1.3],[10,2],[11.45,2],[8.1,4.9],[9.5,4.9],[10,4.3],[11.6,4.3]].forEach(([x,y])=>circle(s,x-0.035,y-0.035,0.07,C.cyan));
 shield(s,10.1,3.17,1.9,C.cyan,C.navy); cylinder(s,9.52,2.73,0.78,0.92,C.cyan2);
 label(s,'Research presentation • November 2022',0.72,0.74,6.3,C.cyan);
 tx(s,'Key Oracle Security\nChallenges and Effective\nSolutions for Ensuring\nRobust Database Protection',0.72,1.2,6.25,2.4,{fontFace:HEAD,fontSize:29,bold:true,color:C.white,valign:'top',breakLine:false});
 tx(s,'Baljeet Singh',0.74,4.01,3.6,0.33,{fontSize:16,bold:true,color:C.cyan2});
 tx(s,'Science, Technology and Development  •  Vol. XI, Issue XI',0.74,4.42,5.9,0.42,{fontSize:12,color:C.gray});
 line(s,0.74,5.1,5.95,5.1,C.line,0.8);
 tx(s,'Lakshith S. Lokesh  /  MSc Data Science',0.74,5.35,5.9,0.3,{fontSize:12,color:C.white});
 tx(s,'A literature survey and technical analysis',0.74,5.75,5.9,0.25,{fontSize:11,color:C.muted});
 tx(s,'01  /  08',11.62,6.62,1.0,0.18,{fontSize:8,color:C.gray,align:'right',charSpacing:1.5});
 note(s,'Introduce the source as Baljeet Singh’s November 2022 literature survey and technical analysis. The presentation summarizes the paper’s threat categories, Oracle controls, recommended practices, and five illustrative scenarios. It does not report a controlled experiment or the results of an implemented system.');
}

// 2 — what is stored, and why attackers target it.
{
 const s=pptx.addSlide('DARK'); title(s,'01 / CONTEXT','Oracle databases protect high-value organisational data','A widely used enterprise RDBMS becomes a valuable target when controls are weak');
 rect(s,0.68,2.02,4.2,3.92,C.panel,'26374A',0.14); label(s,'Sensitive records',0.98,2.36,3,C.amber);
 const records=[['01','Financial','Accounts • transactions'],['02','Personal','Identity • customer data'],['03','Health','Patient records'],['04','Operational','Intellectual property']];
 records.forEach((r,i)=>{let y=2.82+i*0.69;tx(s,r[0],0.99,y,0.38,0.22,{fontSize:9,bold:true,color:C.cyan});tx(s,r[1],1.48,y-0.04,1.3,0.26,{fontSize:14,bold:true});tx(s,r[2],2.75,y-0.02,1.75,0.25,{fontSize:10,color:C.gray})});
 line(s,4.98,3.95,6.56,3.95,C.amber,1.5,'dash','triangle'); tx(s,'exposure\npaths',5.23,3.38,1.1,0.5,{fontSize:10,color:C.amber,align:'center',bold:true});
 rect(s,6.76,2.16,3.16,3.66,'122235','3A6877',0.14); cylinder(s,7.83,2.8,0.98,1.36,C.cyan); tx(s,'ORACLE DATABASE',7.13,4.51,2.42,0.26,{fontSize:12.5,bold:true,color:C.white,align:'center'});
 // perimeter segments
 [0,2,3].forEach(i=>{const a=i*Math.PI/2;let x=8.34+1.35*Math.cos(a),y=3.46+1.39*Math.sin(a);circle(s,x-0.045,y-0.045,0.09,i===2?C.amber:C.cyan)});
 tx(s,'Confidentiality  •  Integrity  •  Availability',6.95,5.95,4.9,0.32,{fontSize:12,color:C.cyan2,bold:true,align:'center'});
 rect(s,10.28,2.04,2.36,3.9,'171F2A','634E32',0.12);label(s,'Why it is targeted',10.56,2.38,1.8,C.amber);
 ['High-value records','Mission-critical use','Cloud / hybrid complexity','Misconfiguration & gaps'].forEach((v,i)=>{circle(s,10.59,2.9+i*0.65,0.08,C.amber);tx(s,v,10.8,2.82+i*0.65,1.55,0.3,{fontSize:10.5,color:C.white})});
 source(s,'305–307'); note(s,'Oracle Database is a relational database platform used in sectors such as banking, healthcare, government, telecommunications, and retail. It stores information that organisations depend on. Confidentiality means preventing unauthorised disclosure, integrity means preserving correct data, and availability means keeping it usable. The paper explains that widespread, mission-critical use and complex cloud or hybrid setups can make Oracle environments attractive targets, especially when maintenance or configuration is weak.');
}

// 3 — research question and problem-to-purpose visual.
{
 const s=pptx.addSlide('DARK'); title(s,'02 / RESEARCH FRAME','The study connects operational weaknesses to data exposure','Purpose: survey Oracle security risks, built-in controls and practical countermeasures');
 const xs=[0.82,4.64,8.46], widths=[3.12,3.12,3.88];
 const boxes=[
  {k:'CONDITIONS',c:C.amber,items:['Misconfiguration','Unpatched systems','Over-privileged accounts','Limited auditing']},
  {k:'RISKS',c:C.red,items:['Unauthorised access','Data exposure','Insider misuse','Service disruption']},
  {k:'PAPER’S FOCUS',c:C.cyan,items:['Review known vulnerabilities','Explain Oracle mechanisms','Recommend layered practices','Identify research gaps']}
 ];
 boxes.forEach((b,j)=>{let x=xs[j],w=widths[j];rect(s,x,2.4,w,3.25,j===2?'10232F':C.panel,j===2?'326875':'2C3B4C',0.12);label(s,b.k,x+0.26,2.7,w-0.5,b.c);b.items.forEach((t,i)=>{circle(s,x+0.28,3.22+i*0.52,0.07,b.c);tx(s,t,x+0.48,3.14+i*0.52,w-0.75,0.3,{fontSize:12,color:C.white})});});
 line(s,4.04,4,4.5,4,C.amber,1.8,'solid','triangle');line(s,7.85,4,8.3,4,C.cyan,1.8,'solid','triangle');
 tx(s,'Literature survey + technical analysis',4.25,5.99,4.85,0.3,{fontSize:12.5,color:C.gray,align:'center',italic:true});
 source(s,'306–309'); note(s,'The paper’s motivation is practical: Oracle offers extensive security features, but those features only help when people configure and maintain them correctly. The author surveys previous literature and analyses security architecture. This is not an experimental implementation. The paper also points to research gaps, including limited real-world work in hybrid and cloud-native settings, human factors, and Oracle-specific predictive detection.');
}

// 4 — radial threat map with seven distinct challenge labels.
{
 const s=pptx.addSlide('DARK'); title(s,'03 / THREAT LANDSCAPE','Seven recurring weaknesses create paths to compromise','The paper links threats to both application code and database operations');
 // Threat map composition: center core and four threat cards around the perimeter.
 const cx=6.65,cy=4.25;
 cylinder(s,cx-0.51,cy-0.54,1.02,1.22,C.cyan);tx(s,'ORACLE',cx-0.56,cy+0.82,1.12,0.22,{fontSize:9.5,bold:true,color:C.cyan2,align:'center',charSpacing:1});
 const items=[
  {x:.78,y:2.12,w:3.18,h:.94,n:'01',t:'SQL injection',d:'Unsafe dynamic queries',c:C.amber},
  {x:4.15,y:2.12,w:3.12,h:.94,n:'02',t:'Privilege escalation',d:'Excessive or flawed grants',c:C.red},
  {x:7.45,y:2.12,w:2.33,h:.94,n:'03',t:'Insider threats',d:'Privileged misuse',c:C.amber},
  {x:10.0,y:2.12,w:2.55,h:.94,n:'04',t:'Data leakage',d:'Unprotected records',c:C.red},
  {x:.95,y:5.28,w:3.14,h:.94,n:'05',t:'Insecure configuration',d:'Defaults • exposed services',c:C.amber},
  {x:4.36,y:5.28,w:3.05,h:.94,n:'06',t:'Inadequate auditing',d:'Activity goes unseen',c:C.cyan},
  {x:7.68,y:5.28,w:4.35,h:.94,n:'07',t:'Unpatched vulnerabilities',d:'Known flaws remain exploitable',c:C.red}
 ];
 items.forEach(it=>{rect(s,it.x,it.y,it.w,it.h,C.panel,'2B3C50',.1);rect(s,it.x,it.y,.055,it.h,it.c,it.c,0);tx(s,it.n,it.x+.18,it.y+.17,.32,.2,{fontSize:9,bold:true,color:it.c});tx(s,it.t,it.x+.55,it.y+.13,it.w-.7,.27,{fontSize:13,bold:true});tx(s,it.d,it.x+.55,it.y+.51,it.w-.7,.2,{fontSize:9.5,color:C.gray});});
 // Non-crossing connectors from cards toward database
 [[3.96,3.06,6.05,3.83],[5.8,3.06,6.4,3.64],[7.7,3.06,7.15,3.64],[10,3.06,7.34,3.83],[4.09,5.28,6.05,4.72],[5.9,5.28,6.4,4.86],[7.68,5.28,7.16,4.86]].forEach(a=>line(s,...a,'486475',0.7,'dash'));
 source(s,'309–313'); note(s,'This slide groups the seven challenge areas described in the paper. SQL injection begins in application handling of user input. Privilege escalation can follow excessive roles or insecure procedures. Configuration problems include default credentials and exposed services. Insider threats, leakage, weak auditing, and unpatched vulnerabilities are operational risks around the database. The map is a teaching diagram that groups the paper’s topics; its connections do not represent measured attack frequency or a ranked severity.');
}

// 5 — mechanisms, clearly represented as Oracle controls.
{
 const s=pptx.addSlide(); s.background={color:C.pale};
 // independent light editorial composition: horizontal stack converging on data.
 label(s,'04 / ORACLE SECURITY ARCHITECTURE',0.65,0.42,10,'087E8B');
 tx(s,'Built-in controls protect identity, access and data',0.65,0.72,12,0.55,{fontFace:HEAD,fontSize:28,bold:true,color:C.ink});
 tx(s,'Oracle mechanisms described by Singh (2022)',0.66,1.33,11.9,0.32,{fontSize:12.5,color:'59697B'});
 // Identity gate -> access policy -> guarded data store, with audit foundation.
 rect(s,.75,2.06,2.08,3.15,'FFFFFF','D6E0E7',.1);label(s,'Identity',1.0,2.38,1.5,'087E8B');circle(s,1.48,2.95,.48,'DDF3F4');tx(s,'ID',1.48,3.08,.48,.18,{fontSize:10,bold:true,color:'087E8B',align:'center'});
 tx(s,'Authentication',.98,3.62,1.65,.27,{fontSize:14,bold:true,color:C.ink,align:'center'});tx(s,'Password • Kerberos\nRADIUS • certificates\nOperating-system auth',.97,4.05,1.66,.86,{fontSize:10.5,color:'59697B',align:'center',valign:'top'});
 rect(s,3.3,2.06,2.25,3.15,'FFFFFF','D6E0E7',.1);label(s,'Authorisation',3.61,2.38,1.6,'087E8B');
 ['RBAC','Fine-Grained Access Control','Virtual Private Database','Oracle Database Vault','Real Application Security'].forEach((v,i)=>{let y=2.86+i*.42;rect(s,3.58,y,1.7,.3,i===3?'FCEBD2':'EAF3F5',i===3?'E3C58F':'D1E4E7',.06);tx(s,v,3.66,y+.04,1.55,.2,{fontSize:i===1||i===2?8:9.5,bold:i===3,color:C.ink,align:'center'});});
 rect(s,6.03,2.06,2.65,3.15,'FFFFFF','D6E0E7',.1);label(s,'Data protection',6.36,2.38,1.85,'087E8B');
 shield(s,7.34,3.42,.72,'087E8B','FFFFFF');tx(s,'Transparent Data\nEncryption (TDE)',6.34,4.03,2,.44,{fontSize:11.5,bold:true,color:C.ink,align:'center'});tx(s,'At rest: TDE protects stored data\nIn transit: Network Encryption\nAlso: Data Redaction',6.22,4.51,2.26,.62,{fontSize:9,color:'59697B',align:'center',valign:'mid'});
 rect(s,9.16,2.06,1.76,3.15,'FFFFFF','D6E0E7',.1);label(s,'Visibility',9.49,2.38,1.2,'087E8B');
 ["Unified Auditing","Fine-Grained Auditing","Audit Vault"].forEach((v,i)=>{let y=3.02+i*.63;circle(s,9.53,y+.07,.12,'0A8E99');tx(s,v,9.74,y,1.02,.34,{fontSize:9.5,bold:true,color:C.ink,valign:'top'});});
 // data repository endpoint
 rect(s,11.35,2.54,1.33,2.18,'0B2530','2B737D',.1);cylinder(s,11.65,2.94,.72,1.05,C.cyan);tx(s,'SENSITIVE\nDATA',11.51,4.22,1.02,.38,{fontSize:10,bold:true,color:C.white,align:'center'});
 line(s,2.84,3.65,3.2,3.65,'087E8B',1.5,'solid','triangle');line(s,5.55,3.65,5.94,3.65,'087E8B',1.5,'solid','triangle');line(s,8.69,3.65,9.07,3.65,'087E8B',1.5,'solid','triangle');line(s,10.95,3.65,11.27,3.65,'087E8B',1.5,'solid','triangle');
 rect(s,.77,5.62,11.9,.65,'E4ECEF','D3DEE2',.06);tx(s,'Oracle mechanisms: identity checks  →  access decisions  →  protected data  →  auditable activity',1.02,5.82,11.35,.22,{fontSize:12,bold:true,color:'33475A',align:'center'});
 source(s,'314–318',false); line(s,.48,7.08,12.85,7.08,'D3DEE2',.6); tx(s,'ORACLE DATABASE SECURITY  /  RESEARCH REVIEW',.5,7.13,8.5,.18,{fontSize:8,color:'6D7B89',charSpacing:1.2});tx(s,'5',12.25,7.12,.2,.18,{fontSize:8,color:'6D7B89',align:'right'}); note(s,'The paper describes several Oracle mechanisms and how they contribute to protection. Authentication checks identity, and Oracle supports password, Kerberos, RADIUS, certificate, and operating-system options. RBAC and fine-grained controls govern what a user can access. Database Vault can restrict privileged users. Transparent Data Encryption (TDE) protects stored data at rest; Network Encryption protects data transmitted between systems. Data Redaction supports masking sensitive values in supported contexts. Unified Auditing, Fine-Grained Auditing, and Audit Vault support visibility. These are platform controls; how administrators configure and operate them is a separate set of best practices.');
}

// 6 — operational workflow, visibly separated from Oracle-specific tools.
{
 const s=pptx.addSlide('DARK'); title(s,'05 / RECOMMENDED PRACTICE','Build protection into the operating cycle','The paper recommends recurring controls around the Oracle mechanisms');
 const steps=[
  ['01','Harden','Change defaults\nDisable unused services',C.amber],
  ['02','Verify identity','Use MFA\nProtect privileged logins',C.cyan],
  ['03','Limit access','Least privilege\nReview roles regularly',C.cyan],
  ['04','Maintain','Scan and patch\nTest updates safely',C.amber],
  ['05','Protect recovery','Encrypt backups\nTest restore procedures',C.cyan],
  ['06','Monitor','Alert on unusual\nactivity and changes',C.cyan]
 ];
 const x0=.75,gap=.18,w=1.88;
 steps.forEach((a,i)=>{let x=x0+i*(w+gap), y=2.48;rect(s,x,y,w,2.62,i%2?C.panel:C.panel2,'2B3C50',.11);circle(s,x+.2,y+.22,.34,a[3]);tx(s,a[0],x+.2,y+.29,.34,.15,{fontSize:8,bold:true,color:C.navy,align:'center'});tx(s,a[1],x+.2,y+.84,w-.38,.32,{fontSize:15,bold:true,color:C.white});line(s,x+.2,y+1.31,x+w-.2,y+1.31,a[3],1.1);tx(s,a[2],x+.2,y+1.54,w-.35,.7,{fontSize:11,color:C.gray,valign:'top'});if(i<steps.length-1)line(s,x+w,y+1.33,x+w+gap-.03,y+1.33,C.cyan,1.2,'solid','triangle');});
 rect(s,.78,5.62,11.8,.58,'102431','275365',.08);tx(s,'Operational practices',1.02,5.82,2.1,.2,{fontSize:11,bold:true,color:C.cyan});tx(s,'Secure configuration  /  MFA  /  least privilege  /  patching  /  recovery  /  monitoring',3.15,5.8,8.9,.24,{fontSize:11,color:C.white,align:'center'});
 source(s,'318–321'); note(s,'The paper recommends a continuous operating cycle, rather than a one-time setup. First harden the instance, then strengthen login protection and keep access narrow. Patch management must be regular, with scanning and testing to reduce the chance of leaving known flaws exposed. Backups need encryption and restricted access, and recovery procedures should be tested. Finally, monitoring and alerts help teams respond to suspicious activity. These are recommended practices, distinct from product mechanisms such as TDE or Database Vault.');
}

// 7 — five anonymised case-study scenarios, compact rows.
{
 const s=pptx.addSlide(); s.background={color:'0C1523'}; title(s,'06 / CASE STUDIES','Five scenarios pair a database risk with a response','Illustrative, unnamed scenarios reported in the paper; not verified named organisations');
 const cases=[
  ['FINANCIAL','SQL injection exposed account data','Bind variables • secure coding • WAF • fine-grained audit',C.amber],
 ['HEALTHCARE','Privileged insider accessed patient records','Database Vault • separation of duties • Audit Vault • behavioral analytics',C.cyan],
  ['E-COMMERCE','Low-level account escalated to admin','Review roles • OLS / VPD • FGA • Critical Patch Updates',C.red],
  ['GOVERNMENT','Defaults and exposed Listener enabled access','Harden settings • restrict trusted IPs • Unified Audit Trail',C.amber],
  ['RETAIL','Unencrypted backup exposed card data','Encrypt backups • restrict access • Data Redaction • audit',C.cyan]
 ];
 cases.forEach((a,i)=>{let y=2.01+i*.86;rect(s,.75,y,11.87,.68,i%2?'111D2B':'142131','2B3B4D',.07);rect(s,.75,y,.07,.68,a[3],a[3],0);tx(s,a[0],.98,y+.22,1.25,.18,{fontSize:9,bold:true,color:a[3],charSpacing:1.1});tx(s,a[1],2.32,y+.14,3.95,.36,{fontSize:11,bold:true,color:C.white});line(s,6.43,y+.12,6.43,y+.56,'344759',.7);tx(s,'RESPONSE',6.67,y+.21,1.0,.16,{fontSize:8,bold:true,color:C.muted,charSpacing:1});tx(s,a[2],7.55,y+.12,4.75,.39,{fontSize:10,color:C.gray});});
 source(s,'322–325'); note(s,'The paper presents five real-world scenarios without naming organisations. A financial institution addresses SQL injection with secure coding, bind variables, a web application firewall, and auditing. A healthcare provider uses Database Vault, separation of duties, and monitoring after insider misuse. An e-commerce site reviews roles, adds Label Security and VPD, enables fine-grained auditing, and patches. A government agency hardens defaults and restricts Listener access. A retailer secures backups through encryption, access control, redaction, and monitoring. These are scenarios as presented in the paper, not independently verified case records.');
}

// 8 — conclusion, future directions, complete paper citation.
{
 const s=pptx.addSlide('DARK'); title(s,'07 / CONCLUSION','Layered controls work when they are maintained','The paper’s central point: tools, operational discipline and visibility must reinforce one another');
 rect(s,.74,2.05,5.05,3.18,'122334','2A4558',.12);label(s,'Core conclusion',1.04,2.38,3,C.cyan);
 tx(s,'No single feature\nsecures a database.',1.03,2.83,4.5,.9,{fontFace:HEAD,fontSize:24,bold:true,color:C.white,valign:'top'});
 tx(s,'Combine access control, encryption, timely patching, secure configuration and monitoring.',1.05,4.04,4.34,.75,{fontSize:13,color:C.gray,valign:'top'});
 rect(s,6.12,2.05,6.48,1.63,C.panel,'2D4053',.1);label(s,'Future research directions in the paper',6.42,2.34,5,C.amber);
 tx(s,'AI / ML anomaly detection     •     Blockchain audit trails\nAutomated patch deployment     •     Cloud and hybrid protections',6.42,2.82,5.7,.63,{fontSize:12.5,color:C.white,valign:'top'});
 rect(s,6.12,3.94,6.48,1.62,C.panel,'2D4053',.1);label(s,'Primary source',6.42,4.2,2,C.cyan);
 tx(s,'Singh, Baljeet. “Key Oracle Security Challenges and Effective Solutions for Ensuring Robust Database Protection.” Science, Technology and Development, Vol. XI, Issue XI, November 2022, pp. 305–328. ISSN 0950-0707.',6.42,4.62,5.7,.69,{fontSize:10.5,color:C.white,valign:'top'});
 tx(s,'Thank You – Questions?',.78,5.91,5.05,.39,{fontFace:HEAD,fontSize:20,bold:true,color:C.cyan2});
 source(s,'305–328'); note(s,'To conclude, the paper treats Oracle security as a layered responsibility. Built-in controls can protect identity, access, data, and audit trails, but configuration, patching, and monitoring determine whether those controls work as intended. The paper’s future directions include machine learning for anomaly detection, blockchain-based audit trails, automated patch management, and stronger cloud and hybrid protections. The source is a literature survey and technical analysis published in November 2022.');
}

const out=path.resolve(__dirname,'../output/oracle-database-security.pptx');
fs.mkdirSync(path.dirname(out),{recursive:true});
(async()=>{
  await pptx.writeFile({fileName:out});
  // PptxGenJS can leave content-type overrides for unmaterialized duplicate masters.
  // Remove only those dangling overrides so strict OOXML package checks pass.
  const JSZip=require('jszip');
  const zip=await JSZip.loadAsync(fs.readFileSync(out));
  const contentTypes=await zip.file('[Content_Types].xml').async('string');
  const cleaned=contentTypes.replace(/<Override PartName="([^"]+)" ContentType="application\/vnd\.openxmlformats-officedocument\.presentationml\.slideMaster\+xml"\/>/g,(tag,part)=>zip.file(part.slice(1))?tag:'');
  zip.file('[Content_Types].xml',cleaned);
  await fs.promises.writeFile(out,await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE'}));
})();
