(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,36763,e=>{"use strict";var t=e.i(43476),s=e.i(71645),r=e.i(22016),o=e.i(18566),l=e.i(75379),n=e.i(75144);function i(){return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{dangerouslySetInnerHTML:{__html:`
        .loader {
          width: fit-content;
          height: fit-content;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .truckWrapper {
          width: 200px;
          height: 100px;
          display: flex;
          flex-direction: column;
          position: relative;
          align-items: center;
          justify-content: flex-end;
          overflow-x: hidden;
        }
        /* truck upper body */
        .truckBody {
          width: 130px;
          height: fit-content;
          margin-bottom: 6px;
          animation: motion 1s linear infinite;
        }
        /* truck suspension animation*/
        @keyframes motion {
          0% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(3px);
          }
          100% {
            transform: translateY(0px);
          }
        }
        /* truck's tires */
        .truckTires {
          width: 130px;
          height: fit-content;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0px 10px 0px 15px;
          position: absolute;
          bottom: 0;
        }
        .truckTires svg {
          width: 24px;
        }

        .road {
          width: 100%;
          height: 1.5px;
          background-color: #282828;
          position: relative;
          bottom: 0;
          align-self: flex-end;
          border-radius: 3px;
        }
        .road::before {
          content: "";
          position: absolute;
          width: 20px;
          height: 100%;
          background-color: #282828;
          right: -50%;
          border-radius: 3px;
          animation: roadAnimation 1.4s linear infinite;
          border-left: 10px solid white;
        }
        .road::after {
          content: "";
          position: absolute;
          width: 10px;
          height: 100%;
          background-color: #282828;
          right: -65%;
          border-radius: 3px;
          animation: roadAnimation 1.4s linear infinite;
          border-left: 4px solid white;
        }

        .lampPost {
          position: absolute;
          bottom: 0;
          right: -90%;
          height: 90px;
          animation: roadAnimation 1.4s linear infinite;
        }

        @keyframes roadAnimation {
          0% {
            transform: translateX(0px);
          }
          100% {
            transform: translateX(-350px);
          }
        }
      `}}),(0,t.jsx)("div",{className:"loader","aria-hidden":"true",children:(0,t.jsxs)("div",{className:"truckWrapper",children:[(0,t.jsx)("div",{className:"truckBody",children:(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 198 93",className:"trucksvg",children:[(0,t.jsx)("path",{strokeWidth:3,stroke:"#282828",fill:"#F83D3D",d:"M135 22.5H177.264C178.295 22.5 179.22 23.133 179.594 24.0939L192.33 56.8443C192.442 57.1332 192.5 57.4404 192.5 57.7504V89C192.5 90.3807 191.381 91.5 190 91.5H135C133.619 91.5 132.5 90.3807 132.5 89V25C132.5 23.6193 133.619 22.5 135 22.5Z"}),(0,t.jsx)("path",{strokeWidth:3,stroke:"#282828",fill:"#7D7C7C",d:"M146 33.5H181.741C182.779 33.5 183.709 34.1415 184.078 35.112L190.538 52.112C191.16 53.748 189.951 55.5 188.201 55.5H146C144.619 55.5 143.5 54.3807 143.5 53V36C143.5 34.6193 144.619 33.5 146 33.5Z"}),(0,t.jsx)("path",{strokeWidth:2,stroke:"#282828",fill:"#282828",d:"M150 65C150 65.39 149.763 65.8656 149.127 66.2893C148.499 66.7083 147.573 67 146.5 67C145.427 67 144.501 66.7083 143.873 66.2893C143.237 65.8656 143 65.39 143 65C143 64.61 143.237 64.1344 143.873 63.7107C144.501 63.2917 145.427 63 146.5 63C147.573 63 148.499 63.2917 149.127 63.7107C149.763 64.1344 150 64.61 150 65Z"}),(0,t.jsx)("rect",{strokeWidth:2,stroke:"#282828",fill:"#FFFCAB",rx:1,height:7,width:5,y:63,x:187}),(0,t.jsx)("rect",{strokeWidth:2,stroke:"#282828",fill:"#282828",rx:1,height:11,width:4,y:81,x:193}),(0,t.jsx)("rect",{strokeWidth:3,stroke:"#282828",fill:"#DFDFDF",rx:"2.5",height:90,width:121,y:"1.5",x:"6.5"}),(0,t.jsx)("rect",{strokeWidth:2,stroke:"#282828",fill:"#DFDFDF",rx:2,height:4,width:6,y:84,x:1})]})}),(0,t.jsxs)("div",{className:"truckTires",children:[(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 30 30",className:"tiresvg",children:[(0,t.jsx)("circle",{strokeWidth:3,stroke:"#282828",fill:"#282828",r:"13.5",cy:15,cx:15}),(0,t.jsx)("circle",{fill:"#DFDFDF",r:7,cy:15,cx:15})]}),(0,t.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 30 30",className:"tiresvg",children:[(0,t.jsx)("circle",{strokeWidth:3,stroke:"#282828",fill:"#282828",r:"13.5",cy:15,cx:15}),(0,t.jsx)("circle",{fill:"#DFDFDF",r:7,cy:15,cx:15})]})]}),(0,t.jsx)("div",{className:"road"}),(0,t.jsx)("svg",{viewBox:"0 0 453.459 453.459",xmlns:"http://www.w3.org/2000/svg",id:"Capa_1",fill:"#000000",className:"lampPost",children:(0,t.jsx)("path",{d:"M252.882,0c-37.781,0-68.686,29.953-70.245,67.358h-6.917v8.954c-26.109,2.163-45.463,10.011-45.463,19.366h9.993 c-1.65,5.146-2.507,10.54-2.507,16.017c0,28.956,23.558,52.514,52.514,52.514c28.956,0,52.514-23.558,52.514-52.514 c0-5.478-0.856-10.872-2.506-16.017h9.992c0-9.354-19.352-17.204-45.463-19.366v-8.954h-6.149C200.189,38.779,223.924,16,252.882,16 c29.952,0,54.32,24.368,54.32,54.32c0,28.774-11.078,37.009-25.105,47.437c-17.444,12.968-37.216,27.667-37.216,78.884v113.914 h-0.797c-5.068,0-9.174,4.108-9.174,9.177c0,2.844,1.293,5.383,3.321,7.066c-3.432,27.933-26.851,95.744-8.226,115.459v11.202h45.75 v-11.202c18.625-19.715-4.794-87.527-8.227-115.459c2.029-1.683,3.322-4.223,3.322-7.066c0-5.068-4.107-9.177-9.176-9.177h-0.795 V196.641c0-43.174,14.942-54.283,30.762-66.043c14.793-10.997,31.559-23.461,31.559-60.277C323.202,31.545,291.656,0,252.882,0z M232.77,111.694c0,23.442-19.071,42.514-42.514,42.514c-23.442,0-42.514-19.072-42.514-42.514c0-5.531,1.078-10.957,3.141-16.017 h78.747C231.693,100.736,232.77,106.162,232.77,111.694z"})})]})})]})}function a(e){return e?e.replace(/(\(.*?\))\s*\((?:pack|PACK)\s+of\s+\d+\)/gi,(e,t)=>/\bpack\s+of\b/i.test(t)?t:e).replace(/(\bpack\s+of\s+\d+\b)\s*\((?:pack|PACK)\s+of\s+\d+\)/gi,"$1").trim():""}e.s(["default",0,function({id:e,name:c,price:d,originalPrice:x,discount:u,discountPercent:p,image:h,images:m,brand:f,rating:g,reviews:b,totalReviews:w,reviewCount:v,inStock:j=!0,maxStock:y=99,isAdded:k=!1,onAddToCart:N,href:C,showBestSeller:$,showFeatured:D,showSharkTank:F,showNewDrop:L,productType:M,horizontalOnMobile:A=!1,isGlass:B=!1,buttonColor:T}){let z=(0,s.useMemo)(()=>{if(Array.isArray(m)&&m.length>0)for(let e of m){let t="string"==typeof e?e:e?.imageUrl||e?.url;if(t&&"string"==typeof t&&""!==t.trim()&&"null"!==t&&"undefined"!==t&&"/placeholder.png"!==t)return t}if(h&&"string"==typeof h&&""!==h.trim()&&"null"!==h&&"undefined"!==h&&"/placeholder.png"!==h)return h;let e=(c||"").toLowerCase();return e.includes("10 pack")?"/combo-pack-10.png":e.includes("5 pack")?"/combo-pack-5.png":e.includes("15 pack")?"/combo-pack-15.png":e.includes("20 pack")?"/combo-pack-20.png":"/images/about/oats/oat1.png"},[m,h,c]),W=(0,s.useMemo)(()=>{if(Array.isArray(m)&&m.length>1){let e=m[1],t="string"==typeof e?e:e?.imageUrl||e?.url;if(t&&"string"==typeof t&&""!==t.trim()&&"null"!==t&&"undefined"!==t&&"/placeholder.png"!==t)return t}return null},[m]),R=(0,s.useMemo)(()=>x&&x>d?Math.round((x-d)/x*100):0,[x,d]);(0,s.useMemo)(()=>R>0?`${R}% off`:null,[R]);let P=(0,o.useRouter)(),{items:O,addItem:S,updateQuantity:_,removeItem:U,setCartDrawerOpen:H}=(0,n.useCart)(),I=O.find(t=>t.id===e),E=I?I.quantity:0,[q,K]=(0,s.useState)(!1),V=(0,s.useMemo)(()=>{if(null!=g&&""!==g){let e="string"==typeof g?parseFloat(g):Number(g);return isNaN(e)?0:e}return 0},[g]),Y=(0,s.useMemo)(()=>{let e=b??w??v;if(null!=e&&""!==e){let t="string"==typeof e?parseInt(e,10):Number(e);return isNaN(t)?0:t}return 0},[b,w,v]),X=(0,s.useMemo)(()=>{let e=[];return $&&e.push({text:"Best Seller",bg:"var(--primary)",textCol:"text-white"}),D&&e.push({text:"Featured",bg:"var(--secondary)",textCol:"text-white"}),L&&e.push({text:"New Drop",bg:"var(--discount-green)",textCol:"text-white"}),e},[$,D,L]),Z=e=>{if(0===X.length)return null;let s=e?"block sm:hidden flex justify-center mt-1 pointer-events-none select-none":`${A?"hidden sm:block":"block"} absolute top-3 left-3 z-10 pointer-events-none select-none`;return(0,t.jsx)("div",{className:s,children:1===X.length?(0,t.jsx)("div",{style:{backgroundColor:X[0].bg},className:`font-barlow font-bold uppercase text-[9.5px] tracking-wider h-5.5 px-3 whitespace-nowrap inline-flex items-center justify-center rounded-[4px] shadow-xs ${X[0].textCol}`,children:X[0].text}):(0,t.jsx)("div",{className:"badge-flip-container",children:(0,t.jsxs)("div",{className:"badge-flip-inner",children:[(0,t.jsx)("div",{style:{backgroundColor:X[0].bg},className:`badge-flip-front font-barlow font-bold whitespace-nowrap ${X[0].textCol}`,children:X[0].text}),(0,t.jsx)("div",{style:{backgroundColor:X[1].bg},className:`badge-flip-back font-barlow font-bold whitespace-nowrap ${X[1].textCol}`,children:X[1].text})]})})})},G=M?.toLowerCase()==="customize"||M?.toLowerCase()==="custom"||c?.toLowerCase().includes("build your own box")||c?.toLowerCase().includes("custom box")||"assorted-protein-box"===e,J=(c||"").match(/\d+/)||(e||"").match(/\d+/),Q=J?J[0]:null,ee=G?Q?`/combos/customize?size=${Q}&productId=${e}`:`/combos/customize?productId=${e}`:C;return(0,t.jsxs)("div",{className:`${B?"bg-white/20 backdrop-blur-md border-gray-800/30 hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)]":"bg-white border-[#9A624D] hover:shadow-[0_8px_25px_rgba(154,98,77,0.12)]"} select-none text-left relative group overflow-hidden rounded-[14px] border-[1.5px] transition-all duration-300 flex p-1 sm:p-2 ${A?"flex-row h-auto gap-0":"flex-col h-full"}`,children:[(0,t.jsx)("div",{className:`w-full ${A?"shrink-0 w-[121px] pb-2 pr-0":""}`,children:(0,t.jsxs)("div",{className:`${A?"w-[105px] h-[105px] sm:w-full sm:h-auto shrink-0 aspect-square rounded-[10px]":"w-full aspect-square rounded-[10px]"} overflow-hidden bg-warm-bg/10 relative transition-all duration-500 ease-out`,children:[Z(!1),(0,t.jsx)("div",{className:"absolute top-3 right-3 z-10 flex flex-col items-end gap-1.5 pointer-events-none",children:F&&(0,t.jsx)("div",{className:"bg-navy-blue border border-accent text-accent text-[9px] font-black uppercase tracking-tight px-1.5 py-0.5 text-center rounded-[3px] leading-tight select-none",children:"Shark Tank"})}),!j&&(0,t.jsx)("div",{className:"absolute inset-0 bg-black/45 backdrop-blur-xs flex items-center justify-center z-10 rounded-[10px] transition-all duration-500",children:(0,t.jsx)("span",{className:"bg-white text-black font-barlow font-black text-xs uppercase tracking-widest px-3 py-1.5 rounded-md",children:"Sold Out"})}),ee?(0,t.jsxs)(r.default,{href:ee,className:"block w-full h-full relative",children:[(0,t.jsx)("img",{src:z,alt:c,onError:e=>{let t=e.currentTarget;"/images/about/oats/oat1.png"!==t.src&&(t.src="/images/about/oats/oat1.png")},className:`w-full h-full object-cover absolute inset-0 transition-opacity duration-500 ease-in-out ${j?"transition-all duration-700 group-hover:scale-[1.05]":""} ${W?"group-hover:opacity-0":""}`}),W&&(0,t.jsx)("img",{src:W,alt:`${c} hover view`,onError:e=>{e.currentTarget.style.display="none"},className:`w-full h-full object-cover absolute inset-0 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 ${j?"group-hover:scale-[1.05]":""}`})]}):(0,t.jsxs)("div",{className:"w-full h-full relative",children:[(0,t.jsx)("img",{src:z,alt:c,onError:e=>{let t=e.currentTarget;"/images/about/oats/oat1.png"!==t.src&&(t.src="/images/about/oats/oat1.png")},className:`w-full h-full object-cover absolute inset-0 transition-opacity duration-500 ease-in-out ${j?"transition-all duration-700 group-hover:scale-[1.05]":""} ${W?"group-hover:opacity-0":""}`}),W&&(0,t.jsx)("img",{src:W,alt:`${c} hover view`,onError:e=>{e.currentTarget.style.display="none"},className:`w-full h-full object-cover absolute inset-0 transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100 ${j?"group-hover:scale-[1.05]":""}`})]})]})}),A&&Z(!0),(0,t.jsxs)("div",{className:`flex-1 flex flex-col pt-2 px-0.5 pb-0 ${A?"justify-between pl-3":""}`,children:[(0,t.jsxs)("div",{className:"flex-1 flex flex-col",children:[(0,t.jsxs)("div",{className:"flex items-center gap-1 mb-1.5 select-none",children:[(0,t.jsx)("div",{className:"flex items-center gap-0.5","aria-label":`${V} out of 5 stars`,children:Array.from({length:5},(e,s)=>{let r=V>=s+1;return(0,t.jsx)("svg",{className:`h-3.5 w-3.5 shrink-0 ${r?"text-secondary":"text-gray-300"}`,viewBox:"0 0 20 20",fill:"currentColor","aria-hidden":!0,children:(0,t.jsx)("path",{d:"M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"})},s)})}),(0,t.jsxs)("span",{className:"font-lexend text-[11px] sm:text-xs text-gray-800 font-medium",children:[Y," ",1===Y?"review":"reviews"]})]}),ee?(0,t.jsx)(r.default,{href:ee,className:"font-barlow font-bold text-xs sm:text-sm text-gray-900 leading-tight tracking-wide group-hover:text-primary line-clamp-2 mb-3 h-8 sm:h-9",children:a(c)}):(0,t.jsx)("span",{className:"font-barlow font-bold text-xs sm:text-sm text-gray-900 leading-tight tracking-wide line-clamp-2 mb-3 h-8 sm:h-9",children:a(c)}),(0,t.jsxs)("div",{className:"flex flex-col gap-1 mb-2 select-none",children:[(0,t.jsxs)("div",{className:"flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-700",children:[(0,t.jsx)("svg",{className:"w-3.5 h-3.5 text-[#8C4E35] shrink-0",fill:"currentColor",viewBox:"0 0 24 24",children:(0,t.jsx)("path",{fillRule:"evenodd",d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",clipRule:"evenodd"})}),(0,t.jsx)("span",{className:"font-lexend font-medium",children:"21g Protein"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-700",children:[(0,t.jsx)("svg",{className:"w-3.5 h-3.5 text-[#8C4E35] shrink-0",fill:"currentColor",viewBox:"0 0 24 24",children:(0,t.jsx)("path",{fillRule:"evenodd",d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",clipRule:"evenodd"})}),(0,t.jsx)("span",{className:"font-lexend font-medium",children:"5-7g Fiber"})]})]})]}),(0,t.jsxs)("div",{className:"mt-auto flex flex-col",children:[(0,t.jsxs)("div",{className:"flex items-center mb-2.5 w-full gap-1.5 flex-wrap",children:[(0,t.jsx)("span",{className:"font-barlow font-bold text-sm sm:text-lg text-gray-900 leading-none",children:(0,l.formatINR)(d)}),x&&x>d&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{className:"font-barlow font-medium text-xs text-gray-400 line-through leading-none",children:(0,l.formatINR)(x)}),(0,t.jsxs)("span",{className:"inline-flex items-center px-2 py-1 rounded-full bg-error text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wide leading-none select-none",children:[R,"% OFF"]})]})]}),j?q?(0,t.jsx)("div",{className:"w-full h-9 sm:h-10 flex items-center justify-center overflow-hidden relative select-none rounded-[10px] bg-primary/20",children:(0,t.jsx)("div",{className:"absolute transform scale-[0.4] origin-center",children:(0,t.jsx)(i,{})})}):E>0&&!G?(0,t.jsxs)("div",{className:`flex items-center justify-between w-full h-9 sm:h-10 px-2.5 rounded-[10px] text-secondary-foreground shadow-xs font-barlow font-bold text-xs sm:text-sm ${B?"bg-gray-950":"bg-secondary"}`,style:T?{backgroundColor:T}:void 0,children:[(0,t.jsx)("button",{onClick:t=>{t.stopPropagation(),t.preventDefault(),E>1?_(e,E-1):U(e)},className:"p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer flex items-center justify-center",children:(0,t.jsx)("svg",{className:"w-3 h-3 sm:w-3.5 sm:h-3.5",fill:"none",stroke:"currentColor",strokeWidth:3,viewBox:"0 0 24 24",children:(0,t.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M20 12H4"})})}),(0,t.jsx)("span",{className:"font-bold text-xs sm:text-sm w-6 text-center select-none",children:E}),(0,t.jsx)("button",{onClick:t=>{t.stopPropagation(),t.preventDefault(),E<y&&_(e,E+1)},className:"p-1 hover:bg-white/20 rounded-full transition-colors cursor-pointer flex items-center justify-center",children:(0,t.jsx)("svg",{className:"w-3 h-3 sm:w-3.5 sm:h-3.5",fill:"none",stroke:"currentColor",strokeWidth:3,viewBox:"0 0 24 24",children:(0,t.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",d:"M12 4v16m8-8H4"})})})]}):(0,t.jsx)("button",{onClick:t=>{if(t.stopPropagation(),t.preventDefault(),j){if(G)return void P.push(ee||"/combos/customize");K(!0),setTimeout(()=>{N?N(e):0===E&&S({id:e,type:M?.toLowerCase()==="combo"?"combo":"product",name:c,price:d,originalPrice:x,imageUrl:z,quantity:1,maxStock:y}),K(!1)},1200)}},className:`w-full h-9 sm:h-10 flex items-center justify-center rounded-[10px] font-carmos font-bold tracking-wider text-xs sm:text-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer shadow-xs uppercase ${B?"bg-gray-950 text-white hover:bg-gray-800":"bg-secondary text-secondary-foreground hover:bg-secondary/90"}`,style:T?{backgroundColor:T}:void 0,children:G?"BUILD YOUR BOX":"ADD TO CART"}):(0,t.jsx)("button",{disabled:!0,className:"w-full h-9 sm:h-10 flex items-center justify-center rounded-[10px] font-barlow font-extrabold tracking-wider text-xs sm:text-sm bg-gray-200 text-gray-400 cursor-not-allowed uppercase",children:"SOLD OUT"})]})]})]})}],36763)}]);