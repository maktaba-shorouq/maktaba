const C='maktaba-v8';
const P='maktaba-';
const ASSETS=['./','./files/3-mahamat-tahlil-wahda5-g7-maktaba.pdf','./files/4-mahamat-tahlil-wahda5-g7-maktaba.docx','./files/1-qadaya-colored-qa-summary-2026-12-01.pdf','./files/2-qadaya-colored-qa-summary-2026-12-01.docx','./files/1-12-qadaya-lecture-summary-2026-12-01.pdf','./files/1-qadaya-lecture-detailed-2026-12-01.pdf','./files/2-qadaya-lecture-detailed-2026-12-01.docx','./files/2-13-qadaya-lecture-summary-2026-12-01.docx','./index.html','./followup.html','./1-apps.html','./files/1-exam-analysis-program-v2.xlsx','./files/2-exam-analysis-program-v2-preview.pdf','./files/3-exam-analysis-program-10q-nablus-rtl.xlsx','./files/4-exam-analysis-results-preview-rtl.pdf','./files/1-exam-analysis-program-10q-nablus.xlsx','./files/2-exam-analysis-program-10q-nablus-preview.pdf','./files/1-exam-analysis-program-10q.xlsx','./files/2-exam-analysis-program-10q-preview.pdf','./files/1-weekly-schedule-tasks-program.xlsx','./files/2-weekly-schedule-tasks-preview.pdf','./files/3-smart-gradebook.xlsx','./files/4-smart-gradebook-preview.pdf','./files/1-smart-gradebook-v2.xlsx','./files/2-smart-gradebook-v2-preview.pdf','./files/5-question-bank-blank.xlsx','./files/6-question-bank-sample.xlsx','./files/7-sample-exam-from-bank.docx','./files/8-sample-exam-from-bank.pdf','./files/9-sample-exam-model-answer.pdf','./files/1-homework-tracker.xlsx','./files/2-homework-tracker-preview.pdf','./files/3-master-deadlines-planner.xlsx','./files/4-master-deadlines-planner-preview.pdf','./manifest.json','./icon.svg','./files/maktaba-offline-guide.html','./lessons/rajaal-fil-shams.html','./lessons/rajaal-fil-shams-old.html','./lessons/sanaoud.html','./lessons/sanaoud-v2.html','./lessons/sanaoud-shamil.html'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k.indexOf(P)===0&&k!==C;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 if(e.request.method!=='GET')return;
 var url=new URL(e.request.url);
 if(/\.(mp4|webm|mov)(\?|$)/i.test(url.pathname))return;
 e.respondWith(fetch(e.request).then(function(resp){
  if(resp&&(resp.status===200||resp.type==='opaque')){var cp=resp.clone();caches.open(C).then(function(c){c.put(e.request,cp);});}
  return resp;
 }).catch(function(){return caches.match(e.request);}));
});
