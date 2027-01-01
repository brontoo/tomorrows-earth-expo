const badges=[
 ['Mangrove Guardian','حارسة القرم'],['Energy Hero','بطلة الطاقة'],
 ['Recycling Champion','بطلة إعادة التدوير'],['Ecosystem Explorer','مستكشفة النظم البيئية'],
 ['Ocean Protector','حامية المحيط'],['Mountain Rescuer','منقذة الجبال'],['Future City Planner','مخططة مدينة المستقبل']
];
const rewards=[
 ['Life in the mangroves','الحياة بين أشجار القرم','Less soil washes into the inlet. Clearer water lets more sunlight reach the seagrass that green turtles feed on.','تقلّ التربة المنجرفة إلى القناة، فتزداد المياه صفاءً ويصل مزيد من الضوء إلى الأعشاب البحرية التي تتغذّى عليها السلاحف الخضراء.'],
 ['A smarter skyline','أضواء أذكى','Empty offices go dark. Workspaces still in use stay lit, and the building uses less electricity.','تنطفئ أنوار المكاتب الخالية وتبقى أماكن العمل المشغولة مضاءة، فينخفض استهلاك الكهرباء.'],
 ['From bottle to fabric','من زجاجة إلى قماش','The clean plastic you sorted can become flakes, then yarn. A loom weaves that yarn into fabric.','يمكن تحويل البلاستيك النظيف الذي فرزتِه إلى رقائق ثم إلى خيوط ينسجها النول لتصبح قماشاً.'],
 ['The valley blooms','الوادي يزهر','Native flowers provide nectar. As bees and butterflies move between blooms, they carry pollen that helps new seeds form.','توفّر الأزهار المحلية الرحيق. وينقل النحل والفراشات حبوب اللقاح بين الأزهار، فتتكوّن بذور جديدة.'],
 ['Life returns to the reef','تعود الحياة إلى الشعاب','Over time, young oysters attach to firm surfaces. The spaces between shells shelter small fish.','مع الوقت، يلتصق المحار الصغير بالأسطح الصلبة. وتجد الأسماك الصغيرة مأوى بين الأصداف.'],
 ['Safe above the wadi','بأمان فوق الوادي','Everyone reached high ground. The basin holds some runoff as the flood recedes. Wait for the official all-clear before returning.','وصل الجميع إلى مكان مرتفع. يحتجز الحوض جزءاً من مياه السيول. انتظري إعلان الجهات المختصة زوال الخطر قبل العودة.'],
 ['A city for tomorrow','مدينة الغد','Your neighbourhood fits its resource limits. Solar roofs generate electricity, and electric buses carry students to school.','حيّكِ يلتزم بحدود الموارد. تولّد الألواح الشمسية الكهرباء وتنقل الحافلات الكهربائية الطلبة إلى المدرسة.']
];
function renderPassport(){
 const total=passportState.filter(Boolean).length;
 $('unlocked').hidden=total!==7;
 $('watchFilm').textContent=t('Watch the grand finale','شاهدي العرض الختامي');
 $('claim').textContent=t('My certificate','شهادتي');
 $('passportBrand').textContent=t('Tomorrow’s Earth','أرض الغد')+'  ·  '+fmt(total+' / 7')+t(' badges',' شارات');
 const shelf=$('shelf');shelf.replaceChildren();
 reg.forEach((r,i)=>{
   const b=document.createElement('button'),earned=passportState[i];
   b.classList.toggle('done',earned);b.style.setProperty('--delay',i*53+'ms');
   const action=earned?t('See your impact','شاهدي أثر قراراتكِ'):t('View mission','عرض المهمة');
   let extra='';
   if(i===3&&!earned&&localGames){
     const mask=Number(read(i))||0;
     extra=' · '+fmt([1,2,4].filter(bit=>mask&bit).length+'/3')
   }
   b.innerHTML='<span class="medallion"><img alt="" src="'+models[i]+'"><i aria-hidden="true">'+(earned?'✓':fmt('0'+(i+1)))+'</i></span><strong>'+r[ar?1:0]+'</strong><span>'+t(...badges[i])+'</span><small>'+action+extra+'</small>';
   b.setAttribute('aria-label',[r[ar?1:0],t(...badges[i]),earned?t('Earned','مكتسبة'):t('In progress','قيد الإنجاز'),action+extra].join(' · '));
   b.onclick=()=>{$('collection').close();pick(i,true);if(earned)showHaven(i,false);else $('mission').scrollIntoView({block:'nearest'})};
   shelf.append(b)
 });
 const tally=document.createElement('div');tally.className='tally';
 tally.style.setProperty('--portion',(total*100/7)+'%');
 tally.innerHTML='<strong dir="ltr">'+fmt(total+'/7')+'</strong><span>'+ (total===7?t('Journey complete','اكتملت الرحلة'):t('Badges earned','الشارات المكتسبة'))+'</span>';
 shelf.append(tally)
}
function openBook(){
 refreshBook();renderPassport();$('collection').showModal();$('collection').scrollTop=0
}
