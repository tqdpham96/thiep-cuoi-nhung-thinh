// Ngôn ngữ của thiệp. Bản gốc trong index.html là tiếng Việt; mỗi dòng dưới đây: câu gốc: [Anh, Đức, Pháp, Hàn].
// Muốn sửa câu dịch chỉ cần sửa ở đây. Sửa câu tiếng Việt trong index.html hay app.js thì sửa cả câu gốc bên trái cho khớp.
// Thêm chữ tiếng Hàn mới thì chạy lại tools/phong-chu.py để phông có đủ chữ.
const CHU={
// bìa
'Trân trọng kính mời':['You are warmly invited','Herzliche Einladung','Vous êtes cordialement invités','소중한 분을 초대합니다'],
'Mở thiệp':['Open invitation','Einladung öffnen','Ouvrir l’invitation','초대장 열기'],
// hai người
'Chú rể':['Groom','Bräutigam','Le marié','신랑'],
'Cô dâu':['Bride','Braut','La mariée','신부'],
'Từ hai người thương nhau,':['Two people in love,','Aus zwei Liebenden','Deux êtres qui s’aiment,','서로 사랑해 온 두 사람이'],
'nay sắp thành một gia đình':['soon to be one family','wird bald eine Familie','bientôt une seule famille','이제 한 가족이 됩니다'],
// lời mời
'Nhà gái':['Bride’s parents','Eltern der Braut','Parents de la mariée','신부 측'],
'Nhà trai':['Groom’s parents','Eltern des Bräutigams','Parents du marié','신랑 측'],
'Ông Trần Vĩnh Phú':['Mr. Trần Vĩnh Phú','Herr Trần Vĩnh Phú','M. Trần Vĩnh Phú','부 Trần Vĩnh Phú'],
'Bà Trịnh Phương Duyên':['Mrs. Trịnh Phương Duyên','Frau Trịnh Phương Duyên','Mme Trịnh Phương Duyên','모 Trịnh Phương Duyên'],
'Ông Phạm Quý Hưng':['Mr. Phạm Quý Hưng','Herr Phạm Quý Hưng','M. Phạm Quý Hưng','부 Phạm Quý Hưng'],
'Bà Vũ Thị Thanh Trà':['Mrs. Vũ Thị Thanh Trà','Frau Vũ Thị Thanh Trà','Mme Vũ Thị Thanh Trà','모 Vũ Thị Thanh Trà'],
'Kính mời đến chung vui':['Together with our families,','Gemeinsam mit unseren Familien','Nos deux familles ont la joie','두 집안이 함께하는 기쁜 날,'],
'cùng hai gia đình chúng mình':['we invite you to celebrate with us','laden wir euch herzlich ein','de vous inviter à la fête','귀한 걸음으로 축하해 주세요'],
'cùng hai con chúng tớ':['we invite you to celebrate with us','laden wir euch herzlich ein','de vous inviter à la fête','귀한 걸음으로 축하해 주세요'],
'11:00, Thứ Bảy':['Saturday, 11:00 AM','Samstag, 11:00 Uhr','Samedi, 11 h 00','오전 11시'],
'Tháng 1':['January','Januar','Janvier','2027년 1월'],
'Năm 2027':['2027','2027','2027','토요일'],
'( Tức ngày 16 tháng 12 năm Bính Ngọ )':['( 16th day of the 12th lunar month )','( 16. Tag des 12. Mondmonats )','( 16e jour du 12e mois lunaire )','( 음력 병오년 12월 16일 )'],
'Hẹn gặp tại':['Join us at','Wir feiern hier','Rendez-vous à','예식 장소'],
'Sảnh Wonder, tầng 2':['Wonder Hall, 2nd floor','Wonder-Saal, Ebene 2','Salle Wonder, niveau 2','2층 원더(Wonder) 홀'],
'Chỉ đường':['Get directions','Anfahrt','Itinéraire','길 찾기'],
'Xác nhận tham dự':['Kindly RSVP','Rückmeldung','Votre réponse','참석 여부 알리기'],
// lịch
'Cùng chúng mình đếm ngược':['Counting down with us','Wir zählen die Tage','Comptez avec nous les jours','한 지붕 아래 함께할 그날을'],
'đến ngày chung một mái nhà':['to the day we share one home','bis zu unserem gemeinsamen Leben','jusqu’à notre nouvelle vie à deux','손꼽아 기다리고 있어요'],
'ngày':['days','Tage','jours','일'],'giờ':['hours','Std.','heures','시간'],'phút':['minutes','Min.','min','분'],'giây':['seconds','Sek.','sec','초'],
// lịch trình
'Lịch trình ngày cưới':['Our wedding day','Unser Hochzeitstag','Le programme du jour','결혼식 일정'],
'Lễ ăn hỏi':['Engagement ceremony','Verlobungszeremonie','Les fiançailles','전통 약혼식'],
'tại nhà gái':['at the bride’s home','im Haus der Braut','chez la mariée','신부 댁에서'],
'Lễ xin dâu':['Procession to','Die Braut wird','Le cortège vient','신부를 맞이하는'],
'và rước dâu':['bring the bride home','feierlich abgeholt','chercher la mariée','혼례 행렬'],
'Hân hoan':['Welcoming','Empfang','Accueil','반가운'],
'đón khách':['our guests','unserer Gäste','de nos invités','하객 맞이'],
'Cử hành':['The wedding','Feierliche','Cérémonie','결혼식'],
'lễ thành hôn':['ceremony','Trauung','de mariage','예식 거행'],
'Khai tiệc':['Wedding banquet','Festessen','Repas de noces','피로연과'],
'và chúc mừng':['and toasts','und Glückwünsche','et félicitations','축하의 시간'],
// xác nhận tham dự
'Được đón mọi người đến chung vui là niềm hạnh phúc của hai gia đình. Mong mọi người dành chút thời gian xác nhận, để chúng mình chuẩn bị chỗ ngồi và tiếp đón thật chu đáo.':[
 'Having you with us would mean the world to both our families. Please take a moment to let us know, so we can save you a seat and give you a proper welcome.',
 'Es ist eine große Freude für unsere beiden Familien, mit euch zu feiern. Bitte gebt uns kurz Bescheid, damit wir eure Plätze vorbereiten und euch herzlich empfangen können.',
 'Vous avoir à nos côtés serait un grand bonheur pour nos deux familles. Merci de prendre un instant pour nous répondre, afin que nous puissions préparer votre place et bien vous accueillir.',
 '함께해 주시면 두 집안에 더없는 기쁨이 되겠습니다. 정성껏 자리를 준비하고 모실 수 있도록 잠시 시간을 내어 참석 여부를 알려 주세요.'],
'Trân quý, Nhung & Thịnh':['With love, Nhung & Thịnh','In Liebe, Nhung & Thịnh','Avec toute notre affection, Nhung & Thịnh','감사한 마음을 담아, Nhung & Thịnh'],
'Họ và tên':['Full name','Vor- und Nachname','Nom et prénom','성함'],
'Đến chung vui cùng chúng mình nhé?':['Will you celebrate with us?','Feiert ihr mit uns?','Serez-vous des nôtres ?','함께해 주시겠어요?'],
'Nhất định sẽ đến':['Yes, I’ll be there','Ja, ich komme gern','Oui, avec joie','네, 꼭 참석할게요'],
'Tiếc quá, xin hẹn dịp khác':['Sorry, I can’t make it','Leider kann ich nicht','Hélas, je ne pourrai pas','아쉽지만 참석이 어려워요'],
'Nhà mình đi mấy người ạ?':['How many of you are coming?','Mit wie vielen Personen kommt ihr?','Combien serez-vous ?','모두 몇 분이 오시나요?'],
'1 người':['1 guest','1 Gast','1 pers.','1명'],'2 người':['2 guests','2 Gäste','2 pers.','2명'],'3 người':['3 guests','3 Gäste','3 pers.','3명'],'4 người':['4 guests','4 Gäste','4 pers.','4명'],
'Là khách quý của':['You are a guest of the','Ihr seid eingeladen von','Vous êtes invité par','어느 분의 하객이신가요?'],
'Đôi lời gửi đến cô dâu chú rể':['A note for the bride and groom','Ein paar Worte an das Brautpaar','Un petit mot pour les mariés','신랑 신부에게 한마디'],
'Một lời chúc, một lời dặn dò…':['A wish, a word of advice…','Ein Wunsch, ein guter Rat…','Un souhait, un conseil…','축하나 덕담을 남겨 주세요…'],
'Gửi xác nhận':['Send','Absenden','Envoyer','보내기'],
'Tiếc quá, lời nhắn chưa gửi đi được. Nhờ mọi người bấm gửi lại lần nữa, hoặc nhắn trực tiếp cho cô dâu chú rể nhé.':[
 'Sorry, your reply could not be sent. Please try again, or message the bride or groom directly.',
 'Leider konnte eure Antwort nicht gesendet werden. Bitte versucht es noch einmal oder schreibt dem Brautpaar direkt.',
 'Désolés, votre réponse n’a pas pu être envoyée. Merci de réessayer ou d’écrire directement aux mariés.',
 '죄송합니다. 전송되지 않았어요. 다시 한번 눌러 주시거나 신랑 신부에게 직접 연락해 주세요.'],
'Chúng mình đã nhận được lời nhắn rồi ạ.':['We have received your reply.','Eure Antwort ist bei uns angekommen.','Nous avons bien reçu votre réponse.','보내 주신 답장을 잘 받았습니다.'],
'Cảm ơn mọi người đã dành tình cảm cho ngày vui của hai đứa.':['Thank you for being part of our happy day.','Danke, dass ihr an unserem Glück teilhabt.','Merci de partager notre bonheur.','저희의 기쁜 날에 마음을 전해 주셔서 감사합니다.'],
// hộp mừng cưới
'Hộp mừng cưới':['Wedding gift','Hochzeitsgeschenk','Cadeau de mariage','마음 전하실 곳'],
'Có mọi người chung vui đã là món quà quý nhất với chúng mình rồi. Nếu ở xa chưa về được mà vẫn muốn gửi lời chúc phúc, mọi người có thể gửi qua phong bì dưới đây nhé.':[
 'Celebrating with you is the greatest gift of all. If you are far away and would still like to send your blessings, you can do so through the envelopes below.',
 'Mit euch zu feiern ist das schönste Geschenk. Wer weit weg ist und uns trotzdem etwas schenken möchte, kann das über die Umschläge hier tun.',
 'Votre présence est le plus beau des cadeaux. Si vous êtes loin et souhaitez tout de même nous faire un geste, vous pouvez utiliser les enveloppes ci-dessous.',
 '함께해 주시는 것만으로도 가장 큰 선물입니다. 멀리 계셔서 참석이 어려우신 분은 아래 봉투로 축하의 마음을 전하실 수 있습니다.'],
'Chạm vào phong bì để xem mã QR':['Tap an envelope to see the QR code','Umschlag antippen, um den QR-Code zu sehen','Touchez une enveloppe pour voir le code QR','봉투를 누르면 QR 코드가 보여요'],
'Mừng cưới':['Wedding gift','Hochzeitsgeschenk','Cadeau de mariage','축하의 마음'],
'Mừng cưới chú rể':['Gift for the groom','Geschenk für den Bräutigam','Cadeau pour le marié','신랑에게 마음 전하기'],'Mừng cưới cô dâu':['Gift for the bride','Geschenk für die Braut','Cadeau pour la mariée','신부에게 마음 전하기'],
'Mã QR chuyển khoản':['Bank transfer QR code','QR-Code für die Überweisung','Code QR pour le virement','계좌 이체 QR 코드'],
'Tên ngân hàng':['Bank name','Name der Bank','Nom de la banque','은행명'],'Mẫu':['Sample','Muster','Exemple','견본'],
'Sao chép số tài khoản':['Copy account number','Kontonummer kopieren','Copier le numéro de compte','계좌번호 복사'],'Đã sao chép':['Copied','Kopiert','Copié','복사했어요'],
'Nhấn giữ số tài khoản để chép':['Press and hold the number to copy','Nummer gedrückt halten zum Kopieren','Appuyez longuement sur le numéro','번호를 길게 눌러 복사해 주세요'],
'Lưu ảnh QR':['Save QR image','QR-Bild speichern','Enregistrer le QR','QR 이미지 저장'],
// trang cuối
'Hẹn gặp trong ngày vui':['See you on our big day','Bis zu unserem großen Tag','À très bientôt','기쁜 날에 만나요'],
// mô tả cho trình đọc màn hình
'Ngôn ngữ':['Language','Sprache','Langue','언어'],
'Đóng':['Close','Schließen','Fermer','닫기'],'Cảm ơn':['Thank you','Danke','Merci','감사합니다'],'Xem ảnh':['View photo','Foto ansehen','Voir la photo','사진 보기'],
'Bật hoặc tắt nhạc':['Turn music on or off','Musik ein- oder ausschalten','Activer ou couper la musique','음악 켜기 또는 끄기'],
'Tạm dừng chuyển động':['Pause animations','Animationen anhalten','Mettre les animations en pause','움직임 멈추기'],'Chạy chuyển động':['Play animations','Animationen abspielen','Relancer les animations','움직임 재생'],
'Ảnh trước':['Previous photo','Vorheriges Foto','Photo précédente','이전 사진'],'Ảnh sau':['Next photo','Nächstes Foto','Photo suivante','다음 사진'],
'Tạm dừng chuyển ảnh':['Pause slideshow','Diashow anhalten','Mettre le diaporama en pause','사진 넘김 멈추기'],'Tiếp tục chuyển ảnh':['Resume slideshow','Diashow fortsetzen','Reprendre le diaporama','사진 넘김 계속'],
'Album ảnh cưới, dùng phím mũi tên để chuyển ảnh, Enter để phóng to':['Wedding album, use the arrow keys to change photos and Enter to enlarge','Hochzeitsalbum, mit den Pfeiltasten blättern, mit Enter vergrößern','Album de mariage, flèches pour changer de photo, Entrée pour agrandir','웨딩 앨범, 화살표 키로 사진을 넘기고 Enter 키로 크게 보기'],
'Lịch tháng 1 năm 2027, ngày cưới là thứ Bảy 23':['January 2027 calendar, the wedding is on Saturday the 23rd','Kalender Januar 2027, die Hochzeit ist am Samstag, dem 23.','Calendrier de janvier 2027, le mariage a lieu le samedi 23','2027년 1월 달력, 결혼식은 23일 토요일'],
};
const NN=(()=>{
const MA=['vi','en','de','fr','ko'],TEN=['Tiếng Việt','English','Deutsch','Français','한국어'],goc=new Map(),el=document.documentElement;let ma='vi';
const dich=s=>ma==='vi'?s:CHU[s]?.[MA.indexOf(ma)-1]??s;
// ghi nhớ câu tiếng Việt gốc của từng chỗ chữ, để đổi qua lại bao nhiêu lần cũng đúng
const quet=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const s=n.data.trim();if(!goc.has(n)&&CHU[s])goc.set(n,s)}
 for(const a of['aria-label','alt','placeholder'])document.querySelectorAll(`[${a}]`).forEach(e=>{const s=e.getAttribute(a);if(!CHU[s])return;const m=goc.get(e)||{};m[a]??=s;goc.set(e,m)})};
