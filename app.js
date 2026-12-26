'use strict';
const apps = {
  v2raytun: {name:'v2RayTun',icon:'',color:'',logo:'assets/v2raytun.png',version:'5.27.84',guide:'guides/v2raytun.html',url:'https://github.com/LXST-CODE/v2RayTun/releases/download/android-v5.27.84/v2RayTun-android-universal-v5.27.84.apk',description:'پیشنهاد اول ما برای اندروید؛ لینک اشتراک موکیتا را با یک دکمه از کلیپ‌بورد اضافه کنید.',platforms:['android']},
  v2rayng: {name:'v2rayNG',icon:'V',color:'purple',url:'https://github.com/2dust/v2rayNG/releases/download/2.3.11/v2rayNG_2.3.11_universal.apk',description:'گزینهٔ دوم برای اندروید؛ لینک اشتراک موکیتا را اضافه کنید و کانفیگ‌ها خودکار به‌روز می‌شوند.',platforms:['android']},
  streisand: {name:'Streisand',icon:'S',color:'purple',url:'https://apps.apple.com/app/streisand/id6450534064',description:'پیشنهاد ما برای آیفون و آیپد؛ لینک اشتراک موکیتا را از کلیپ‌بورد اضافه کنید.',platforms:['ios']},
  hiddify: {name:'Hiddify',icon:'H',color:'',url:'https://github.com/hiddify/hiddify-app/releases/latest/download/Hiddify-Android-universal.apk',description:'یک برنامه برای چند دستگاه؛ لینک اشتراک را از کلیپ‌بورد اضافه کنید.',platforms:['android','ios','windows']},
  v2box: {name:'V2Box',icon:'V',color:'blue',url:'https://apps.apple.com/app/v2box-v2ray-client/id6446814690',description:'گزینهٔ دیگر برای آیفون؛ لینک اشتراک را در بخش Configs اضافه کنید.',platforms:['ios']},
  v2rayn: {name:'v2rayN',icon:'N',color:'blue',url:'https://github.com/2dust/v2rayN/releases/latest/download/v2rayN-windows-64.zip',description:'نسخهٔ ۶۴بیتی ویندوز برای رایانه‌های Intel و AMD؛ فایل ZIP را کامل استخراج و برنامه را اجرا کنید.',platforms:['windows']}
};
const platformNames={android:'اندروید',ios:'آیفون و آیپد',windows:'ویندوز'};
const hiddifyIOS='https://apps.apple.com/app/hiddify-proxy-vpn/id6596777532';
const hiddifyWindows='https://github.com/hiddify/hiddify-app/releases/latest/download/Hiddify-Windows-Setup-x64.exe';
let currentPlatform='android';
const appGrid=document.getElementById('app-grid');
function renderApps(platform){
 currentPlatform=platform;
 appGrid.replaceChildren();
 for(const [id,app] of Object.entries(apps)){
  if(!app.platforms.includes(platform))continue;
  const article=document.createElement('article');article.className='app-card';
  article.innerHTML=`<div class="app-top"><span class="app-icon ${app.color}" aria-hidden="true">${app.icon}</span><div><h3 dir="ltr">${app.name}</h3><small>${platformNames[platform]} · منبع رسمی</small></div></div><p>${app.description}</p><div class="app-actions"><a target="_blank" rel="noopener noreferrer">دریافت برنامه ↗</a><button class="text-link" type="button">آموزش اتصال ←</button></div>`;
  const link=article.querySelector('a');
  link.href=id==='hiddify'?(platform==='ios'?hiddifyIOS:platform==='windows'?hiddifyWindows:app.url):app.url;
  link.textContent=platform==='ios'?'دریافت از App Store ↗':platform==='android'?'دانلود مستقیم APK ↓':id==='v2rayn'?'دانلود ZIP ویندوز x64 ↓':'دانلود نصب ویندوز x64 ↓';
  link.setAttribute('aria-label',platform==='ios'?`دریافت ${app.name} از App Store؛ در پنجرهٔ جدید`:`دانلود مستقیم ${app.name} برای ${platformNames[platform]}`);
  const guideButton=article.querySelector('button');
  if(app.guide){
    const guide=document.createElement('a');
    guide.href=app.guide;
    guide.className='app-guide-link';
    guide.textContent='راهنمای نصب و استفاده ←';
    guideButton.replaceWith(guide);
    const logo=document.createElement('img');
    logo.src=app.logo;
    logo.alt='';
    logo.className='app-icon app-icon-image';
    logo.width=48;
    logo.height=48;
    article.querySelector('.app-icon').replaceWith(logo);
    const version=document.createElement('bdi');
    version.textContent=app.version;
    article.querySelector('small').append(' · نسخهٔ ',version);
  } else {
    guideButton.addEventListener('click',()=>showGuide(id,platform));
  }
  appGrid.append(article);
 }
 document.querySelectorAll('[data-platform]').forEach(button=>{const selected=button.dataset.platform===platform;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
}
document.querySelectorAll('[data-platform]').forEach(button=>button.addEventListener('click',()=>renderApps(button.dataset.platform)));
const dialog=document.getElementById('info-dialog');
const title=document.getElementById('dialog-title');
const content=document.getElementById('dialog-content');
function showDialog(heading,body){title.textContent=heading;content.innerHTML=body;dialog.showModal();}
const list=steps=>'<ol>'+steps.map(s=>`<li>${s}</li>`).join('')+'</ol>';
function showGuide(id,platform){
 const app=apps[id];let steps=[];
 const common=['اگر قبلاً کانفیگ دیگری از موکیتا داشتید، اول آن را پاک کنید تا برنامه شلوغ نشود.','لینک اشتراک شخصی خود را که با https:// شروع می‌شود، کامل کپی کنید.'];
 const pick='تست سرعت بگیرید و روی کانفیگی بزنید که کوچک‌ترین عدد ms را دارد (هر چه کوچک‌تر، بهتر). کانفیگی را که جلویش -1 آمد انتخاب نکنید.';
 if(id==='hiddify')steps=['نسخهٔ مناسب '+platformNames[platform]+' را از لینک رسمی کارت برنامه نصب و باز کنید.',...common,'در برنامه روی افزودن پروفایل (+) بزنید و گزینهٔ ورود از کلیپ‌بورد را انتخاب کنید. همهٔ کانفیگ‌های اشتراک اضافه می‌شوند.','دکمهٔ اتصال را بزنید.',platform==='windows'?'اگر اتصال برقرار است ولی مرورگر تغییر مسیر نمی‌دهد، حالت پراکسی سیستم را در برنامه بررسی کنید. حالت TUN بسته به تنظیمات ممکن است دسترسی مدیر بخواهد.':'درخواست سیستم‌عامل برای ایجاد VPN را تأیید کنید. پس از اتصال، بازشدن یک صفحه را امتحان کنید.'];
 if(id==='v2rayng')steps=['v2rayNG را نصب و باز کنید.',...common,'دکمهٔ سه‌خط (☰) ← Subscription group setting ← دکمهٔ + را بزنید.','در Remarks بنویسید Mokita، لینک را در URL بچسبانید، Enable auto update را روشن کنید و تیک (✓) را بزنید.','به صفحهٔ اصلی برگردید؛ سه‌نقطه (⋮) ← Update subscription را بزنید تا کانفیگ‌ها بیایند.','سه‌نقطه (⋮) ← Test real delay را بزنید. روی کانفیگی بزنید که کوچک‌ترین عدد ms را دارد و دکمهٔ گرد پایین صفحه را بزنید. در اولین اتصال، اجازهٔ VPN اندروید را تأیید کنید.'];
 if(id==='streisand')steps=['Streisand را از App Store نصب و باز کنید.',...common,'دکمهٔ + بالای صفحه را بزنید و ورود از کلیپ‌بورد (Import from Clipboard) را انتخاب کنید. برنامه همهٔ کانفیگ‌های اشتراک را اضافه می‌کند.',pick,'دکمهٔ اتصال را بزنید. اجازهٔ افزودن تنظیمات VPN را در آیفون تأیید کنید و در صورت درخواست، رمز خود گوشی را وارد کنید.'];
 if(id==='v2box')steps=['V2Box - V2ray Client را از لینک App Store همین کارت نصب کنید.',...common,'به بخش Configs بروید؛ روی + بزنید و افزودن اشتراک (Subscription) را انتخاب کنید و لینک را بچسبانید.',pick,'به صفحهٔ اتصال برگردید و کنترل اتصال را فعال کنید. اجازهٔ افزودن VPN به آیفون را تأیید کنید.'];
 if(id==='v2rayn')steps=['روی «دانلود ZIP ویندوز x64» در کارت v2rayN بزنید. این فایل برای رایانه‌های ۶۴بیتی Intel و AMD است؛ پس از دانلود با Extract All بسته را کامل استخراج و v2rayN.exe را اجرا کنید.',...common,'از منوی Subscription group ← Subscription group settings ← Add، لینک را در URL بچسبانید و ذخیره کنید؛ سپس Update subscription را بزنید.','همهٔ کانفیگ‌ها را انتخاب کنید (Ctrl+A) و Test real delay بگیرید؛ کانفیگ با کوچک‌ترین عدد ms را فعال کنید.','System proxy را روی Set system proxy قرار دهید. برای تلگرام دسکتاپ و برنامه‌های دیگر، حالت TUN را روشن کنید؛ ممکن است دسترسی مدیر بخواهد.'];
 const guidePage={v2rayng:'guides/android.html#v2rayng-sub',v2rayn:'guides/windows.html',streisand:'guides/iphone.html',v2box:'guides/iphone.html',hiddify:platform==='ios'?'guides/iphone.html':platform==='windows'?'guides/windows.html':'guides/android.html'}[id];
 showDialog(`آموزش ${app.name} برای ${platformNames[platform]}`,list(steps)+'<p>همهٔ کانفیگ‌های داخل لینک اشتراک، تماس و ویس‌چت گروهی تلگرام را هم پشتیبانی می‌کنند. اگر روزی وصل نشد، اشتراک را به‌روز کنید و دوباره کانفیگ با کوچک‌ترین عدد را انتخاب کنید.</p>'+(guidePage?`<p><a href="${guidePage}">راهنمای کامل با توضیح بیشتر ←</a></p>`:'')+'<p class="note">نام و جای گزینه‌ها ممکن است در نسخه‌های مختلف کمی فرق کند. تنظیمات SNI، REALITY، کلیدها و امنیت TLS را خودسرانه تغییر ندهید. نصب برنامه به‌تنهایی اشتراک VPN ایجاد نمی‌کند.</p>');
}
const information={
 about:['دربارهٔ موکیتا','<p>Mokita VPN فضایی برای معرفی خدمات VPN، دریافت برنامه‌های اتصال و آموزش فارسی است. خدمات ربات موسیقی و مدیریت گروه تلگرام نیز در همین سایت معرفی می‌شوند.</p><p>برای شرایط خرید و راه‌اندازی، با <a href="https://t.me/nedarezae1370" target="_blank" rel="noopener noreferrer">خانم ندا، مدیریت فروش <bdi>@nedarezae1370</bdi></a> یا <a href="https://t.me/KindoTeam" target="_blank" rel="noopener noreferrer">کیندو تیم، پشتیبانی فروش <bdi>@KindoTeam</bdi></a> در ارتباط باشید.</p>'],
 music:['ربات موسیقی Mokita Player','<p>پخش آهنگ در گفت‌وگوی صوتی گروه، مدیریت صف آهنگ‌ها و کنترل پخش با فرمان‌های ربات، برای اعضای مجاز گروه.</p><p>برای راه‌اندازی، حساب دستیار باید عضو گروه و مجاز به صحبت باشد. دسترسی کاربران و امکانات سرویس را پیش از خرید هماهنگ کنید.</p><p>جهت تهیهٔ خدمات ربات، با <a href="https://t.me/KindoTeam" target="_blank" rel="noopener noreferrer">ما در تلگرام؛ <bdi>@KindoTeam</bdi></a> تماس بگیرید.</p>'],
 management:['ابزارهای مدیریت گروه','<p>راهنمای گروه و فرمان‌های مدیریتی برای کمک به اعضا و مدیران؛ دسترسی به فرمان‌ها تابع نقش فرد در گروه است.</p><p>برای بررسی امکانات موردنیاز، قیمت و شرایط راه‌اندازی با <a href="https://t.me/KindoTeam" target="_blank" rel="noopener noreferrer">ما در تلگرام؛ <bdi>@KindoTeam</bdi></a> هماهنگ کنید. این وب‌سایت به پنل مدیریت یا گروه‌های شما متصل نیست.</p>'],
 terms:['شرایط استفاده از سایت','<p>این سایت خدمات را معرفی می‌کند و راهنمای اتصال ارائه می‌دهد. خرید با هماهنگی مستقیم در تلگرام انجام می‌شود؛ سایت حساب کاربری یا درگاه پرداخت ندارد.</p><p>قیمت، حجم کل و اعتبار یک‌ماههٔ VPN در جدول قیمت‌ها درج شده است. پیش از پرداخت، پلن انتخابی، زمان شروع اعتبار، زمان تحویل و شرایط پشتیبانی و بازپرداخت را تأیید کنید. سازگاری برنامه و عملکرد اتصال به دستگاه، شبکه و تنظیمات سرویس بستگی دارد.</p>'],
 privacy:['حریم خصوصی این وب‌سایت','<p>این سایت فرم دریافت اطلاعات یا حساب کاربری ندارد. برای آمار تجمیعی مراجعه‌ها، صفحه‌های بازشده و عملکرد سایت از Cloudflare Web Analytics بدون کوکی شناسایی استفاده می‌کنیم؛ این آمار تعداد قطعی افراد متفاوت نیست. شمارندهٔ کوچک پایین صفحه، هر مرورگر را روزی یک‌بار با یک شناسهٔ تصادفی روزانه در مرورگر و پایگاه دادهٔ Cloudflare ثبت می‌کند؛ IP یا اثرانگشت دستگاه در این شمارنده ذخیره نمی‌شود. شناسه‌ها روزانه عوض می‌شوند و داده‌های شمارنده حداکثر حدود ۳۲ روز نگهداری می‌شوند. روز بر مبنای ساعت بلژیک محاسبه می‌شود. بازدیدهای مرورگر مستثناشده به این شمارنده اضافه نمی‌شوند. اطلاعات اتصال یا یادداشت شخصی شما در سایت دریافت یا ذخیره نمی‌شود. انتخاب حالت روز یا شب و در صورت انتخاب، گزینهٔ عدم احتساب بازدید، فقط در مرورگر همین دستگاه ذخیره می‌شوند و به سرور ارسال نمی‌شوند. <a href="/analytics-owner.html">عدم احتساب بازدیدهای این مرورگر</a>. فونت و فایل‌های رابط از همین سایت بارگذاری می‌شوند.</p><p>میزبانی روی Cloudflare Pages انجام می‌شود؛ این سرویس ممکن است برای ارائه و حفاظت از وب‌سایت، اطلاعات فنی درخواست مانند IP را طبق سیاست خود پردازش کند. این توضیح فقط دربارهٔ وب‌سایت است و جایگزین سیاست حریم خصوصی سرویس VPN نیست.</p><p>با بازکردن لینک دانلود به GitHub یا App Store می‌روید و سیاست آن سرویس اعمال می‌شود. برای پرسش‌های مربوط به سایت با ما در تلگرام در ارتباط باشید. با بازکردن لینک تماس، سیاست حریم خصوصی تلگرام نیز اعمال می‌شود.</p><p><a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">سیاست حریم خصوصی Cloudflare Pages ↗</a></p>'],
 purchase:['خرید و بازپرداخت','<p>برای خرید VPN با <a href="https://t.me/nedarezae1370" target="_blank" rel="noopener noreferrer">خانم ندا، مدیریت فروش <bdi>@nedarezae1370</bdi></a> یا <a href="https://t.me/KindoTeam" target="_blank" rel="noopener noreferrer">کیندو تیم، پشتیبانی فروش <bdi>@KindoTeam</bdi></a> تماس بگیرید. برای خدمات ربات موسیقی و مدیریت گروه با <a href="https://t.me/KindoTeam" target="_blank" rel="noopener noreferrer">کیندو تیم <bdi>@KindoTeam</bdi></a> هماهنگ کنید. قیمت پلن‌های یک‌ماههٔ VPN در جدول همین سایت مشخص است. قیمت ربات موسیقی و مدیریت گروه متناسب با امکانات درخواستی، جداگانه اعلام می‌شود.</p><p>پرداخت ریالی به روش کارت‌به‌کارت با دریافت اطلاعات کارت از پشتیبانی انجام می‌شود. رسید را همراه مشخصات سفارش ارسال کنید؛ تأیید پرداخت پس از بررسی واریز واقعی است.</p><p>آدرس‌های پرداخت ETH، USDT و USDC روی Ethereum، BNB و USDT-BEP20 روی BNB Smart Chain و BTC روی Bitcoin در بخش خرید درج شده‌اند. فقط ارز و شبکهٔ مشخص‌شده را انتخاب کنید. قیمت‌های VPN به تومان درج شده‌اند؛ مبلغ رمزارزی پیش از انتقال با ما هماهنگ می‌شود. سایت پرداخت را خودکار تأیید نمی‌کند.</p><p>شرایط لغو و بازپرداخت باید قبل از انتقال، در گفت‌وگوی خرید مشخص شود؛ سایت وعدهٔ بازپرداخت عمومی و یکسانی برای همهٔ سفارش‌ها اعلام نمی‌کند.</p>']
};
document.querySelectorAll('[data-info]').forEach(button=>button.addEventListener('click',()=>showDialog(...information[button.dataset.info])));
document.getElementById('close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
const menu=document.querySelector('.menu-toggle');const navigation=document.getElementById('navigation');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'بستن منو':'باز کردن منو');navigation.classList.toggle('open',open);});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','باز کردن منو');}));
document.getElementById('year').textContent=new Intl.DateTimeFormat('fa-IR-u-ca-gregory',{year:'numeric'}).format(new Date());
renderApps(currentPlatform);

