const blockedElements = /<\s*(script|style|object|embed|form|input|button|textarea|select|option|svg|math)[^>]*>[\s\S]*?<\/\s*\1\s*>/gi;
const allowedTags = new Set(["p","br","h2","h3","h4","strong","b","em","i","u","s","blockquote","ul","ol","li","a","img","figure","figcaption","table","thead","tbody","tr","th","td","div","span","hr","iframe"]);
const allowedClasses = new Set(["article-image","article-video-embed","article-callout","article-table-wrap","text-left","text-center","text-right","text-justify"]);

function escapeAttribute(value:string){return value.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function safeUrl(value:string, allowRelative=false){try{const url=new URL(value,"https://adbles.com");if(url.protocol!=="https:"&&url.protocol!=="http:")return "";if(!allowRelative&&url.origin==="https://adbles.com"&&!value.startsWith("http"))return "";return url.toString();}catch{return "";}}
function safeYoutube(value:string){try{const url=new URL(value);const host=url.hostname.replace(/^www\./,"");if(!["youtube.com","youtube-nocookie.com"].includes(host)||!url.pathname.startsWith("/embed/"))return "";url.protocol="https:";url.hostname="www.youtube-nocookie.com";url.searchParams.set("autoplay","1");url.searchParams.set("mute","1");url.searchParams.set("playsinline","1");url.searchParams.set("rel","0");return url.toString();}catch{return "";}}
function attributes(raw:string){const result=new Map<string,string>();raw.replace(/([a-zA-Z-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g,(_match,name,doubleQuoted,singleQuoted,unquoted)=>{result.set(String(name).toLowerCase(),doubleQuoted??singleQuoted??unquoted??"");return "";});return result;}
function safeClasses(value:string){return value.split(/\s+/).filter((name)=>allowedClasses.has(name)).join(" ");}
function safeStyle(value:string){return value.split(";").map((rule)=>rule.trim()).filter((rule)=>/^(text-align\s*:\s*(left|center|right|justify)|font-size\s*:\s*(14|16|18|20|24)px|color\s*:\s*#[0-9a-f]{3,6})$/i.test(rule)).join("; ");}
const refreshedOfficialUrls=new Map([
  ["https://j.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2228&cntntsId=7746","https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2228&cntntsId=7746"],
]);
export function refreshOfficialUrl(value:string){return refreshedOfficialUrls.get(value)??value;}

export function sanitizeArticleHtml(value:string){
  let html=value.replace(/<!--[\s\S]*?-->/g,"").replace(blockedElements,"");
  html=html.replace(/<\s*(\/?)\s*([a-zA-Z0-9-]+)([^>]*)>/g,(match,closing,rawTag,rawAttributes)=>{
    const tag=rawTag.toLowerCase();
    if(!allowedTags.has(tag))return "";
    if(closing)return ["br","img","hr"].includes(tag)?"":`</${tag}>`;
    const attrs=attributes(rawAttributes);
    const className=safeClasses(attrs.get("class")??"");
    const style=safeStyle(attrs.get("style")??"");
    const common=`${className?` class="${escapeAttribute(className)}"`:""}${style?` style="${escapeAttribute(style)}"`:""}`;
    if(tag==="a"){
      const rawHref=attrs.get("href")??"";
      const href=safeUrl(refreshOfficialUrl(rawHref),true);
      return href?`<a href="${escapeAttribute(href)}" target="_blank" rel="noopener noreferrer"${common}>`:"<a>";
    }
    if(tag==="img"){
      const src=safeUrl(attrs.get("src")??"",true);
      const alt=(attrs.get("alt")??"본문 관련 이미지").slice(0,200);
      return src?`<img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}" loading="lazy" decoding="async"${common}>`:"";
    }
    if(tag==="iframe"){
      const src=safeYoutube(attrs.get("src")??"");
      const title=(attrs.get("title")??"YouTube 영상").slice(0,200);
      return src?`<iframe src="${escapeAttribute(src)}" title="${escapeAttribute(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen${common}>`:"";
    }
    if(tag==="br"||tag==="hr")return `<${tag}${common}>`;
    return `<${tag}${common}>`;
  });
  return html.replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,"");
}

export function articlePlainText(value:string){
  return value
    .replace(/<br\s*\/?>/gi," ")
    .replace(/<[^>]+>/g," ")
    .replace(/&nbsp;/gi," ")
    .replace(/&amp;/gi,"&")
    .replace(/&lt;/gi,"<")
    .replace(/&gt;/gi,">")
    .replace(/&quot;/gi,'"')
    .replace(/&#39;/gi,"'")
    .replace(/\s+/g," ")
    .trim();
}

export function ensureArticleMedia(html:string, image?:string, youtubeId?:string, title?:string){
  let result=html;
  if(image&&!/article-image|<img\b/i.test(result)){
    result=`<figure class="article-image"><img src="${escapeAttribute(image)}" alt="${escapeAttribute(title?`${title} 설명 이미지`:"본문 관련 이미지")}" loading="lazy" decoding="async"></figure>`+result;
  }
  if(youtubeId&&!/youtube(?:-nocookie)?\.com\/embed\//i.test(result)){
    result+=`<figure class="article-video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${escapeAttribute(youtubeId)}?autoplay=1&mute=1&playsinline=1&rel=0" title="${escapeAttribute(title?`${title} 영상`:"YouTube 영상")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></figure>`;
  }
  return result;
}
