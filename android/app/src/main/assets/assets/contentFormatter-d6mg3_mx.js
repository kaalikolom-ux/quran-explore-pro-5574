var e=new Set(`address.article.aside.footer.header.h1.h2.h3.h4.h5.h6.hgroup.main.nav.section.blockquote.dd.div.dl.dt.figcaption.figure.hr.li.ol.p.pre.ul.a.abbr.b.bdi.bdo.br.cite.code.data.dfn.em.i.kbd.mark.q.rb.rp.rt.rtc.ruby.s.samp.small.span.strong.sub.sup.time.u.var.wbr.caption.col.colgroup.table.tbody.td.tfoot.th.thead.tr.img.details.summary.del.ins`.split(`.`)),t={"*":[`class`,`style`,`id`,`dir`,`lang`,`title`,`role`,`data-*`,`aria-*`],a:[`href`,`name`,`target`,`rel`,`download`],img:[`src`,`srcset`,`alt`,`title`,`width`,`height`,`loading`,`sizes`,`decoding`],th:[`colspan`,`rowspan`,`scope`,`align`,`valign`],td:[`colspan`,`rowspan`,`scope`,`align`,`valign`],details:[`open`]};function n(e,n){let r=n.toLowerCase();if(r.startsWith(`on`))return!1;if(r.startsWith(`data-`)||r.startsWith(`aria-`)||t[`*`].includes(r))return!0;let i=t[e];return!!(i&&i.includes(r))}function r(e,t,n){let r=n.replace(/[\u0000-\u0020]+/g,``).toLowerCase();return r.startsWith(`javascript:`)||r.startsWith(`vbscript:`)||r.startsWith(`data:text/html`)?!1:!r.startsWith(`data:`)||e===`img`&&(t===`src`||t===`srcset`)&&r.startsWith(`data:image/`)}function i(t){if(!t||typeof t!=`string`)return``;let i=t.replace(/<!--[\s\S]*?-->/g,``).replace(/<(script|style|iframe|object|embed|applet|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi,``).replace(/<\/?(script|style|iframe|object|embed|applet|noscript|meta|link|base|form|input|button|textarea|select)\b[^>]*\/?>/gi,``);return i=i.replace(/<\/?([a-zA-Z][a-zA-Z0-9:-]*)(\s[^>]*)?\/?>/g,(t,i,a)=>{let o=String(i).toLowerCase();if(!e.has(o))return``;if(t.startsWith(`</`))return`</${o}>`;let s=t.endsWith(`/>`)||o===`br`||o===`hr`||o===`img`||o===`wbr`||o===`col`;if(!a||!a.trim())return s&&(o===`br`||o===`hr`||o===`img`)?`<${o} />`:`<${o}>`;let c=[],l=!1,u=!1,d=/([a-zA-Z0-9_:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g,f;for(;(f=d.exec(a))!==null;){let e=f[1].toLowerCase();if(!n(o,e))continue;let t=f[2]??f[3]??f[4]??``;if((e===`href`||e===`src`||e===`srcset`)&&!r(o,e,t)||e===`style`&&/expression\s*\(|javascript\s*:|vbscript\s*:/i.test(t))continue;if(o===`a`&&e===`target`&&t.toLowerCase()===`_blank`&&(l=!0),o===`a`&&e===`rel`){u=!0,c.push(`rel="noopener noreferrer"`);continue}let i=t.replace(/"/g,`&quot;`);c.push(`${e}="${i}"`)}return o===`a`&&l&&!u&&c.push(`rel="noopener noreferrer"`),`<${o}${c.length>0?` `+c.join(` `):``}>`}),i}function a(e){return e.replace(/\*\*\s*([\s\S]*?)\s*\*\*/g,`<strong>$1</strong>`).replace(/\*\s+\*\s*([\s\S]*?)\s*\*\s+\*/g,`<strong>$1</strong>`).replace(/__\s*([\s\S]*?)\s*__/g,`<strong>$1</strong>`).replace(/(^|[^*])\*\s*([^*\n\r]+?)\s*\*([^*]|$)/g,`$1<em>$2</em>$3`).replace(/(^|[^_])_\s*([^_\n\r]+?)\s*_([^_]|$)/g,`$1<em>$2</em>$3`).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,`<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline">$1</a>`)}function o(e){return e.split(/(<[^>]+>)/g).map(e=>e.startsWith(`<`)&&e.endsWith(`>`)?e:a(e)).join(``)}function s(e){if(!e||typeof e!=`string`)return``;let t=e;return t=t.replace(/(?:<!--\s*Author Note[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:i_am_alam\.webp|গবেষক ও লেখক,\s*কুরআন অন্বেষা)[\s\S]*?চূড়ান্ত জ্ঞান একমাত্র আল্লাহর কাছে[\s\S]*?<\/p>\s*<\/div>/gi,``),t=t.replace(/(?:<!--\s*Author Signature[^\n>]*-->\s*)?<div[^>]*class="[^"]*(?:bg-card|bg-muted)[^"]*"[^>]*>[\s\S]*?(?:<span>আলম<\/span>|গবেষক ও লেখক)[\s\S]*?নিবন্ধ বিভাগ[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/gi,``),t=t.replace(/<div[^>]*class="[^"]*(?:pt-[0-9]+|flex\s+justify-center)[^"]*"[^>]*>\s*<div[^>]*class="[^"]*inline-flex\s+items-center[^"]*"[^>]*>[\s\S]*?✍️\s*লেখক ও গবেষক:[\s\S]*?<\/div>\s*<\/div>/gi,``),t=t.replace(/<div[^>]*class="[^"]*border-primary\/20[^"]*"[^>]*>\s*—\s*আলম এম\.[\s\S]*?<\/div>/gi,``),t=t.replace(/<!--\s*Author Note[^\n>]*-->/gi,``),t=t.replace(/<!--\s*Author Signature[^\n>]*-->/gi,``),t}function c(e){if(!e||typeof e!=`string`)return``;let t=e;return t=t.replace(/<div[^>]*class="[^"]*separator[^"]*"[^>]*>[\s\S]*?<\/div>/gi,e=>/<img\b/i.test(e)?``:e),t=t.replace(/<a[^>]*>[\s\S]*?<img[^>]*>[\s\S]*?<\/a>/gi,``),t=t.replace(/<img\b[^>]*\/?>/gi,``),t=t.replace(/!\[[^\]]*\]\([^)]+\)/gi,``),t=t.replace(/<a\b[^>]*href="[^"]*(?:\.(?:jpe?g|png|webp|gif|svg)|googleusercontent\.com|blogspot\.com)[^"]*"[^>]*>\s*(?:https?:\/\/[^\s<]+)?\s*<\/a>/gi,``),t=t.replace(/<a\b[^>]*>\s*<\/a>/gi,``),t=t.replace(/<p>\s*(?:<br\s*\/?>)?\s*<\/p>/gi,``),t}function l(e){let t=e.trim();if(/^[০-৯\d]+[\.\)\-]|^[-•*]\s+/.test(t)||/[a-zA-Z]/.test(t)&&t.length<80||/[—–-]/.test(t)&&t.length<60)return!1;let n=t.replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/g,``),r=t.split(/\s+/).filter(Boolean);return n.length>=15&&r.length>=2&&n.length>t.length*.35}function u(e){return/(?:সূরা|সুরা|সুরাহ)\s+([^\n\r,:(]+)(?:\s*\(?\s*(\d+)\s*\)?)?\s*[,:।]?\s*(?:আয়াত|আয়াত|আয়াতসমূহ|ভার্স|verse)?\s*(\d+(?:[-–—:]\d+)?)/i.test(e)||/^(?:সূরা|সুরা)\s+[\u0980-\u09FF\w\s‘’-]+(?:\s*\d+[:：]\d+)?/i.test(e)||/^\s*আয়াত\s*[\d০-৯]+[:：][\d০-৯]+/i.test(e)}function d(e){return e.replace(/&nbsp;/g,` `).replace(/&quot;/g,`"`).replace(/&amp;/g,`&`).replace(/&lt;/g,`<`).replace(/&gt;/g,`>`).replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g,``).trim()}function f(e){if(!e||typeof e!=`string`)return``;let t=e;if(t=t.replace(/<!DOCTYPE[^>]*>/gi,``),t=t.replace(/<\/?(?:html|head|body|meta|title)[^>]*>/gi,``),t=t.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,``),t=t.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,``),t=t.replace(/<!--[\s\S]*?-->/g,``),t=c(t),t.includes(`<!-- আয়াত কার্ড`)||t.includes(`<section`)&&t.includes(`<h2`)||t.includes(`space-y-`)&&t.includes(`<h2`)||t.includes(`grid-cols-`)&&t.includes(`<h2`)||t.includes(`font-arabic`)&&(t.includes(`bg-secondary`)||t.includes(`bg-card`))&&t.includes(`<h2`))return t=t.replace(/style="[^"]*background-color:\s*white[^"]*"/gi,``),t.trim();t=t.replace(/<br\s*\/?>/gi,`
`).replace(/<\/p>/gi,`

`).replace(/<\/div>/gi,`

`).replace(/<\/li>/gi,`
`).replace(/<\/?(?:b|strong)\b[^>]*>/gi,`**`).replace(/<\/?(?:i|em)\b[^>]*>/gi,`*`),t=t.replace(/<[^>]+>/g,` `);let n=t.split(/\r?\n/).map(e=>d(e)).filter(Boolean),r=[],i=[],o=()=>{if(i.length>0){let e=i.map(e=>`<li class="leading-relaxed">${a(e)}</li>`).join(`
    `);r.push(`
<ul class="list-disc pl-6 space-y-2 my-4 text-base sm:text-lg font-serif text-foreground/90">
    ${e}
</ul>`.trim()),i=[]}};for(let e=0;e<n.length;e++){let t=n[e];if(/^[-•*]\s+/.test(t)||/^[০-৯\d]+\)\s+/.test(t)){let e=t.replace(/^[-•*]\s+/,``).replace(/^[০-৯\d]+\)\s+/,``);i.push(e);continue}else o();if(u(t)&&e+1<n.length){let i=``,o=``,s=``,c=0,d=n[e+1]||``,f=n[e+2]||``,p=n[e+3]||``,m=n[e+4]||``;if(l(d)){i=d,c=1;let t=/^(?:Transliteration|উচ্চারণ)\s*[:：]?\s*$/i.test(f),r=/^(?:Transliteration|উচ্চারণ)\s*[:：]\s*.+/i.test(f);t&&p&&!u(p)&&!/^[১-৯\d]+\./.test(p)?(o=p,c=3,m&&!u(m)&&!/^[১-৯\d]+\./.test(m)&&(/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(m)&&n[e+5]?(s=n[e+5],c=5):(s=m,c=4))):r?(o=f.replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]\s*/i,``),c=2,p&&!u(p)&&!/^[১-৯\d]+\./.test(p)&&(/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(p)&&m?(s=m,c=4):(s=p,c=3))):/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(f)&&p?(s=p,c=3):f&&!u(f)&&!/^[১-৯\d]+\./.test(f)&&(s=f,c=2)}else f&&l(f)&&(o=d.replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]\s*/i,``),i=f,c=2,p&&!u(p)&&!/^[১-৯\d]+\./.test(p)&&(/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*$/i.test(p)&&m?(s=m,c=4):(s=p,c=3)));if(i){e+=c;let n=o.replace(/^(?:Transliteration|উচ্চারণ)\s*[:：]?\s*/i,``).trim(),l=/^(?:অর্থ|বঙ্গানুবাদ)\s*[:：]?\s*/i.test(s),u=s.replace(/^(?:অর্থ|অনুবাদ|বঙ্গানুবাদ)\s*[:：]?\s*/i,``).trim(),d=l?`অর্থ`:`অনুবাদ`;r.push(`
<div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <div class="flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-primary">
    <span class="inline-block size-2 rounded-full bg-primary animate-pulse"></span>
    ${t.replace(/^[✓❌\-•\s]+/,``)}
  </div>

  <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
    ${i.replace(/^[>&;]+\s*/,``)}
  </p>
  ${n?`
  <div class="border-t border-border/40 pt-2">
    <p class="text-xs sm:text-sm text-muted-foreground italic font-sans">
      <strong class="not-italic text-foreground/80">Transliteration:</strong> ${a(n)}
    </p>
  </div>`:``}
  ${u?`
  <div class="border-t border-border/80 pt-4 space-y-2">
    <p class="text-base sm:text-lg font-serif text-foreground leading-relaxed">
      <strong>${d}:</strong> ${a(u)}
    </p>
  </div>`:``}
</div>`.trim());continue}}if(l(t)){r.push(`
<div class="my-6 p-6 sm:p-8 rounded-2xl bg-secondary/50 border border-primary/20 space-y-4 shadow-sm">
  <p class="text-2xl sm:text-3xl font-arabic text-right leading-loose text-foreground font-medium py-2 select-all" dir="rtl">
    ${t.replace(/^[>&;]+\s*/,``)}
  </p>
</div>`.trim());continue}let s=t.match(/^([১-৯\d]{1,2}[\.\/\-]\s*|\[[১-৯\d]{1,2}\]\s*|\([১-৯\d]{1,2}\)\s*)(.+)$/),c=t.match(/^(জাহেরি অর্থ|বাতিনী অর্থ|সারমর্ম|মূল বিষয়বস্তু|ঐতিহাসিক পটভূমি|কুরআনিক দর্শন|শব্দার্থ ও বিশ্লেষণ|পটভূমি ও শানে নুজুল)\s*[:：]?\s*(.*)$/i);if(s&&s[2].length<120&&!s[2].includes(`</`)){r.push(`
<section class="my-8 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
      <span class="inline-block size-2.5 rounded-full bg-primary"></span>
      <span>${a(s[1]+s[2])}</span>
    </h2>
  </div>
</section>`.trim());continue}if(c){r.push(`
<section class="my-8 space-y-4">
  <div class="border-b border-border/80 pb-3">
    <h2 class="text-xl sm:text-2xl font-bold font-serif text-primary flex items-center gap-2.5">
      <span class="inline-block size-2.5 rounded-full bg-primary"></span>
      <span>${a(c[1]+(c[2]?`: `+c[2]:``))}</span>
    </h2>
  </div>
</section>`.trim());continue}let d=t.match(/^([ক-হa-d][\.\/\-]\s*|\([ক-হa-d]\)\s*)(.+)$/);if(d&&d[2].length<120&&!d[2].includes(`</`)){r.push(`
<div class="p-5 sm:p-6 rounded-xl border border-border/60 bg-muted/20 space-y-2 my-4">
  <h3 class="text-lg sm:text-xl font-bold font-serif text-foreground/95 flex items-center gap-2">
    <span class="inline-block size-2 rounded-full bg-primary/70"></span>
    <span>${a(d[1]+d[2])}</span>
  </h3>
</div>`.trim());continue}let f=t.match(/^(?:💡\s*|সংক্ষেপে\s*[-:：]|সারসংক্ষেপ\s*[-:：]|নোট\s*[-:：]|মূল শিক্ষা\s*[-:：]|উপসংহার\s*[-:：]|সতর্কতা\s*[-:：]|❌\s*)(.+)$/i);if(f){let e=/^(?:সতর্কতা|❌)/i.test(t);r.push(`
<div class="my-6 p-5 sm:p-6 rounded-xl ${e?`bg-amber-500/10 border-l-4 border-amber-500`:`bg-primary/10 border-l-4 border-primary`} space-y-2">
  <div class="flex items-center gap-2 ${e?`text-amber-600 dark:text-amber-400`:`text-primary`} font-bold text-base font-serif">
    <span>${e?`⚠️`:`💡`}</span>
    <span>${e?`সতর্কতা ও দিকনির্দেশনা`:`সারসংক্ষেপ ও মূল বার্তা`}</span>
  </div>
  <p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90">
    ${a(f[1])}
  </p>
</div>`.trim());continue}r.push(`
<p class="text-base sm:text-lg font-serif leading-relaxed text-foreground/90 my-3.5">
  ${a(t)}
</p>`.trim())}return o(),r.join(`

`).trim()}function p(e){if(!e||typeof e!=`string`)return``;let t=s(e);t=c(t);let n=t.includes(`<section`)&&t.includes(`<h2`)||t.includes(`space-y-`)||t.includes(`<!-- আয়াত কার্ড`)||t.includes(`grid-cols-`)||t.includes(`font-arabic`)&&(t.includes(`bg-secondary`)||t.includes(`bg-card`))||t.includes(`<div`)&&t.includes(`<h2`)&&(t.includes(`rounded-`)||t.includes(`border`)),r=t.includes(`<style`)||t.includes(`<!DOCTYPE`)||t.includes(`class="separator"`)||/class="[^"]*(?:xdj266r|html-h[1-6]|separator)/i.test(t)||/background-color:\s*white|font-family:/i.test(t);if((!n||r)&&(t=f(t)),t=t.replace(/[\u200B-\u200D\uFEFF\u200E\u200F\u202A-\u202E]/g,``).replace(/\u00A0/g,` `),!t.includes(`<p`)&&!t.includes(`<div`)&&!t.includes(`<blockquote`)&&!t.includes(`<h`)){let e=t.split(/\r?\n\r?\n+/),n=[];for(let t of e){if(t=t.trim(),!t)continue;let e=t.split(/\r?\n/),r=e[0].trim(),i=0;if(r.startsWith(`### `)?i=3:r.startsWith(`## `)?i=2:r.startsWith(`# `)&&(i=1),i>0){let t=r.replace(/^#{1,3}\s+/,``);n.push(`<h${i}>${a(t)}</h${i}>`);let o=e.slice(1).map(e=>e.trim()).filter(Boolean);o.length>0&&n.push(`<p>${o.map(a).join(`<br>`)}</p>`);continue}if(t.startsWith(`>`)||t.startsWith(`&gt;`)){let t=e.map(e=>a(e.replace(/^(?:&gt;|>)\s*/,``).trim())).filter(Boolean).join(`<br>`);n.push(`<blockquote><p>${t}</p></blockquote>`);continue}if(/^[-*•]\s+/.test(r)){let t=e.map(e=>e.replace(/^[-*•]\s+/,``).trim()).filter(Boolean).map(e=>`<li>${a(e)}</li>`).join(``);n.push(`<ul>${t}</ul>`);continue}let o=e.map(e=>a(e.trim())).join(`<br>`);n.push(`<p>${o}</p>`)}return i(n.join(``))}let l=t.replace(/<p>\s*###\s+([\s\S]*?)<\/p>/gi,`<h3>$1</h3>`).replace(/<p>\s*##\s+([\s\S]*?)<\/p>/gi,`<h2>$1</h2>`).replace(/<p>\s*#\s+([\s\S]*?)<\/p>/gi,`<h1>$1</h1>`).replace(/<p>\s*(?:&gt;|>)\s*([\s\S]*?)<\/p>/gi,`<blockquote><p>$1</p></blockquote>`).replace(/<p>\s*[-*•]\s+([\s\S]*?)<\/p>/gi,`<ul><li>$1</li></ul>`).replace(/<\/ul>\s*<ul>/gi,``);return l=o(l),i(l)}export{p as formatArticleContent};