document.querySelectorAll('[data-copy-address]').forEach(button=>button.addEventListener('click',async()=>{
 const address=document.getElementById(button.dataset.copyAddress).textContent.trim();
 const status=document.getElementById('copy-status');
 try{await navigator.clipboard.writeText(address);status.textContent='آدرس کپی شد؛ پیش از انتقال، شبکه و آدرس کامل را با اطلاعات سفارش تطبیق دهید.';}
 catch{status.textContent='کپی خودکار در این مرورگر در دسترس نیست؛ آدرس نمایش‌داده‌شده را انتخاب و کپی کنید.';}
}));

const paymentChoices=[...document.querySelectorAll('[data-payment]')];
function choosePayment(method){
 document.getElementById('payment-rial').hidden=method!=='rial';
 document.getElementById('payment-crypto').hidden=method==='rial';
 document.querySelectorAll('.wallet-card').forEach(card=>{card.hidden=!card.querySelector('#'+method+'-address');});
 document.querySelector('.payment-guide').hidden=method!=='bnb';
 document.getElementById('copy-status').textContent='';
 paymentChoices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.payment===method)));
}
paymentChoices.forEach(button=>button.addEventListener('click',()=>choosePayment(button.dataset.payment)));
const linkedNetwork=['ethereum','bnb','bitcoin'].find(network=>location.hash==='#'+network+'-address');
choosePayment(linkedNetwork||'rial');
addEventListener('hashchange',()=>{const network=['ethereum','bnb','bitcoin'].find(n=>location.hash==='#'+n+'-address');if(network)choosePayment(network);});
