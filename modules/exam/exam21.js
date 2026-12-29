/* Leren.be — final exam A2.1 (the nine A2 topics). Copy for the shared exam engine; texts and tasks are in exam21-data.js.
 * Loaded when the exam is opened (app.js: EXAM21_JS), not with the first screen. */
(function(){
"use strict";
if(!window.LerenExam||!window.EXAM21_DATA||!window.EXAM12)return;
const S=window.EXAM12.copy; // the shared buttons and messages of the A1.2 exam
const PARTS={lezen:["📖","Lezen"],luisteren:["🎧","Luisteren"],schrijven:["✍️","Schrijven"],spreken:["🗣️","Spreken"],woorden:["📚","Woordenschat"],grammatica:["🧩","Grammatica"],proef:["🏁","Proefexamen"]};
const parts=d=>Object.fromEntries(Object.entries(PARTS).map(([k,[i,t]],n)=>[k,[i,t,d[n]]]));
const T={
 uk:{...S.uk,title:"🎓 Фінальний іспит A2.1",sub:"Перевір 9 тем A2 як на іспиті NT2: читання, аудіювання, письмо, говоріння, слова й граматика.",
  parts:parts(["Договір, лист власника, лікарня, курс, новини, магазин","Керівник, житло, муніципалітет, школа, банк, погода","6 повідомлень і 2 анкети","6 тем: питання + твоя відповідь","Слова 9 тем A2 (25 випадкових за раз)","Imperfectum, підрядні речення, om … te, zich, die/dat, пасив","Пробний іспит: читання, аудіювання, слова й граматика"])},
 en:{...S.en,title:"🎓 Final exam A2.1",sub:"Check the 9 A2 topics like an NT2 exam: reading, listening, writing, speaking, words and grammar.",
  parts:parts(["Contract, landlord’s letter, hospital, course, news, shop","Manager, housing, town hall, school, bank, weather","6 messages and 2 forms","6 topics: questions + your answer","Words of the 9 A2 topics (25 at a time)","Imperfect, subordinate clauses, om … te, zich, die/dat, passive","Mock exam: reading, listening, words and grammar"])},
 fr:{...S.fr,title:"🎓 Examen final A2.1",sub:"Vérifie les 9 thèmes A2 comme à un examen NT2 : lecture, écoute, écrit, oral, vocabulaire et grammaire.",
  parts:parts(["Contrat, lettre du propriétaire, hôpital, cours, actualités, magasin","Responsable, logement, commune, école, banque, météo","6 messages et 2 formulaires","6 thèmes : questions + ta réponse","Les mots des 9 thèmes A2 (25 à la fois)","Imparfait, subordonnées, om … te, zich, die/dat, passif","Examen blanc : lecture, écoute, vocabulaire et grammaire"])},
 ar:{...S.ar,title:"🎓 الامتحان النهائي A2.1",sub:"راجع مواضيع A2 التسعة كما في امتحان NT2: القراءة والاستماع والكتابة والتحدث والمفردات والقواعد.",
  parts:parts(["عقد، رسالة المالك، المستشفى، دورة، أخبار، متجر","المدير، السكن، البلدية، المدرسة، البنك، الطقس","6 رسائل واستمارتان","6 مواضيع: أسئلة + جوابك","كلمات مواضيع A2 التسعة (25 في كل مرة)","الماضي البسيط، الجمل الفرعية، om … te، ‏zich، ‏die/dat، المبني للمجهول","امتحان تجريبي: القراءة والاستماع والمفردات والقواعد"])}
};
const tabs=()=>{try{const a2=LerenCurriculum.a2Ids;return LerenCurriculum.advanced.filter(c=>a2.includes(c[0])).flatMap(c=>c[2])}catch(e){return []}};
// focus: the server gives a long text the same room as in the A1.2 exam; the level goes with every request.
window.EXAM21=LerenExam.make({KEY:"leren_exam21",T,...window.EXAM21_DATA,wordTabs:tabs(),focus:"exam12",from:"EXAM21",examName:"examen A2.1",ai:null,proefGram:6,min:5});
})();