const nhan=(e,s)=>{const m=goc.get(e)||{};m['aria-label']=s;goc.set(e,m);e.setAttribute('aria-label',dich(s))};
// đặt chữ cho một ô từ mã lệnh: nhớ câu gốc rồi hiện theo ngôn ngữ đang chọn
const chu=(e,s)=>{let n=e.firstChild;if(!n||n.nodeType!==3){n=new Text;e.replaceChildren(n)}goc.set(n,s);n.data=dich(s)};
const ghi=m=>{ma=m;el.lang=m;goc.forEach((s,n)=>{if(n.nodeType===3)n.data=dich(s);else for(const a in s)n.setAttribute(a,dich(s[a]))})};
// nút tròn phía trên nút nhạc và bảng chọn
const nut=document.getElementById('nn'),bang=document.getElementById('bang');
bang.innerHTML=MA.map((m,i)=>`<button type="button" role="menuitemradio" lang="${m}" data-m="${m}" tabindex="-1">${TEN[i]}</button>`).join('');
const muc=[...bang.children],ve=()=>{nut.firstElementChild.textContent=ma.toUpperCase();muc.forEach(b=>b.setAttribute('aria-checked',b.dataset.m===ma))};
const dong=v=>{if(bang.hidden)return;bang.hidden=true;nut.setAttribute('aria-expanded',false);if(v)nut.focus({preventScroll:true})};
const mo=()=>{bang.hidden=false;nut.setAttribute('aria-expanded',true);muc[MA.indexOf(ma)].focus({preventScroll:true})};
nut.onclick=()=>bang.hidden?mo():dong();
bang.onclick=e=>{const m=e.target.closest('button')?.dataset.m;if(m){dong(true);doi(m)}};
bang.onkeydown=e=>{const i=muc.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();muc[(i+d+muc.length)%muc.length].focus()}else if(e.key==='Escape')dong(true);else if(e.key==='Tab')dong()};
addEventListener('pointerdown',e=>{if(!e.target.closest('#bang,#nn'))dong()});
// đổi chữ mà giữ nguyên chỗ khách đang đọc, chữ mới hiện dần
const doi=m=>{if(m===ma)return;const neo=[...document.querySelectorAll('.paper p,.paper h2,.paper fieldset,.pb,#al,#tl li')].find(e=>e.getBoundingClientRect().bottom>innerHeight*.35),y=neo?.getBoundingClientRect().top;
 ghi(m);ve();try{localStorage.setItem('nn',m)}catch{}
 if(neo){const d=neo.getBoundingClientRect().top-y;if(Math.abs(d)>1)scrollBy({top:d,behavior:'instant'})}
 const da=new Set();goc.forEach((s,n)=>{const p=n.nodeType===3&&n.parentElement;if(!p||da.has(p)||p.closest('.js .r:not(.in),dialog'))return;da.add(p);p.animate?.([{opacity:0},{opacity:1}],{duration:700,easing:'ease-out'})})};
// mặc định tiếng Việt; khách đã chọn thì lần sau giữ lựa chọn đó; link có ?lang=en, de, fr, ko mở thẳng ngôn ngữ đó
const chay=()=>{quet();let m=new URLSearchParams(location.search).get('lang');if(!MA.includes(m))try{m=localStorage.getItem('nn')}catch{m=null}if(m!=='vi'&&MA.includes(m))ghi(m);ve()};
return{nhan,chu,chay}})();
