/* magic-cards-library (v2026.12.0) – library of object and card templates for Magic Cards
 * The card editor loads it only when the Library is opened (it does not slow down the dashboard).
 *
 * Template format (a .json file):
 * {
 *   magic_cards_template: 1,
 *   type: 'object' | 'card',
 *   meta: { id, name, description, author, version, tags[], license, min_version, created },
 *   slots: [{ id, domain, label, demo? }],     – placeholder entities; in the data they appear as @slot:ID@
 *   assets: [{ url, bytes, mime }],            – images embedded directly in the data (data URI)
 *   requires: { custom_cards: [] },
 *   payload: { objects[], state_defs? }  (object)   |   { config }  (card)
 * }
 * The "Community" tab loads the catalog (index.json) from a public GitHub repo (COMMUNITY.repo) and the templates from it.
 * "My templates" are stored for the user in HA (frontend/set_user_data), each under its own key + an index.
 */
(() => {
  if (window.MagicCardsLibrary) return;
  /* DOMPurify (https://github.com/cure53/DOMPurify), unchanged minified build, bundled so that nothing is loaded from another server. It cleans the HTML of imported templates. */
  const DOMPurify = (() => { const module = { exports: {} }, exports = module.exports;
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
(function(e,t){typeof exports==`object`&&typeof module<`u`?module.exports=t():typeof define==`function`&&define.amd?define([],t):(e=typeof globalThis<`u`?globalThis:e||self,e.DOMPurify=t())})(this,function(){"use strict";function e(e,t){this.v=e,this.k=t}function t(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function n(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&(o=n.return)!=null&&(o=o.call(n),Object(o)!==o))return}finally{if(l)throw i}}return s}}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function r(e,t){return n(e,t)||i(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function i(e,n){if(e){if(typeof e==`string`)return t(e,n);var r={}.toString.call(e).slice(8,-1);return r===`Object`&&e.constructor&&(r=e.constructor.name),r===`Map`||r===`Set`?Array.from(e):r===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?t(e,n):void 0}}function a(t){var n,r;function i(n,r){try{var o=t[n](r),s=o.value,c=s instanceof e;Promise.resolve(c?s.v:s).then(function(e){if(c){var r=n===`return`&&s.k?n:`next`;if(!s.k||e.done)return i(r,e);e=t[r](e).value}a(!!o.done,e)},function(e){i(`throw`,e)})}catch(e){a(2,e)}}function a(e,t){e===2?n.reject(t):n.resolve({value:t,done:e}),(n=n.next)?i(n.key,n.arg):r=null}this._invoke=function(e,t){return new Promise(function(a,o){var s={key:e,arg:t,resolve:a,reject:o,next:null};r?r=r.next=s:(n=r=s,i(e,t))})},typeof t.return!=`function`&&(this.return=void 0)}a.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},a.prototype.next=function(e){return this._invoke(`next`,e)},a.prototype.throw=function(e){return this._invoke(`throw`,e)},a.prototype.return=function(e){return this._invoke(`return`,e)};let o=Object.entries,s=Object.keys,c=Object.setPrototypeOf,l=Object.getPrototypeOf,u=Object.getOwnPropertyDescriptor,d=Object.freeze,f=Object.seal,p=Object.create,m=Reflect.apply,ee=Reflect.construct,h={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},g=A(Array.prototype.forEach),te=A(Array.prototype.lastIndexOf),ne=A(Array.prototype.pop),_=A(Array.prototype.push),re=A(Array.prototype.slice),ie=A(Array.prototype.splice),v=Array.isArray,ae=j(Set),oe=A(Set.prototype.add),se=A(Set.prototype.has),ce=A(Set.prototype.delete),le=j(Map),ue=A(Map.prototype.get),y=A(Map.prototype.set),b=A(String.prototype.toLowerCase),de=A(String.prototype.toString),et=A(String.prototype.match),x=A(String.prototype.replace),S=A(String.prototype.indexOf),tt=A(String.prototype.trim),C=A(Number.prototype.toString),nt=A(Boolean.prototype.toString),w=typeof BigInt>`u`?null:A(BigInt.prototype.toString),T=typeof Symbol>`u`?null:A(Symbol.prototype.toString),E=A(Object.prototype.hasOwnProperty),D=A(Object.prototype.toString),rt=RegExp.prototype.test,O=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),m(rt,e,[t])},k=j(TypeError);function A(e){return function(t){var n=[...arguments].slice(1);return m(e,t,n)}}function j(e){return function(){return ee(e,[...arguments])}}function M(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:b;if(c(e,null),!v(t))return e;let r=t.length;for(;r--;){let i=t[r];e[typeof i==`string`?n(i):i]=!0}return e}function it(e){let t=[];for(let n=0;n<e.length;n++)t[n]=E(e,n)?e[n]:null;return t}function at(e){let t=p(null);for(let i of o(e)){var n=r(i,2);let e=n[0],a=n[1];t[e]=v(a)?it(a):a&&typeof a==`object`&&a.constructor===Object?at(a):a}return t}function ot(e){let t=p(null),n=s(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function st(e){switch(typeof e){case`string`:return e;case`number`:return C(e);case`boolean`:return nt(e);case`bigint`:return w?w(e):`0`;case`symbol`:return T?T(e):`Symbol()`;case`undefined`:return D(e);case`function`:case`object`:{if(e===null)return D(e);let t=e,n=N(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:D(e)}return D(e)}default:return D(e)}}function N(e,t){for(;e!==null;){let n=u(e,t);if(n){if(n.get)return A(n.get);if(typeof n.value==`function`)return A(n.value)}e=l(e)}return function(){return null}}function ct(e,t){for(;e!==null;){let n=u(e,t);if(n)return n.get?A(n.get):null;e=l(e)}return null}function lt(e){if(!e)return!1;try{return O(e,``),!0}catch(e){return!1}}let ut=d(/* @__PURE__ */ `a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),dt=d(/* @__PURE__ */ `svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),en=d([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),tn=d([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),nn=d(/* @__PURE__ */ `math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),rn=d([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`none`]),an=d([`#text`]),on=d(/* @__PURE__ */ `accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),sn=d(/* @__PURE__ */ `accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),cn=d(/* @__PURE__ */ `accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),ln=d([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),un=f(/{{[\w\W]*|^[\w\W]*}}/g),dn=f(/<%[\w\W]*|^[\w\W]*%>/g),er=f(/\${[\w\W]*/g),tr=f(/{{|}}|\${|<%|%>/),nr=f(/[{}%$<]+$/g),rr=f(/[^\t\n\f\r ]/),ir=f(/\u0000/g),ar=f(/^data-[\-\w.\u00B7-\uFFFF]+$/),or=f(/^aria-[\-\w]+$/),sr=f(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),cr=f(/^(?:\w+script|data):/i),lr=f(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),ur=f(/^html$/i),dr=f(/^[a-z][.\w]*(-[.\w]+)+$/i),ei=f(/<[/\w!]/g),ti=f(/<[/\w]/g),ni=f(/<[/\w]|^-?>|--!?>|<!-$/g),ri=f(/<\/no(script|embed|frames)/i),ii=f(/\/>/i),ai=f(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),oi=f(/^[\r\n\t ]+/);function si(e){let t=e.getAttributes,n=e.getChildNodes,r=e.getParentNode,i=e.getShadowRoot,a=e.removeChild,o=e.MutationObserver,s=e.readNodeType,c=e.readNodeName,l=e.isDocumentFragment,u=e.stripAttributeNode,d=e.isPatchLinkageAttribute,f=e.transformCase,p=e.isAllowedAttribute,m=e.isSafeForXml,ee=e.getRemoved,te=e.createNodeIterator,ne=e.sanitizeNode,ie=e.runShadowNodeHooks,v=null,b=null,de=function(){return{visitedNodes:v,returnCounts:b}},et=function(){v=ae(),b=le()},x=function(e){v=e.visitedNodes,b=e.returnCounts},S=function(e,t){let r=arguments.length>2&&arguments[2]!==void 0&&arguments[2],a=[e];for(;a.length>0;){let e=a.pop();if(t(e)===!1)continue;if(r&&s(e)===h.element){let t=i(e);l(t)&&a.push(t)}let o=n(e);if(o)for(let e=o.length-1;e>=0;--e)a.push(o[e])}},tt=function(e,n){let r=t(e);if(r)for(let t=r.length-1;t>=0;--t){let i=r[t],a=i&&i.name;typeof a==`string`&&!(n&&p(a))&&u(e,i,a)}},C=function(e){S(e,e=>{s(e)===h.element&&tt(e,!0)})},nt=function(e){C(e);let t=n(e);t&&g(re(t),t=>{try{a(e,t)}catch(e){}}),s(e)===h.element&&tt(e,!1)},w=function(e){let t=[];return S(e,e=>{t.push(e)},!0),t},T=function(e){let t=null;return o&&g(e,e=>{s(e)===h.element&&f(c(e))===`selectedcontent`&&(t=t||new o(()=>void 0),t.observe(e,{childList:!0}))}),t},E=function(e){g(e.takeRecords(),e=>{g(e.addedNodes,C),g(e.removedNodes,C)}),e.disconnect()},D=function(e,t){let n=ae();g(w(e),e=>{s(e)===h.element&&oe(n,e)}),g(t,e=>{s(e)===h.element&&!se(n,e)&&tt(e,!0)})},rt=function(e,t){let n=!1;return g(ee(),t=>{t.element&&(n=n||t.element===e,C(t.element))}),D(e,t),n},A=function(e,t){nt(e),rt(e,t)},j=`the tree kept changing during in-place sanitization; refusing to return it`,M=function(e){if(!v)return;oe(v,e);let t=ue(b,e);if(t!==void 0){if(t>=8)throw k(j);y(b,e,t+1)}},it=function(e){v&&(ce(v,e),ue(b,e)===void 0&&y(b,e,0))},at=function(e,t,n,r){let i=te(e),a;for(;a=i.nextNode();)se(r,a)&&!se(v,a)&&(t&&ie(a),ne(a,n))};return{saveTracking:de,startTracking:et,restoreTracking:x,markVisited:M,unmarkVisited:it,neutralizeSubtree:C,neutralizePatchLinkage:function(e){m()&&S(e,t=>{let n=s(t);if(n===h.processingInstruction||n===h.comment&&O(ti,t.data)){let n=t===e?null:r(t);return n&&(_(ee(),{element:t}),a(n,t)),!1}if(n===h.element){let e=t,n=f(c(t));try{e.hasAttribute&&e.hasAttribute(`patchsrc`)&&e.removeAttribute(`patchsrc`),e.hasAttribute&&e.hasAttribute(`for`)&&d(`for`,n)&&e.removeAttribute(`for`)}catch(e){}}return!0})},collectLiveNodes:w,observeMirrorTargets:T,neutralizeMirrorCopies:E,sanitizeUnvisitedNodes:function(e,t){let n=v,r=null,i=()=>(r||(r=ae(),g(t,e=>{oe(r,e)})),r);for(let t=0;;t++){let r=w(e),a=[e],o=!1;if(g(r,e=>{s(e)===h.documentFragment?_(a,e):!o&&!se(n,e)&&(o=se(i(),e))}),!o)return;if(t>=8)throw k(j);g(a,(t,n)=>{at(t,n>0,e,i())})}},neutralizeDiscarded:rt,failClosed:A}}let ci=d(M({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),li=d(M({},[`textarea`,`title`])),ui=d(M({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),di=function(){return typeof window>`u`?null:window},ea=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch(e){return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},ta=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},P=function(e,t,n,r){return E(e,t)&&v(e[t])?M(r.base?ot(r.base):{},e[t],r.transform):n},na=function(e,t,n){let r=E(e,t)?e[t]:void 0;return r&&typeof r==`object`?at(r):n};function ra(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:di(),t=e=>ra(e);if(t.version=`3.5.2`,t.removed=[],!e||!e.document||e.document.nodeType!==h.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=e.HTMLTemplateElement,a=e.Node,o=e.Element,s=e.NodeFilter,c=e.DOMParser,l=e.MutationObserver,u=e.trustedTypes,m=o.prototype,ee=N(m,`removeChild`),ce=N(m,`removeAttributeNode`),le=N(m,`nextSibling`),ue=N(m,`closest`),y=N(m,`childNodes`),C=N(m,`parentNode`),nt=N(m,`shadowRoot`),w=N(m,`attributes`),T=a&&a.prototype?N(a.prototype,`nodeType`):null,D=a&&a.prototype?N(a.prototype,`nodeName`):null,rt=a&&a.prototype?N(a.prototype,`ownerDocument`):null,A=function(e){return T?T(e):e.nodeType},j=function(e){return D?D(e):e.nodeName},it=r.currentScript,ti=it&&D&&b(D(it))===`script`?it:null,ia=ct(m,`namespaceURI`),aa=function(e){return ia?ia(e):e.namespaceURI},oa=function(e){return A(e)===h.element?w(e):null};if(typeof i==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let F,I=``,sa,ca=!1,la=0,ua=function(){if(la>0)throw k(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},da=function(e,t){ua(),la++;try{return F[e](t)}finally{la--}},eo=function(e){return da(`createHTML`,e)},to=function(e){return da(`createScriptURL`,e)},no=function(e){return F&&dc?eo(e):e},ro=function(){return ca||(sa=ea(u,ti),ca=!0),sa},io=n,ao=io.implementation,oo=io.createNodeIterator,so=io.createDocumentFragment,co=io.getElementsByTagName,lo=r.importNode,L=ta();t.isSupported=!!ao&&typeof ao.createDocument==`function`;let uo=un,es=dn,ts=er,ns=ar,rs=or,is=cr,as=lr,os=dr,ss=sr,R=null,cs=M({},[...ut,...dt,...en,...nn,...an]),z=null,ls=M({},[...on,...sn,...cn,...ln]),B=null,us=null,ds=null,ec=null,tc=null,nc=!0,rc=!0,ic=!1,ac=!0,V=!1,H=!0,U=!1,oc=!1,sc=null,cc=null,lc=!1,W=!1,uc=!1,dc=!1,el=!0,tl=!1,nl=`user-content-`,rl=!0,il=!1,G=null,al=!1,K=null,ol=M({},/* @__PURE__ */ `annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),sl=null,cl=M({},[`audio`,`video`,`img`,`source`,`image`,`track`]),ll=null,ul=M({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),dl=`http://www.w3.org/1998/Math/MathML`,eu=`http://www.w3.org/2000/svg`,q=`http://www.w3.org/1999/xhtml`,tu=q,nu=null,ru=M({},[dl,eu,q],de),iu=d(M({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),au=null,ou=d(M({},[`annotation-xml`])),su=null,cu=d(p(null)),lu=M({},[`title`,`style`,`font`,`a`,`script`]),J=null,uu=[`application/xhtml+xml`,`text/html`],Y=null,du=null,ed=null,td=n.createElement(`form`),nd=function(e){return e instanceof RegExp||e instanceof Function},rd=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=at(e),J=uu.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,Y=J===`application/xhtml+xml`?de:b,R=P(e,`ALLOWED_TAGS`,cs,{transform:Y}),z=P(e,`ALLOWED_ATTR`,ls,{transform:Y}),nu=P(e,`ALLOWED_NAMESPACES`,ru,{transform:de}),ll=P(e,`ADD_URI_SAFE_ATTR`,ul,{transform:Y,base:ul}),sl=P(e,`ADD_DATA_URI_TAGS`,cl,{transform:Y,base:cl}),K=P(e,`FORBID_CONTENTS`,ol,{transform:Y}),us=P(e,`FORBID_TAGS`,p(null),{transform:Y}),ds=P(e,`FORBID_ATTR`,p(null),{transform:Y}),al=E(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?at(e.USE_PROFILES):e.USE_PROFILES:!1,nc=e.ALLOW_ARIA_ATTR!==!1,rc=e.ALLOW_DATA_ATTR!==!1,ic=e.ALLOW_UNKNOWN_PROTOCOLS||!1,ac=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,V=e.SAFE_FOR_TEMPLATES||!1,H=e.SAFE_FOR_XML!==!1,U=e.WHOLE_DOCUMENT||!1,W=e.RETURN_DOM||!1,uc=e.RETURN_DOM_FRAGMENT||!1,dc=e.RETURN_TRUSTED_TYPE||!1,lc=e.FORCE_BODY||!1,el=e.SANITIZE_DOM!==!1,tl=e.SANITIZE_NAMED_PROPS||!1,rl=e.KEEP_CONTENT!==!1,il=e.IN_PLACE||!1,ss=lt(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:sr,tu=typeof e.NAMESPACE==`string`?e.NAMESPACE:q,au=na(e,`MATHML_TEXT_INTEGRATION_POINTS`,iu),su=na(e,`HTML_INTEGRATION_POINTS`,ou);let t=na(e,`CUSTOM_ELEMENT_HANDLING`,cu);if(B=p(null),E(t,`tagNameCheck`)&&nd(t.tagNameCheck)&&(B.tagNameCheck=t.tagNameCheck),E(t,`attributeNameCheck`)&&nd(t.attributeNameCheck)&&(B.attributeNameCheck=t.attributeNameCheck),E(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(B.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),f(B),V&&(rc=!1),uc&&(W=!0),al&&((E(e,`ALLOWED_TAGS`)||E(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),R=M({},an),z=p(null),al.html===!0&&(M(R,ut),M(z,on)),al.svg===!0&&(M(R,dt),M(z,sn),M(z,ln)),al.svgFilters===!0&&(M(R,en),M(z,sn),M(z,ln)),al.mathMl===!0&&(M(R,nn),M(z,cn),M(z,ln))),ec=null,tc=null,E(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?ec=e.ADD_TAGS:v(e.ADD_TAGS)&&(R===cs&&(R=ot(R)),M(R,e.ADD_TAGS,Y))),E(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?tc=e.ADD_ATTR:v(e.ADD_ATTR)&&(z===ls&&(z=ot(z)),M(z,e.ADD_ATTR,Y))),E(e,`ADD_FORBID_CONTENTS`)&&v(e.ADD_FORBID_CONTENTS)&&(K===ol&&(K=ot(K)),M(K,e.ADD_FORBID_CONTENTS,Y)),rl&&(R[`#text`]=!0),U&&M(R,[`html`,`head`,`body`]),R.table&&(R.tbody=!0,delete us.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw k(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=F;F=e.TRUSTED_TYPES_POLICY;try{I=eo(``)}catch(e){throw F=t,e}}else e.TRUSTED_TYPES_POLICY===null?(F=void 0,I=``):(F===void 0&&(F=ro()),F&&typeof I==`string`&&(I=eo(``)));du=d(e)},id=M({},[...dt,...en,...tn]),ad=M({},[...nn,...rn]),od=function(e,t,n){return t===q?e===`svg`:t===dl?e===`svg`&&(n===`annotation-xml`||au[n]):!!id[e]},sd=function(e,t,n){return t===q?e===`math`:t===eu?e===`math`&&su[n]:!!ad[e]},cd=function(e,t,n){return t===eu&&!su[n]||t===dl&&!au[n]?!1:!ad[e]&&(lu[e]||!id[e])},ld=function(e){let t=aa(e),n=b(j(e)),r=C(e),i=tu,a=`template`;return r&&A(r)===h.element&&(i=aa(r),a=b(j(r))),nu[t]?t===eu?od(n,i,a):t===dl?sd(n,i,a):t===q?cd(n,i,a):J===`application/xhtml+xml`:!1},X=function(e){_(t.removed,{element:e}),Q.unmarkVisited(e);let n=e?C(e):null;if(!n)throw k(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`);ee(n,e)},ud=function(e,t,n){try{ce(e,t)}catch(t){try{e.removeAttribute(n)}catch(e){}}},Z=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch(e){r=null}if(_(t.removed,{attribute:r||null,from:n}),r)ud(n,r,e);else try{n.removeAttribute(e)}catch(e){}if(e===`is`){if(W||uc)try{X(n)}catch(e){}else try{n.setAttribute(e,``)}catch(e){}}},dd=function(e,t){return H?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Q=si({getAttributes:w,getChildNodes:y,getParentNode:C,getShadowRoot:nt,removeChild:ee,MutationObserver:l,readNodeType:A,readNodeName:j,isDocumentFragment:e=>tp(e),stripAttributeNode:ud,isPatchLinkageAttribute:dd,transformCase:e=>Y(e),isAllowedAttribute:e=>!!z[Y(e)],isSafeForXml:()=>H,getRemoved:()=>t.removed,createNodeIterator:e=>nf(e),sanitizeNode(e,t){am(e,t)},runShadowNodeHooks(e){$(L.uponSanitizeShadowNode,e,null)}}),ef=function(e){let t=y(e)[0];t&&b(j(t))===`remove`&&X(t)},tf=function(e){let t=null,r=null;if(lc)e=`<remove></remove>`+e;else{let t=et(e,oi);r=t&&t[0]}J===`application/xhtml+xml`&&tu===q&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=F?eo(e):e;if(tu===q)try{t=new c().parseFromString(i,J)}catch(e){}if(!t||!t.documentElement){t=ao.createDocument(tu,`template`,null);try{t.documentElement.innerHTML=i}catch(e){}}let a=t.body||t.documentElement;return lc&&ef(a),e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),tu===q?co.call(t,U?`html`:`body`)[0]:U?t.documentElement:a},nf=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=rt?rt(e):e.ownerDocument;return oo.call(n||e,e,(t?0:s.SHOW_ELEMENT)|s.SHOW_COMMENT|s.SHOW_TEXT|s.SHOW_PROCESSING_INSTRUCTION|s.SHOW_CDATA_SECTION,null)},rf=function(e){return e=x(e,uo,` `),e=x(e,es,` `),e=x(e,ts,` `)},af=function(e){var t;uf(e);let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`template`);n&&g(n,e=>{tp(e.content)&&af(e.content)})},of=M({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),sf=function(e){var t;if(J===`application/xhtml+xml`)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`table,tbody,thead,tfoot,tr,colgroup`);n&&n.length!==0&&g(n,t=>{g(re(y(t)),n=>{let r=A(n);if(!(r===h.text?O(rr,n.data):r===h.element&&!of[b(j(n))]))return;let i=t;for(;i&&b(j(i))!==`table`;)i=i===e?null:C(i);let a=i&&i!==e?C(i):null;if(a)try{a.insertBefore(n,i)}catch(e){}})})},cf=function(e){var t;if(J===`application/xhtml+xml`)return!1;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr`);if(!n||n.length===0)return!1;let r=!1;return g(n,e=>{if(r)return;let t=C(e),n=t&&A(t)===h.element?ue(t,`table,caption,td,th`):null;n&&b(j(n))!==`table`&&(r=!0)}),r},lf=function(e,t){return S(e,`{`)!==-1&&S(t,`{`)!==-1||S(e,`}`)!==-1&&S(t,`}`)!==-1||S(e,`$`)!==-1&&S(t,`{`)!==-1||S(e,`<`)!==-1&&S(t,`%`)!==-1||S(e,`%`)!==-1&&S(t,`>`)!==-1},uf=function(e){sf(e),e.normalize();let t=nf(e,!0),n=null,r=[],i=``,a=``,o=t.nextNode();for(;o;){let e=o.data;if(O(ir,e)&&(e=x(e,ir,``),o.data=e),O(tr,e)&&(e=rf(e),o.data=e),e&&A(o)===h.text){let t=e[0],s=e.slice(-1);if(S(`{}%$<`,s)!==-1&&(i+=s,_(r,o)),S(`{}%>`,t)!==-1&&(a+=t),n){let t=n.data,r=t[t.length-1]+e[0];O(tr,r)&&(n.data=rf(t+e[0]))}n=o}o=t.nextNode()}lf(i,a)&&cf(e)&&g(r,e=>{e.data=x(e.data,nr,``)})},df=function(e){let t=D?D(e):null;return typeof t!=`string`||Y(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==w(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==T(e)||e.childNodes!==y(e)},ep=function(e){if(!T||typeof e!=`object`||!e)return null;try{let t=T(e);return typeof t==`number`?t:null}catch(e){return null}},tp=function(e){return ep(e)===h.documentFragment},np=function(e){return ep(e)!==null};function $(e,n,r){e.length!==0&&g(e,e=>{e.call(t,n,r,du)})}let rp=function(e,t){let n=!!ui[t],r=!!ci[t];return!n&&!r&&!li[t]||aa(e)!==q?!1:n?e.hasChildNodes():np(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&O(ei,e.textContent)},ip=function(e,t,n,r){return!!(H&&n===h.element&&(t!==`body`||C(e)!==r)&&e.hasChildNodes()&&!np(e.firstElementChild)&&O(ei,e.textContent)&&O(ei,e.innerHTML)||H&&n===h.element&&rp(e,t)||n===h.processingInstruction||H&&n===h.comment&&O(ni,e.data))},ap=function(e,t){return e instanceof RegExp?O(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},op=function(e,t,n){if(!us[t]&&em(t)&&ap(B.tagNameCheck,t))return!1;if(rl&&!K[t]&&!K[b(t)]){let t=C(e),r=y(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],le(e))}}return X(e),!0},sp=function(e,t,n,r){return e.length===0?t:t===n||t===r?ot(t):t},cp=function(e,t){return e===t||C(e)!==null?!1:(il&&Q.neutralizeSubtree(e),Q.unmarkVisited(e),!0)},lp=function(e,n){if(Q.markVisited(e),$(L.beforeSanitizeElements,e,null),cp(e,n))return!0;if(df(e))return X(e),!0;let r=Y(j(e)),i=A(e);if(R=sp(L.uponSanitizeElement,R,cs,sc),$(L.uponSanitizeElement,e,{tagName:r,allowedTags:R}),cp(e,n))return!0;if(ip(e,r,i,n))return X(e),!0;if((us[r]||!R[r]&&!(ec&&ec(r)))&&op(e,r,n))return!0;if(i===h.element&&!ld(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&O(ri,e.innerHTML))return X(e),!0;if(V&&i===h.text){let n=e.textContent,r=rf(n);n!==r&&(_(t.removed,{element:e.cloneNode()}),e.textContent=r)}return $(L.afterSanitizeElements,e,null),cp(e,n)},up=function(e,t,r){if(ds[t]||dd(t,e)||el&&(t===`id`||t===`name`)&&(r in n||r in td))return!1;if(rc&&O(ns,t)||nc&&O(rs,t))return!0;if(!(z[t]||tc&&tc(t,e)))return em(e)&&ap(B.tagNameCheck,e)&&ap(B.attributeNameCheck,t,e)||t===`is`&&B.allowCustomizedBuiltInElements&&ap(B.tagNameCheck,r);if(ll[t])return!0;let i=x(r,as,``);return O(ss,i)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&S(r,`data:`)===0&&sl[e]||ic&&!O(is,i)?!0:!r},dp=M({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),em=function(e){return!dp[b(e)]&&O(os,e)},tm=function(e,t,n,r){if(F&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return eo(r);case`TrustedScriptURL`:return to(r)}return r},nm=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!df(e)||(X(e),!1)}catch(n){return Z(t,e),!1}},rm=function(e,t){return H&&O(ai,t)?!0:b(e)===`attributename`&&S(t,`href`)!==-1},im=function(e,n){if($(L.beforeSanitizeAttributes,e,null),cp(e,n))return;let r=oa(e);if(!r||df(e))return;z=sp(L.uponSanitizeAttribute,z,ls,cc);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:z,forceKeepAttr:void 0},a=r.length,o=Y(j(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=Y(s),d=l,f=s===`value`?d:tt(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,$(L.uponSanitizeAttribute,e,i),f=i.attrValue,tl&&(u===`id`||u===`name`)&&S(f,nl)!==0&&(Z(s,e,n),f=nl+f,p=!0),rm(s,f)?Z(s,e,n):i.forceKeepAttr||(i.keepAttr?!ac&&O(ii,f)?Z(s,e,n):(V&&(f=rf(f)),up(o,u,f)?(f=tm(o,u,c,f))!==d&&nm(e,s,c,f)&&p&&ne(t.removed):Z(s,e,n)):Z(s,e,n))}$(L.afterSanitizeAttributes,e,null),cp(e,n)},am=function(e,t){lp(e,t),im(e,t),tp(e.content)&&cm(e.content)},om=function(e){var t;if(!R.selectedcontent&&!ec)return;let n=(t=e.querySelectorAll)==null?void 0:t.call(e,`selectedcontent`);n&&n.length!==0&&g(re(n),e=>{let t=nf(e),n=t.nextNode();for(;n=t.nextNode();)am(n,e)})},sm=function(e){return G!==null&&se(G,e)},cm=function(e){G&&oe(G,e);let t=null,n=nf(e);for($(L.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if($(L.uponSanitizeShadowNode,t,null),am(t,e),A(t)===h.element){let e=nt(t);tp(e)&&!sm(e)&&(lm(e),cm(e))}om(e),V&&uf(e),$(L.afterSanitizeShadowDOM,e,null)},lm=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){sm(e.shadow)||cm(e.shadow);continue}let n=e.node,r=A(n)===h.element,i=y(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=D?D(n):null;if(typeof e==`string`&&Y(e)===`template`){let e=n.content;tp(e)&&t.push({node:e,shadow:null})}}if(r){let e=nt(n);tp(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},um=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(e||(e=``),typeof e!=`string`&&!np(e)&&typeof(e=st(e))!=`string`)throw k(`dirty is not a string, aborting`);if(!t.isSupported)return e;oc?(R=sc,z=cc):rd(n),ed=du,t.removed=[];let c=il&&typeof e!=`string`&&np(e),l=[],u=Q.saveTracking();if(G=np(e)?ae():null,c){Q.neutralizePatchLinkage(e),l=Q.collectLiveNodes(e);let t=j(e);if(typeof t==`string`){let n=Y(t);if(!R[n]||us[n])throw Q.failClosed(e,l),k(`root node is forbidden and cannot be sanitized in-place`)}if(df(e))throw Q.failClosed(e,l),k(`root node is clobbered and cannot be sanitized in-place`);Q.startTracking()}else if(np(e)){i=tf(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===h.element&&aa(a)===q;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),lm(i)}else{if(!W&&!V&&!U&&e.indexOf(`<`)===-1)return no(e);if(!(i=tf(e)))return W?null:dc?I:``}let d=c?e:i,f=null;try{c&&(f=Q.observeMirrorTargets(l),lm(e));let t=nf(d);for(;o=t.nextNode();)am(o,d);c?Q.sanitizeUnvisitedNodes(e,l):om(i)}catch(t){throw c&&Q.failClosed(e,l),t}finally{f&&Q.neutralizeMirrorCopies(f),Q.restoreTracking(u)}if(c){if(Q.neutralizeDiscarded(e,l))throw k(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return V&&af(e),e}if(W){if(V&&af(i),uc)for(s=so.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(z.shadowroot||z.shadowrootmode)&&(s=lo.call(r,s,!0)),s}V&&uf(i);let p=U?i.outerHTML:i.innerHTML;return U&&R[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&O(ur,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),no(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=ed,i=R,a=z,o=t.removed,s=G;ed=null;try{return um(e,n)}finally{ed=r,G=s,r&&(oc||rd(r),R=i,z=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};rd(e),oc=!0,sc=R,cc=z},t.clearConfig=function(){du=null,oc=!1,sc=null,cc=null,F=sa,I=``},t.isValidAttribute=function(e,t,n){du||rd({});let r=Y(e),i=Y(t);return typeof n==`string`&&(rm(t,n)||!ac&&O(ii,n))?!1:up(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&E(L,e)&&_(L[e],t)},t.removeHook=function(e,t){if(E(L,e)){if(t!==void 0){let n=te(L[e],t);return n===-1?void 0:ie(L[e],n,1)[0]}return ne(L[e])}},t.removeHooks=function(e){E(L,e)&&(L[e]=[])},t.removeAllHooks=function(){L=ta()},t}return ra()});
  return module.exports; })();
  const VERSION = '2026.12.384', FORMAT = 1;
  /* community (the catalog on GitHub, sharing) is turned off; turn on = true */
  const COMMUNITY_ENABLED = false;
  /* the Examples tab is turned off; turn on = true */
  const EXAMPLES_ENABLED = false;
  const KEY_IDX = 'magic_cards_lib_index', KEY_PRE = 'magic_cards_lib_';
  /* community catalog (GitHub): primarily raw.githubusercontent.com, jsDelivr as a backup; both allow CORS */
  const COMMUNITY = { repo: 'filipjurik/magic-cards-library', branch: 'main', ttl: 60 * 60 * 1000, cacheKey: 'mc-lib-community-index' };
  const COMM_BASES = ['https://raw.githubusercontent.com/' + COMMUNITY.repo + '/' + COMMUNITY.branch + '/', 'https://cdn.jsdelivr.net/gh/' + COMMUNITY.repo + '@' + COMMUNITY.branch + '/'];
  /* sharing to the community: the rules must match the check in the repo (scripts/validate.py) */
  const GH_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
  const LICENSES = [['MIT', 'MIT – anyone may use it freely'], ['CC-BY-4.0', 'CC BY 4.0 – use with attribution'], ['CC-BY-SA-4.0', 'CC BY-SA 4.0 – with attribution, modifications under the same license'], ['CC0-1.0', 'CC0 – no restrictions']];
  const PUB_MAX = 3000000, PUB_URL_MAX = 6500;
  const SECRET_CHECKS = [['access token (JWT)', /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./], ['Bearer-type token', /Bearer\s+[A-Za-z0-9._-]{20,}/i], ['password or key', /(?:token|api[_-]?key|password|secret)"?\s*[:=]\s*"?[A-Za-z0-9+/_-]{16,}/i], ['private IP address', /\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/]];
  const COMM_PATH = /^templates\/[A-Za-z0-9-]+\/[a-z0-9-]+\/(template\.json|preview\.png)$/;
  const MAX_IMG = 400 * 1024, MAX_IMG_TOTAL = 2 * 1024 * 1024, MAX_SAVE = 3.5 * 1024 * 1024, MAX_IMPORT = 8 * 1024 * 1024;
  const VIEW_BG = ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat'];
  const STATIC_DOMAINS = ['air_quality', 'alarm_control_panel', 'automation', 'binary_sensor', 'button', 'calendar', 'camera', 'climate', 'counter', 'cover', 'date', 'datetime', 'device_tracker', 'event', 'fan', 'group', 'humidifier', 'image', 'input_boolean', 'input_button', 'input_datetime', 'input_number', 'input_select', 'input_text', 'lawn_mower', 'light', 'lock', 'media_player', 'number', 'person', 'remote', 'scene', 'schedule', 'script', 'select', 'sensor', 'siren', 'sun', 'switch', 'text', 'time', 'timer', 'todo', 'update', 'vacuum', 'valve', 'water_heater', 'weather', 'zone'];
  const BAD_ATTR = /^(entity_picture|entity_picture_local|access_token|latitude|longitude|gps_accuracy|ip_address|mac|ssid|bssid|password|token|url)/i;
  /* actions that call a service or leave Home Assistant (the last three are keypad actions): a list of dangerous services could always be bypassed */
  const CALLS = /^(toggle|perform-action|call-service|fire-dom-event|url|service|alarm|entity)$/;
  const IMG_RE = /(?:https?:\/\/[^\/"'\\\s)]+)?(?:\/local\/|\/api\/image\/serve\/|\/media\/local\/)[^"'\\\s)]+/g;
  const IMG_EXT = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)(\?[^"]*)?$/i;
  const DATA_OK = /^data:image\/(png|jpe?g|gif|webp|svg\+xml|avif|bmp|x-icon|vnd\.microsoft\.icon)[;,]/i;
  const DATA_STRICT = /^data:image\/(png|jpe?g|gif|webp|svg\+xml|avif|bmp|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]*$/i;
  const slug = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'sablona';
  const kb = (n) => (n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' kB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB');
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const clone = (o) => JSON.parse(JSON.stringify(o === undefined ? null : o));
  const verCmp = (a, b) => { const x = String(a || '0').split('.').map(Number), y = String(b || '0').split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };

  /* ═════════════ pure logic (no UI) ═════════════ */
  const deepWalk = (v, fn, key, parent) => {
    fn(v, key, parent);
    if (Array.isArray(v)) v.forEach((x, i) => deepWalk(x, fn, i, v));
    else if (isObj(v)) Object.keys(v).forEach((k) => deepWalk(v[k], fn, k, v));
  };
  const entityRe = (hass) => {
    const ds = new Set(STATIC_DOMAINS);
    Object.keys((hass && hass.states) || {}).forEach((e) => ds.add(e.split('.')[0]));
    return new RegExp('\\b(?:' + [...ds].sort((a, b) => b.length - a.length).join('|') + ')\\.[a-z0-9_]+\\b', 'g');
  };
  /* finds entities in the JSON text: those existing in HA + those that are the value of an "entity…" field. Other "similar" ones are returned as unresolved. */
  function detectEntities(text, payload, hass) {
    const states = (hass && hass.states) || {}, svc = (hass && hass.services) || {};
    const keyed = new Set(), found = [], seen = new Set(), unres = new Set();
    deepWalk(payload, (v, k) => {
      if (typeof k === 'string' && /entit/i.test(k)) {
        (Array.isArray(v) ? v : [v]).forEach((s) => { if (typeof s === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(s)) keyed.add(s); });
      }
    });
    const re = entityRe(hass); let m;
    while ((m = re.exec(text))) {
      const e = m[0]; if (seen.has(e)) continue;
      const [d, n] = e.split('.');
      if (states[e] || keyed.has(e)) { seen.add(e); found.push(e); }
      else if (!(svc[d] && svc[d][n])) { seen.add(e); unres.add(e); }
    }
    keyed.forEach((e) => { if (!seen.has(e)) { seen.add(e); found.push(e); } });
    return { found, unresolved: [...unres] };
  }
  function demoOf(st) {
    if (!st) return undefined;
    const out = {};
    Object.keys(st.attributes || {}).forEach((k) => {
      if (BAD_ATTR.test(k)) return;
      const v = st.attributes[k];
      if (typeof v === 'string' && v.length > 200) return;
      if (v && typeof v === 'object' && JSON.stringify(v).length > 300) return;
      out[k] = v;
    });
    return { state: String(st.state), attributes: out };
  }
  const replaceEntities = (text, hass, map) => {
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    if (!keys.length) return text;
    return text.replace(new RegExp('\\b(?:' + keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'g'), (e) => map[e]);
  };
  const TOKEN_RE = /@slot:([a-z0-9_]+)@/g;
  const applyMap = (text, map) => text.replace(TOKEN_RE, (m, id) => (Object.prototype.hasOwnProperty.call(map, id) && map[id] !== undefined ? map[id] : m));
  /* drops empty entities from the values (an unfilled slot) */
  function cleanEmpty(p) {
    deepWalk(p, (v, k, par) => {
      if (isObj(v)) { Object.keys(v).forEach((kk) => { if (/^entity(_id)?$/.test(kk) && v[kk] === '') delete v[kk]; }); }
      else if (Array.isArray(v) && typeof k === 'string' && /entit/i.test(k)) { for (let i = v.length - 1; i >= 0; i--) if (v[i] === '') v.splice(i, 1); }
    });
    return p;
  }
  /* images in the data may only be safe data URI images */
  function scrub(p) {
    deepWalk(p, (v, k, par) => {
      if (typeof v === 'string' && v.indexOf('data:') >= 0 && par !== undefined) {
        if (/^data:/i.test(v.trim()) && !DATA_OK.test(v.trim())) par[k] = '';
        else if (!/^data:/i.test(v.trim())) par[k] = v.replace(/url\(\s*(['"]?)(data:[^)'"]*)\1\s*\)/gi, (m, q, u) => (DATA_OK.test(u.trim()) ? m : 'none'));
      }
    });
    return p;
  }
  /* a text that is a template, or becomes one when the card removes characters from it (CSS values lose ; { } quotes ...) */
  const isTpl = (s) => s.replace(/["'<>;{}\\]/g, '').indexOf('[[[') >= 0;
  /* entities whose control on the card is as sensitive as an action */
  const RISKY_ENT = /^\s*(lock|alarm_control_panel|script|automation|siren|cover|valve|button|input_button)\.[a-z0-9_]+\s*$/i;
  const isEntKey = (k) => /^(entity|entity_id|target|\$set)$/.test(k);
  /* one id or several separated by commas (HA takes the list apart); as an entity, "all" means every entity */
  const riskyEnt = (v, k) => String(v).split(',').some((x) => RISKY_ENT.test(x) || (/^(entity|entity_id|target)$/.test(String(k)) && /^\s*all\s*$/i.test(x)));
  /* removes JS templates [[[ … ]]] and actions */
  function stripCode(p) {
    deepWalk(p, (v, k) => {
      /* strings and action objects that are directly items of a list (e.g. a card's entities: [ '[[[ ... ]]]' ]) */
      if (Array.isArray(v)) { for (let i = v.length - 1; i >= 0; i--) { const x = v[i]; if ((typeof x === 'string' && (isTpl(x) || riskyEnt(x, k))) || (isObj(x) && typeof x.action === 'string' && x.action !== 'none')) v.splice(i, 1); } return; }
      if (!isObj(v)) return;
      delete v.extra; /* merged over the finished card: it could give it another action */
      if (v.kind === 'template' && v.value !== undefined) v.value = ''; /* a state condition written in JavaScript (no [[[ ]]] markers): it never matches then. Any type: the card turns it into text */
      Object.keys(v).forEach((k) => {
        const x = v[k];
        if (typeof x === 'string' && (isTpl(x) || (isEntKey(k) && riskyEnt(x, k)))) delete v[k];
        else if (isObj(x) && typeof x.action === 'string' && x.action !== 'none' && k !== 'cond') delete v[k];
      });
    });
    return p;
  }
  /* HTML of an imported template. Every text of the configuration may end up in innerHTML, so the preview and "Import without JS templates" clean all of them. */
  const HTMLISH = /<[a-z!\/?]/i;
  const FREE_KEYS = /^(text|name|label|title|description|pre|post|sep|message)$/i;
  /* a data: image address may be left as it is only when the WHOLE value is one: nothing that could start a tag or end an attribute */
  const isDataUrl = (s) => /^\s*data:image\/[a-z0-9.+-]+[;,][^<>"']*$/i.test(s);
  const SVG_KEYS = /^(mk|raw|defs|animRaw)$/; /* SVG markup of an SVG object: cleaned as SVG (DOMPurify would parse the fragments as HTML and drop them) */
  /* does this HTML run code? (parsed in an inert <template>, nothing runs there) */
  function unsafeHtml(s) {
    if (!HTMLISH.test(s) || isDataUrl(s)) return false;
    const t = document.createElement('template'); t.innerHTML = '<span>' + s + '</span>'; /* parsed the way the card writes it: an unfinished tag is completed by what follows */
    return [...t.content.querySelectorAll('*')].some((el) => /^(script|noscript|iframe|object|embed|foreignobject|form|meta|base|link)$/i.test(el.localName)
      || [...el.attributes].some((a) => /^on/i.test(a.name) || /^(javascript|vbscript|data:text)/i.test(a.value.replace(/[\u0000-\u0020]/g, ''))));
  }
  /* links written in the HTML (or SVG) of a text: a click leaves Home Assistant, so they need consent like an action. "#…" stays inside the page. */
  const linkAttrs = (el) => (/^(a|area)$/i.test(el.localName) ? [...el.attributes].filter((a) => /^(xlink:)?href$/i.test(a.name) && !/^\s*#/.test(a.value)) : []);
  const noLinks = (el) => linkAttrs(el).forEach((a) => el.removeAttributeNode(a));
  const noSvgLinks = (svg) => svg.querySelectorAll('*').forEach(noLinks);
  function linksIn(s) {
    if (!HTMLISH.test(s) || isDataUrl(s)) return [];
    const t = document.createElement('template'); t.innerHTML = '<span>' + s + '</span>';
    return [...t.content.querySelectorAll('*')].flatMap((el) => linkAttrs(el).map((a) => a.value.trim()));
  }
  /* themes are differences from the base: they could add a piece of a JavaScript condition to the shared state definitions, or replace the whole configuration */
  function safeThemes(p) {
    /* $set / $arr / $del are read by the card even with other keys beside them - the checks must not be fooled by that */
    const odd = (x) => !!x && typeof x === 'object' && ((!Array.isArray(x) && ('$set' in x || '$arr' in x || '$del' in x) && Object.keys(x).length > 1) || Object.values(x).some(odd));
    deepWalk(p, (v) => {
      if (!isObj(v) || !isObj(v.themes)) return;
      Object.keys(v.themes).forEach((n) => { const d = v.themes[n]; if (!isObj(d) || '$set' in d || '$arr' in d || '$del' in d || odd(d)) delete v.themes[n]; else delete d.state_defs; });
    });
    return p;
  }
  function cleanHtml(p, cleanSvg) {
    deepWalk(p, (v) => {
      if (!v || typeof v !== 'object') return;
      Object.keys(v).forEach((k) => {
        const x = v[k];
        if (typeof x !== 'string' || /^\s*\[\[\[/.test(x) || isDataUrl(x)) return;
        if (isScriptUrl(k, x)) { v[k] = ''; return; }
        if (HTMLISH.test(x) && SVG_KEYS.test(k)) {
          if (!cleanSvg) v[k] = '';
          else if (k === 'mk') v[k] = cleanSvg(x, noSvgLinks);
          else v[k] = cleanSvg('<svg xmlns="http://www.w3.org/2000/svg">' + x + '</svg>', noSvgLinks).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
        } else if (HTMLISH.test(x)) {
          DOMPurify.addHook('afterSanitizeAttributes', noLinks);
          try { v[k] = DOMPurify.sanitize(x, { ADD_TAGS: ['ha-icon', 'style'], ADD_ATTR: ['icon'], FORCE_BODY: true }); } finally { DOMPurify.removeHook('afterSanitizeAttributes'); }
        }
        else if (!FREE_KEYS.test(k) && x.indexOf('[[[') < 0) v[k] = x.replace(/"/g, "'"); /* other values must not be able to end an attribute */
      });
    });
    return p;
  }
  /* embedded cards of other authors may run JavaScript from their own configuration: the preview shows a placeholder instead */
  function hideCards(p) {
    deepWalk(p, (v) => { if (isObj(v) && v.kind === 'card') { v.kind = 'text'; v.text = 'Embedded card (not shown in the preview)'; delete v.card; delete v.ostates; } });
    return p;
  }
  /* Cards that bring their own behaviour: every custom card (it may run JavaScript from its configuration, with or without [[[ ]]]) and the iframe card
     (a web page). Only the Magic Cards card and popup are ours; "mcd2-card" is NOT excluded, it takes a raw configuration with JavaScript conditions.
     Looked for in any "type" (also inside a theme difference), so it does not matter where the card is put. */
  const OWN_CARD = /^custom:(magic-cards|magic-cards-popup)$/;
  const embeddedType = (k, x) => {
    if (typeof x !== 'string' || FREE_KEYS.test(k)) return '';
    const s = x.trim();
    if (/^custom:\S+$/.test(s)) return OWN_CARD.test(s) ? '' : s;
    return (k === 'type' || k === '$set') && s === 'iframe' ? s : '';
  };
  /* a whole value that is a script address (a link, the address of an iframe ...) */
  const isScriptUrl = (k, x) => !FREE_KEYS.test(k) && /^(javascript:|vbscript:|data:text\/)/i.test(x.replace(/[\u0000-\u0020]/g, ''));
  /* "Import without JS templates and actions": embedded cards are replaced too */
  const CARD_NOTE = 'Embedded card removed (imported without code and actions).';
  function dropEmbedded(p) {
    const note = () => ({ type: 'markdown', content: CARD_NOTE });
    deepWalk(p, (v) => {
      if (!v || typeof v !== 'object') return;
      if (isObj(v) && v.kind === 'card') { v.card = note(); delete v.ostates; }
      else if (isObj(v) && embeddedType('type', Array.isArray(v.type) ? String(v.type) : v.type)) { Object.keys(v).forEach((k) => delete v[k]); Object.assign(v, note()); return; }
      Object.keys(v).forEach((k) => { if (embeddedType(k, v[k])) v[k] = 'markdown'; });
    });
    return p;
  }
  /* a theme is a list of differences: { $set: value } stands for the value */
  const unwrap = (x) => {
    if (Array.isArray(x)) return x.map(unwrap);
    if (!isObj(x)) return x;
    if ('$set' in x && Object.keys(x).length === 1) return unwrap(x.$set);
    const r = {}; Object.keys(x).forEach((k) => { r[k] = unwrap(x[k]); }); return r;
  };
  /* "Import without ...": a theme that brings code, actions or cards is left out as a whole */
  function dropThemes(p, core, hass) {
    deepWalk(p, (v) => {
      if (!isObj(v) || !isObj(v.themes)) return;
      Object.keys(v.themes).forEach((n) => { const R = analyze({ type: 'card', payload: { config: unwrap(v.themes[n]) }, meta: {} }, core, hass); if (R.templates.length || R.html.length || R.actions.length || R.customCards.length) delete v.themes[n]; });
    });
    return p;
  }
  function analyze(tpl, core, hass) {
    const R = { templates: [], html: [], actions: [], urls: [], customCards: [], unknownKinds: [], images: 0, imageBytes: 0, minVersion: false, needsConsent: false };
    const text = JSON.stringify(tpl.payload);
    const top = tpl.type === 'card' ? (tpl.payload.config && tpl.payload.config.objects) : tpl.payload.objects;
    const kw = (list) => (Array.isArray(list) ? list : []).forEach((o) => { if (isObj(o)) { if (typeof o.kind === 'string' && core.KIND_LABEL && !core.KIND_LABEL[o.kind]) R.unknownKinds.push(o.kind); kw(o.children); } });
    kw(top);
    const seenA = new Set(), seenP = new Set();
    const cut = (s) => (s.length > 170 ? s.slice(0, 170) + '…' : s);
    /* the walk keeps the path of every finding, so the same place is listed once */
    const emb = new Set();
    const add0 = (s) => { R.html.push(s); };
    const look = (v, path, first, key) => {
      const add = (list, kind, s) => { if (!seenP.has(kind + path)) { seenP.add(kind + path); list.push(s); } };
      if (typeof v === 'string') {
        if (isTpl(v)) add(R.templates, 't', cut(v));
        if (isEntKey(String(key)) && riskyEnt(v, key) && !seenA.has('controls ' + v)) { seenA.add('controls ' + v); R.actions.push({ label: 'controls ' + v, risky: true }); }
        if (unsafeHtml(v) || isScriptUrl(String(key), v)) add(R.html, 'h', cut(v));
        linksIn(v).forEach((u) => { const lab = 'opens link ' + (u.length > 80 ? u.slice(0, 80) + '…' : u); if (!seenA.has(lab)) { seenA.add(lab); R.actions.push({ label: lab, risky: true }); } });
        const et = embeddedType(String(key), v); if (et) emb.add(et);
        if (first && /^data:image\//i.test(v.trim())) { R.images++; R.imageBytes += v.length; }
        return;
      }
      if (!v || typeof v !== 'object') return;
      if (isObj(v)) {
        /* "Extra configuration" is merged over the finished card: it can change its actions without an action being written here */
        if (isObj(v.extra) && Object.keys(v.extra).length && !seenA.has('extra')) { seenA.add('extra'); R.actions.push({ label: 'extra configuration (overrides card settings)', risky: true }); }
        /* every embedded card: built-in HA cards have their own buttons and service calls */
        if (v.kind === 'card') emb.add(String((v.card && v.card.type) || 'card'));
        if (key === 'card' && v.type) emb.add(String(v.type));
        if (Array.isArray(v.type) && embeddedType('type', String(v.type))) emb.add(String(v.type));
        if (v.kind === 'template' && v.value != null && String(v.value).trim()) add(R.templates, 'c', 'State condition: ' + cut(String(v.value)));
        if (typeof v.action === 'string' && v.action !== 'none') {
          const svc = String(v.perform_action || v.service || '');
          const lab = v.action + (svc ? ': ' + svc : '') + (v.url_path ? ': ' + v.url_path : '') + (v.navigation_path ? ': ' + v.navigation_path : '') + (v.popup ? ': ' + v.popup : '');
          if (!seenA.has(lab)) { seenA.add(lab); R.actions.push({ label: lab, risky: CALLS.test(v.action) }); }
        }
      }
      Object.keys(v).forEach((k) => look(v[k], path + '/' + k, first, Array.isArray(v) ? key : k));
    };
    look(tpl.payload, '', true);
    const cfg0 = tpl.payload.config;
    if (core.thEff && isObj(cfg0) && isObj(cfg0.themes)) Object.keys(cfg0.themes).forEach((n) => { try { look(core.thEff(cfg0, n), '', false); } catch (e) { add0('A theme that cannot be read: ' + n); } });
    const domains = {}; (Array.isArray(tpl.slots) ? tpl.slots : []).forEach((s) => { if (isObj(s) && /^[a-z_]+$/.test(String(s.domain))) domains[s.id] = s.domain; });
    look(safeParse(text.replace(TOKEN_RE, (m, id) => (domains[id] ? domains[id] + '.your_entity' : m))), '', false);
    look(unwrap(tpl.payload), '', false); /* what the themes set */
    /* the content as it can end up after the import: entity slots left empty, comments and tags removed by the cleaning - both can join pieces into a template */
    const emptied = safeParse(text.replace(TOKEN_RE, ''));
    look(emptied, '', false);
    look(cleanHtml(clone(emptied), core.cleanSvg), '', false);
    look(unwrap(cleanHtml(clone(emptied), core.cleanSvg)), '', false);
    const noData = text.replace(/data:[^"]*/g, '');
    const hosts = new Set(); let m; const ure = /https?:\/\/([^\/"'\\\s)]+)/g;
    while ((m = ure.exec(noData))) { if (!/\.(w3|xmlns)\./.test(m[1]) && m[1] !== 'www.w3.org') hosts.add(m[1]); }
    R.urls = [...hosts];
    emb.forEach((n) => R.customCards.push({ type: n, present: !n.startsWith('custom:') || !!customElements.get(n.slice(7)) }));
    R.unknownKinds = [...new Set(R.unknownKinds)];
    R.minVersion = !!(tpl.meta && tpl.meta.min_version && verCmp(tpl.meta.min_version, core.VERSION) > 0);
    R.needsConsent = R.templates.length > 0 || R.html.length > 0 || R.actions.some((a) => a.risky) || R.customCards.length > 0;
    return R;
  }
  /* keys that would lead a later write (deepMerge, laySet, theme differences) into Object.prototype, which every object inherits. Also inside a dotted path ("css.__proto__.kind"). */
  const BAD_KEY = /(^|\.)(__proto__|constructor|prototype)(\.|$)/;
  /* every text of an imported template is parsed with this - also after the slots are filled in: an emptied slot can join pieces into such a name */
  const safeParse = (text) => JSON.parse(text, (k, v) => (BAD_KEY.test(k) ? undefined : v === '__proto__' ? '' : v));
  function validate(tpl) {
    if (!isObj(tpl) || typeof tpl.magic_cards_template !== 'number') throw new Error('This is not a Magic Cards template (“magic_cards_template” is missing).');
    if (tpl.magic_cards_template > FORMAT) throw new Error('The template is in a higher format version (' + tpl.magic_cards_template + '). Update Magic Cards.');
    if (tpl.type !== 'object' && tpl.type !== 'card') throw new Error('Unknown template type: ' + tpl.type);
    if (!isObj(tpl.payload)) throw new Error('The template has no content (“payload”).');
    if (tpl.type === 'object' && !(Array.isArray(tpl.payload.objects) && tpl.payload.objects.length && tpl.payload.objects.every(isObj))) throw new Error('The object template contains no object.');
    if (tpl.type === 'card' && !isObj(tpl.payload.config)) throw new Error('The card template contains no configuration.');
    tpl.payload = safeParse(JSON.stringify(tpl.payload));
    tpl.meta = isObj(tpl.meta) ? tpl.meta : {};
    if (!tpl.meta.name) tpl.meta.name = tpl.type === 'card' ? 'Card' : 'Object';
    if (!tpl.meta.id) tpl.meta.id = 'local/' + slug(tpl.meta.name);
    tpl.slots = Array.isArray(tpl.slots) ? tpl.slots.filter((s) => isObj(s) && /^[a-z0-9_]+$/.test(s.id || '')) : [];
    if (!Array.isArray(tpl.meta.tags)) tpl.meta.tags = [];
    return tpl;
  }
  /* examples from the helper (a config with placeholder entities domena.priklad) → template */
  function exampleToTpl(ex) {
    const text = JSON.stringify(ex.config), hold = [...new Set(text.match(/\b[a-z_]+\.priklad\b/g) || [])];
    const slots = hold.map((e, i) => ({ id: 's' + (i + 1), domain: e.split('.')[0], label: 'Entity (' + e.split('.')[0] + ')' }));
    let t = text; hold.forEach((e, i) => { t = t.split(e).join('@slot:s' + (i + 1) + '@'); });
    return { magic_cards_template: FORMAT, type: 'card', meta: { id: 'priklady/' + ex.id, name: ex.name, description: ex.desc || '', author: 'Magic Cards', icon: ex.icon, version: '1.0.0', tags: [] }, slots, assets: [], payload: { config: JSON.parse(t) } };
  }

  /* ═════════════ My templates (user_data in HA) ═════════════ */
  const ws = (hass, msg) => { if (!hass || !hass.callWS) return Promise.reject(new Error('Home Assistant is not connected.')); return hass.callWS(msg); };
  async function listMine(hass) { const r = await ws(hass, { type: 'frontend/get_user_data', key: KEY_IDX }); return Array.isArray(r && r.value) ? r.value : []; }
  async function getMine(hass, key) { const r = await ws(hass, { type: 'frontend/get_user_data', key }); return r && r.value; }
  async function saveMine(hass, tpl, mode) {
    const text = JSON.stringify(tpl);
    if (text.length > MAX_SAVE) throw new Error('The template is too large (' + kb(text.length) + '). The limit for storing in HA is about ' + kb(MAX_SAVE) + ' – export it to a file or create it without embedded images.');
    let idx = await listMine(hass);
    let ent = idx.find((e) => e.id === tpl.meta.id);
    if (ent && mode === 'new') { let n = 2; const base = tpl.meta.id; while (idx.some((e) => e.id === base + '-' + n)) n++; tpl.meta.id = base + '-' + n; ent = null; }
    const key = ent ? ent.key : KEY_PRE + Math.random().toString(36).slice(2, 10);
    await ws(hass, { type: 'frontend/set_user_data', key, value: tpl });
    const entry = { key, id: tpl.meta.id, name: tpl.meta.name, type: tpl.type, description: tpl.meta.description || '', tags: tpl.meta.tags || [], version: tpl.meta.version || '', author: tpl.meta.author || '', updated: new Date().toISOString(), size: text.length };
    idx = idx.filter((e) => e.key !== key); idx.unshift(entry);
    await ws(hass, { type: 'frontend/set_user_data', key: KEY_IDX, value: idx });
    return entry;
  }
  async function deleteMine(hass, key) {
    let idx = await listMine(hass);
    idx = idx.filter((e) => e.key !== key);
    await ws(hass, { type: 'frontend/set_user_data', key: KEY_IDX, value: idx });
    await ws(hass, { type: 'frontend/set_user_data', key, value: null });
  }
  const findMine = async (hass, id) => (await listMine(hass)).find((e) => e.id === id);

  /* ═════════════ Community (catalog on GitHub) ═════════════ */
  async function commFetch(path) {
    let last;
    for (const base of COMM_BASES) {
      try {
        const r = await fetch(base + path, { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const t = await r.text();
        if (t.length > MAX_IMPORT) throw new Error('The file is too large.');
        return t;
      } catch (e) { last = e; }
    }
    throw last || new Error('Download failed.');
  }
  const commEntryOk = (e) => isObj(e) && typeof e.id === 'string' && typeof e.author === 'string' && typeof e.name === 'string' && (e.type === 'object' || e.type === 'card') && typeof e.path === 'string' && COMM_PATH.test(e.path) && (e.preview == null || (typeof e.preview === 'string' && COMM_PATH.test(e.preview)));
  async function loadCommunity(force) {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(COMMUNITY.cacheKey) || 'null'); } catch (e) { /* */ }
    if (!force && cached && Array.isArray(cached.list) && Date.now() - cached.ts < COMMUNITY.ttl) return { list: cached.list, ts: cached.ts, stale: false };
    try {
      const idx = JSON.parse(await commFetch('index.json'));
      if (!isObj(idx) || !Array.isArray(idx.templates)) throw new Error('The catalog has an invalid format.');
      const list = idx.templates.filter(commEntryOk);
      const ts = Date.now();
      try { localStorage.setItem(COMMUNITY.cacheKey, JSON.stringify({ ts, list })); } catch (e) { /* */ }
      return { list, ts, stale: false };
    } catch (e) {
      if (cached && Array.isArray(cached.list)) return { list: cached.list, ts: cached.ts, stale: true, error: e };
      throw e;
    }
  }
  const COMM_TPL = new Map();
  async function sha256Hex(text) {
    if (!(window.crypto && crypto.subtle)) return null; /* HA over http: not available, the check is skipped */
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  /* downloads a template from the catalog; verifies the checksum and format; sets the ID to author/id so that templates of different authors do not mix */
  async function getCommunityTpl(e) {
    const ck = e.path + '|' + (e.sha256 || '');
    if (!COMM_TPL.has(ck)) {
      const text = await commFetch(e.path);
      if (e.sha256) { const got = await sha256Hex(text); if (got && got !== e.sha256) throw new Error('The file does not match the catalog (it may be updating right now). Try refreshing the catalog.'); }
      let j; try { j = JSON.parse(text); } catch (er) { throw new Error('The template file is not valid JSON.'); }
      COMM_TPL.set(ck, j);
    }
    const t = JSON.parse(JSON.stringify(COMM_TPL.get(ck)));
    validate(t);
    t.meta.id = e.author + '/' + e.id; t.meta.author = e.author;
    return t;
  }

  /* the template ID in the catalog is created from the name; the catalog entry is looked up by author (case-insensitive) and ID */
  const commId = (name) => (slug(name).slice(0, 64).replace(/-+$/, '')) || 'template';
  const commFind = (list, author, id) => (Array.isArray(list) ? list : []).find((e) => String(e.author).toLowerCase() === String(author).toLowerCase() && e.id === id);
  const nextPatch = (v) => { const x = String(v || '1.0.0').split('.').map((n) => parseInt(n, 10) || 0); while (x.length < 3) x.push(0); return x[0] + '.' + x[1] + '.' + (x[2] + 1); };
  /* adjusts the template into a shape that passes the catalog check, and checks it (the same as CI in the repo); `version` overrides the version (on update) */
  function communityPrepare(tpl, author, license, core, hass, version) {
    const errors = [], notes = [];
    const m = tpl.meta || {};
    const id = commId(m.name);
    const tags = [...new Set((Array.isArray(m.tags) ? m.tags : []).filter(Boolean).map(slug))].slice(0, 10);
    const semver = (v) => /^\d+\.\d+\.\d+$/.test(String(v || ''));
    const meta = { id, name: String(m.name || '').trim(), description: String(m.description || '').trim(), author, version: semver(version) ? version : (semver(m.version) ? m.version : '1.0.0'), tags, license, min_version: semver(m.min_version) ? m.min_version : (semver(core.VERSION) ? core.VERSION : '1.0.0'), created: /^\d{4}-\d{2}-\d{2}$/.test(String(m.created || '')) ? m.created : new Date().toISOString().slice(0, 10) };
    const t = { magic_cards_template: FORMAT, type: tpl.type, meta, slots: tpl.slots || [], assets: tpl.assets || [], requires: tpl.requires || { custom_cards: [] }, payload: tpl.payload };
    if (!GH_RE.test(author)) errors.push('Enter your GitHub username (letters, digits and hyphens, no spaces).');
    if (!license) errors.push('Pick a license.');
    if (!meta.name) errors.push('The template has no name.');
    if (meta.name.length > 80) errors.push('The name is longer than 80 characters.');
    if (meta.description.length > 500) errors.push('The description is longer than 500 characters (it is ' + meta.description.length + ').');
    const text = JSON.stringify(t, null, 2) + '\n';
    if (text.length > PUB_MAX) errors.push('The file has ' + kb(text.length) + ', the catalog limit is ' + kb(PUB_MAX) + '. Turn off embedding images or make the template smaller.');
    const plain = JSON.stringify(t.payload).replace(/data:[^"]*/g, '');
    SECRET_CHECKS.forEach(([lab, rx]) => { if (rx.test(plain)) errors.push('The template looks like it contains ' + lab + '. Remove it and repeat the export.'); });
    let R = null; try { R = analyze(t, core, hass); } catch (e) { /* */ }
    if (R) {
      if (R.templates.length) notes.push('Contains JS templates [[[ ]]] (' + R.templates.length + '). The maintainer reviews them before approval and people see a warning when inserting.');
      const risky = R.actions.filter((a) => a.risky); if (risky.length) notes.push('Contains risky actions: ' + risky.slice(0, 5).map((a) => a.label).join(', ') + '.');
      if (R.urls.length) notes.push('Contains external addresses: ' + R.urls.slice(0, 5).join(', ') + '.');
    }
    try { const left = detectEntities(JSON.stringify(t.payload), t.payload, hass).found; if (left.length) notes.push('Your real entities remained in the template (' + left.slice(0, 5).join(', ') + (left.length > 5 ? ' …' : '') + '). If you don’t want to publish their names, go back and let them be replaced with placeholders.'); } catch (e) { /* */ }
    return { t, text, id, path: 'templates/' + author + '/' + id + '/template.json', errors, notes };
  }

  /* replaceChildren and append insert the text "null" when given an empty value; this wrapper leaves it out */
  const clean = (el) => { const ok = (k) => k.flat().filter((x) => x != null && x !== false); const rc = el.replaceChildren.bind(el), ap = el.append.bind(el); el.replaceChildren = (...k) => rc(...ok(k)); el.append = (...k) => ap(...ok(k)); return el; };

  /* ═════════════ images ═════════════ */
  async function embedImages(text, report) {
    const urls = new Set(); let m; IMG_RE.lastIndex = 0;
    while ((m = IMG_RE.exec(text))) {
      const u = m[0];
      if (/^https?:/.test(u) && !u.startsWith(location.origin)) continue;
      if (!/\/api\/image\/serve\//.test(u) && !IMG_EXT.test(u)) continue;
      urls.add(u);
    }
    let total = 0; const done = [];
    for (const u of urls) {
      try {
        const r = await fetch(u, { credentials: 'same-origin' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = await r.blob();
        if (!/^image\//.test(b.type)) throw new Error('not an image');
        if (b.size > MAX_IMG) { report.push({ url: u, skipped: 'too large (' + kb(b.size) + ', limit ' + kb(MAX_IMG) + ')' }); continue; }
        if (total + b.size > MAX_IMG_TOTAL) { report.push({ url: u, skipped: 'total image limit exceeded (' + kb(MAX_IMG_TOTAL) + ')' }); continue; }
        const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(b); });
        if (!DATA_STRICT.test(data)) throw new Error('unsupported format ' + b.type);
        total += b.size; done.push({ url: u, bytes: b.size, mime: b.type, data });
      } catch (e) { report.push({ url: u, skipped: 'could not be loaded (' + (e && e.message ? e.message : e) + ')' }); }
    }
    let out = text;
    done.sort((a, b) => b.url.length - a.url.length).forEach((d) => { out = out.split(d.url).join(d.data); });
    return { text: out, assets: done.map((d) => ({ url: d.url.replace(location.origin, ''), bytes: d.bytes, mime: d.mime })) };
  }

  /* ═════════════ UI ═════════════ */
  function ui(ed, core, startTab, startArg, target) {
    const { h, clone: cl, walk, normalize, mergeView, hasViews, gridOn } = core;
    const hass = () => ed._hass;
    const states = () => (ed._hass && ed._hass.states) || {};
    const M = ed._modal(1000); M.show();
    const TABS = [['mine', 'My templates'], ['community', 'Komunita'], ['examples', 'Examples'], ['import', 'Import'], ['export', 'Export']].filter(([k]) => (COMMUNITY_ENABLED || k !== 'community') && (EXAMPLES_ENABLED || k !== 'examples'));
    let tab = ((!COMMUNITY_ENABLED && startTab === 'community') || (!EXAMPLES_ENABLED && startTab === 'examples') ? '' : startTab) || 'mine', stage = null, drawId = 0, communityForce = false;
    const tabsBar = h('div', { class: 'otabs', style: 'padding:0 8px' });
    const body = clean(h('div', { style: 'overflow:auto;max-height:calc(90vh - 170px);padding:16px' }));
    const note = (t, bad) => h('div', { class: 'hint', style: 'margin:6px 0;' + (bad ? 'color:var(--error-color,#db4437);opacity:1' : '') }, t);
    const sec = (t) => h('div', { class: 'sec', style: 'font-weight:600;margin:14px 0 6px' }, t);
    const checkbox = (label, val, fn, title) => { const i = h('input', { type: 'checkbox', checked: !!val }); i.addEventListener('change', () => fn(i.checked)); return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:13px;margin:4px 0', title: title || '' }, i, label); };
    const field = (label, val, fn, ph, multi) => { const i = h(multi ? 'textarea' : 'input', multi ? { placeholder: ph || '', style: 'min-height:56px;font-family:inherit;font-size:14px' } : { type: 'text', placeholder: ph || '' }); i.value = val || ''; i.addEventListener('input', () => fn(i.value)); return h('div', { class: 'f' }, h('label', {}, label), i); };
    const download = (name, text) => { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
    const copyText = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { const t = h('textarea', { style: 'position:fixed;left:-999px' }); t.value = text; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* */ } t.remove(); return ok; } };
    const fname = (tpl) => 'magic-cards_' + slug(tpl.meta.name) + '.json';
    const guess = (d) => { const st = states(); const ids = Object.keys(st).filter((e) => e.startsWith(d + '.')).sort(); return ids.find((e) => st[e].state !== 'unavailable') || ids[0] || ''; };
    const demoState = (s, e) => {
      const d = s.demo || {}; const dom = s.domain || 'sensor';
      const def = { sensor: '21', binary_sensor: 'on', cover: 'open', climate: 'heat', lock: 'locked', media_player: 'playing', input_number: '50', number: '50', weather: 'sunny' }[dom] || 'on';
      const now = new Date().toISOString();
      return { entity_id: e, state: d.state !== undefined ? d.state : def, attributes: Object.assign({ friendly_name: s.label || e }, d.attributes || {}), last_changed: now, last_updated: now, context: { id: '', parent_id: null, user_id: null } };
    };

    /* template preview (with sample values where no real entity is selected) */
    const preview1 = (tpl, userMap, W, Hh, bg, theme) => {
      const map = {}, extra = {};
      (tpl.slots || []).forEach((s) => { if (userMap && userMap[s.id]) map[s.id] = userMap[s.id]; else { const e = (s.domain || 'sensor') + '.mc_demo_' + s.id; map[s.id] = e; extra[e] = demoState(s, e); } });
      let cfg;
      try {
        /* cleaned FIRST: the cleaning removes comments and tags, which could join pieces into a template - the code is removed afterwards */
        /* parsed once more after the cleaning, which can join pieces into a forbidden name */
        const p = safeParse(JSON.stringify(cleanHtml(safeThemes(safeParse(applyMap(JSON.stringify(tpl.payload), map))), core.cleanSvg)));
        if (tpl.type === 'card') cfg = cl(p.config);
        else {
          const objs = p.objects.map((o) => { const c = cl(o); delete c.view; return c; });
          /* the outline of all objects; we shift it into a corner with a margin so that nothing is clipped and nothing is outside */
          const PAD = 16; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, ok = objs.length > 0;
          objs.forEach((o) => {
            const c = o.css || {}; const L = parseFloat(c.left), T = parseFloat(c.top), Wd = parseFloat(c.width), Ht = parseFloat(c.height);
            if (c.left == null || c.top == null || c.width == null || c.height == null || /%|calc|var\(/.test(String(c.left) + c.top + c.width + c.height) || [L, T, Wd, Ht].some(isNaN)) ok = false;
            else { x0 = Math.min(x0, L); y0 = Math.min(y0, T); x1 = Math.max(x1, L + Wd); y1 = Math.max(y1, T + Ht); }
          });
          if (ok) objs.forEach((o) => { o.css = Object.assign({}, o.css, { left: (parseFloat(o.css.left) - x0 + PAD) + 'px', top: (parseFloat(o.css.top) - y0 + PAD) + 'px' }); });
          cfg = { type: 'custom:magic-cards', width: ok ? Math.ceil(x1 - x0 + 2 * PAD) : 320, height: ok ? Math.ceil(y1 - y0 + 2 * PAD) : 160, objects: objs };
          if (p.state_defs) cfg.state_defs = cl(p.state_defs);
        }
        if (cfg.theme_base && core.thEff) cfg = core.thEff(cfg, theme === 'dark' ? 'dark' : 'light'); /* a card with themes: the chosen theme is rendered */
        /* the preview NEVER runs code from a template: it is shown before the user has reviewed / agreed to anything (an imported file, a pasted text, a link, the community catalog). JS templates [[[ ]]] and actions are removed from the copy that is drawn; the real import (doImport) still has its own warning, consent and the "without code" option. */
        cfg = normalize(cfg); delete cfg.popup; scrub(cfg); stripCode(cfg); hideCards(cfg); dropEmbedded(cfg); cleanHtml(extra); /* the sample values come from the file too */
        /* a card without a fixed width (it takes the width of the dashboard column) gets the width it was edited at, otherwise its content overflows the preview box */
        if (tpl.type === 'card' && !(parseFloat(cfg.width) > 0)) { const pw = parseFloat(cfg.preview_width); cfg.width = (pw > 0 ? pw : 360) + 'px'; }
      } catch (e) { return h('div', { class: 'hint' }, 'The preview failed.'); }
      const el = document.createElement('magic-cards'); el._noPopupHide = true;
      try { el.setConfig(cfg); } catch (e) { return h('div', { class: 'hint' }, 'The preview failed.'); }
      if (ed._hass) el.hass = Object.assign({}, ed._hass, { states: Object.assign({}, ed._hass.states, extra), callService: () => Promise.resolve() }); /* a look only: no service is ever called from here */
      const num = (v, d) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
      /* the whole object / card in the center, scaled down (or up) so that it fits the area with a margin; nothing is clipped */
      const cw = num(cfg.width, 320), ch = num(cfg.height, 160), k0 = Math.min(2, (W - 16) / cw, (Hh - 16) / ch);
      const inner = h('div', { inert: true, style: 'position:absolute;left:50%;top:50%;width:' + cw + 'px;height:' + ch + 'px;margin:' + (-ch / 2) + 'px 0 0 ' + (-cw / 2) + 'px;transform:scale(' + k0 + ');transform-origin:50% 50%;pointer-events:none;visibility:hidden' }, el);
      const stage = h('div', { style: 'position:relative;width:100%;height:' + Hh + 'px;overflow:hidden;background:' + (bg || '#fff') }, inner);
      /* the card box (ha-card) is in the shadow of the nested mcd2-card element */
      const topCard = () => { try { return el.shadowRoot.querySelector('mcd2-card'); } catch (e) { return null; } };
      const stripChrome = () => {
        if (tpl.type === 'card') return;
        const tc = topCard(); if (!tc || !tc.shadowRoot || tc.__mcStripped) return;
        const st = document.createElement('style'); st.textContent = 'ha-card{overflow:visible !important;background:transparent !important;box-shadow:none !important;border:none !important;border-radius:0 !important}';
        tc.shadowRoot.append(st); tc.__mcStripped = true;
      };
      stripChrome();
      /* no transitions, so that the preview does not move after loading and the outline can be measured right away */
      const noTrans = (root) => {
        if (!root.__mcNT) { const st = document.createElement('style'); st.textContent = '*{transition:none !important}'; root.append(st); root.__mcNT = true; }
        root.querySelectorAll('*').forEach((n) => { if (n.shadowRoot) noTrans(n.shadowRoot); });
      };
      /* after rendering we measure the real outline of the content (even when it extends beyond the canvas) and set the scale and center by it */
      let kc = k0, tx = 0, ty = 0;
      const fit = () => {
        if (!stage.isConnected || !el.shadowRoot) return;
        stripChrome();
        try { noTrans(el.shadowRoot); } catch (e) { /* */ }
        const tcr = topCard() && topCard().shadowRoot;
        const ir = inner.getBoundingClientRect(); if (!ir.width) return;
        const ox = ir.left + ir.width / 2, oy = ir.top + ir.height / 2; /* canvas center after the shift (the shift is already in it) */
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        const walkR = (root) => {
          root.querySelectorAll('*').forEach((n) => {
            if (!(root === tcr && (n.id === 'card' || n.id === 'container')) && !(root === el.shadowRoot && (n.parentNode === root || n.tagName === 'MCD2-CARD')) && n.tagName !== 'STYLE') {
              const r = n.getBoundingClientRect();
              if (r.width > 0.5 && r.height > 0.5) {
                const cs = getComputedStyle(n);
                if (cs.display !== 'none' && parseFloat(cs.opacity) > 0.01) { x0 = Math.min(x0, (r.left - ox) / kc); x1 = Math.max(x1, (r.right - ox) / kc); y0 = Math.min(y0, (r.top - oy) / kc); y1 = Math.max(y1, (r.bottom - oy) / kc); }
              }
            }
            if (n.shadowRoot) walkR(n.shadowRoot);
          });
        };
        if (tpl.type === 'card') {
          /* card: the outline is its own box (the whole card must be visible) */
          const cd = tcr && tcr.querySelector('#card'); if (!cd) return;
          /* a card without a fixed height (automatic grid rows) is as tall as its content: the preview box grows with it */
          if (!(/^\s*\d+(\.\d+)?(px)?\s*$/.test(String(cfg.height == null ? '' : cfg.height))) && cd.scrollHeight > cd.clientHeight + 2) {
            const nh = cd.scrollHeight; inner.style.height = nh + 'px'; inner.style.marginTop = (-nh / 2) + 'px'; setTimeout(fit, 60); return;
          }
          const r = cd.getBoundingClientRect(); if (!r.width || !r.height) return;
          x0 = (r.left - ox) / kc; x1 = (r.right - ox) / kc; y0 = (r.top - oy) / kc; y1 = (r.bottom - oy) / kc;
          /* content that sticks out of the box (a grid with automatic rows is taller than the preview box) – the box grows to include it */
          const bx0 = x0, bx1 = x1, by0 = y0; let cy1 = y1; y1 = -1e9; x0 = 1e9; x1 = -1e9; y0 = 1e9;
          try { walkR(el.shadowRoot); } catch (e) { /* */ }
          if (x1 < x0 || y1 < y0) { x0 = bx0; x1 = bx1; y0 = by0; y1 = cy1; } else { x0 = Math.min(x0, bx0); x1 = Math.max(x1, bx1); y0 = Math.min(y0, by0); y1 = Math.max(y1, cy1); }
        } else { try { walkR(el.shadowRoot); } catch (e) { return; } }
        if (x1 < x0 || y1 < y0) return;
        const M = tpl.type === 'card' ? 0 : 10, uw = x1 - x0 + 2 * M, uh = y1 - y0 + 2 * M;
        const k2 = Math.min(2, (W - 16) / uw, (Hh - 16) / uh);
        if (!isFinite(k2) || k2 <= 0) return;
        const ntx = -k2 * (x0 + x1) / 2, nty = -k2 * (y0 + y1) / 2;
        if (inner.style.visibility === 'hidden' || Math.abs(k2 - kc) > 0.03 || Math.abs(ntx - tx) > 3 || Math.abs(nty - ty) > 3) {
          kc = k2; tx = ntx; ty = nty;
          inner.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + k2 + ')';
        }
        inner.style.visibility = 'visible';
      };
      [120, 400, 900, 1800].forEach((t) => setTimeout(fit, t));
      setTimeout(() => { inner.style.visibility = 'visible'; }, 2200);
      return stage;
    };
    /* a card with both themes: light and dark side by side (light on a white, dark on a dark background) */
    const preview = (tpl, userMap, W, Hh) => {
      const c = tpl && tpl.type === 'card' && tpl.payload && tpl.payload.config;
      const two = !!(c && c.theme_base && c.themes && Object.keys(c.themes).length);
      if (!two) return preview1(tpl, userMap, W, Hh);
      const half = Math.floor(W / 2);
      return h('div', { style: 'display:flex;width:100%' },
        h('div', { style: 'flex:1;min-width:0' }, preview1(tpl, userMap, half, Hh, '#fff', 'light')),
        h('div', { style: 'flex:1;min-width:0' }, preview1(tpl, userMap, half, Hh, '#1c1c1e', 'dark')));
    };
    const tile = (info, tplOrLoader, onOpen, extra) => {
      const pv = h('div', { style: 'height:150px;display:flex;align-items:center;justify-content:center;border-radius:8px;overflow:hidden;background:#fff' }, h('span', { class: 'hint', style: 'color:#888' }, '…'));
      const isCard = info.type === 'card';
      const t = h('div', { style: 'border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--secondary-background-color,rgba(127,127,127,.06))' },
        h('div', { style: 'cursor:pointer;display:flex;flex-direction:column;gap:8px', onclick: onOpen }, pv,
          h('div', { style: 'display:flex;align-items:center;gap:6px;font-weight:600' }, h('ha-icon', { icon: info.icon || (isCard ? 'mdi:card-outline' : 'mdi:shape-outline') }), h('span', { style: 'flex:1' }, info.name),
            h('span', { class: 'hint', style: 'margin:0;border:1px solid var(--divider-color,#ccc);border-radius:10px;padding:0 7px;font-weight:400' }, isCard ? 'card' : 'object')),
          h('div', { class: 'hint', style: 'margin:0' }, info.description || '')),
        extra || null);
      Promise.resolve(typeof tplOrLoader === 'function' ? tplOrLoader() : tplOrLoader).then((tpl) => { if (tpl) pv.replaceChildren(preview(validate(tpl), null, 226, 150)); else pv.replaceChildren(h('span', { class: 'hint' }, 'The preview is not available.')); }).catch(() => pv.replaceChildren(h('span', { class: 'hint' }, 'The preview is not available.')));
      return t;
    };
    const grid = (...kids) => h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px' }, ...kids);
    const openStage = (tpl, from, meta) => { stage = { tpl, from, meta: meta || {} }; draw(); };

    /* ───── My tab ───── */
    const viewMine = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading your templates…'));
      let idx;
      try { idx = await listMine(hass()); } catch (e) { if (my === drawId) body.replaceChildren(note('Could not load My templates: ' + (e && e.message ? e.message : e), true)); return; }
      if (my !== drawId) return;
      if (!idx.length) { body.replaceChildren(h('div', { style: 'padding:24px;text-align:center' }, h('div', { style: 'font-size:15px;margin-bottom:8px' }, 'You have no saved templates yet.'), note('Select objects in the editor and use “Export selection”, or on the Export tab pick “Whole card” and save it to My. You load a template from a foreign file on the Import tab.'),
        h('div', { style: 'display:flex;gap:8px;justify-content:center;margin-top:10px' }, COMMUNITY_ENABLED ? h('button', { class: 'tb', onclick: () => { tab = 'community'; draw(); } }, h('ha-icon', { icon: 'mdi:earth' }), 'Komunita') : null, h('button', { class: 'tb', onclick: () => { tab = 'export'; draw(); } }, h('ha-icon', { icon: 'mdi:tray-arrow-up' }), 'Export'), h('button', { class: 'tb', onclick: () => { tab = 'import'; draw(); } }, h('ha-icon', { icon: 'mdi:tray-arrow-down' }), 'Import')))); return; }
      let q = '';
      const list = h('div', {});
      const search = h('input', { type: 'text', placeholder: 'Search names, descriptions and tags…', style: 'margin-bottom:12px' });
      const render = () => {
        const f = idx.filter((e) => !q || (e.name + ' ' + (e.description || '') + ' ' + (e.tags || []).join(' ')).toLowerCase().includes(q));
        list.replaceChildren(f.length ? grid(...f.map((e) => {
          const load = () => getMine(hass(), e.key);
          const del = h('button', { class: 'tb danger', title: 'Remove the template from My', onclick: async () => { if (!confirm('Remove the template “' + e.name + '” from My templates?')) return; try { await deleteMine(hass(), e.key); idx = idx.filter((x) => x.key !== e.key); render(); } catch (er) { alert('Could not remove: ' + (er && er.message ? er.message : er)); } } }, h('ha-icon', { icon: 'mdi:delete' }));
          const exp = h('button', { class: 'tb', title: 'Download as a .json file', onclick: async () => { const t = await load(); if (t) download(fname(t), JSON.stringify(t, null, 2)); } }, h('ha-icon', { icon: 'mdi:download' }), 'File');
          const use = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: async () => { const t = await load(); if (t) openStage(validate(t), 'mine', { key: e.key }); } }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), 'Use');
          return tile(e, load, async () => { const t = await load(); if (t) openStage(validate(t), 'mine', { key: e.key }); },
            h('div', { style: 'display:flex;gap:6px;align-items:center' }, use, exp, h('span', { style: 'flex:1' }), h('span', { class: 'hint', style: 'margin:0' }, kb(e.size || 0)), del));
        })) : note('Nothing matches the search.'));
      };
      search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
      body.replaceChildren(search, list); render();
    };

    /* ───── Examples tab ───── */
    const viewEx = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading examples…'));
      if (!window.MagicCardsHelp && window.__mcdHelpLoad) await window.__mcdHelpLoad();
      if (my !== drawId) return;
      const EX = (window.MagicCardsHelp && window.MagicCardsHelp.examples) || [];
      if (!EX.length) { body.replaceChildren(note('Could not load the examples. Check that magic-cards-help.js is in the same folder as magic-cards.js.', true)); return; }
      body.replaceChildren(grid(...EX.map((ex) => { const tpl = exampleToTpl(ex); return tile({ name: ex.name, description: ex.desc, icon: ex.icon, type: 'card' }, tpl, () => openStage(tpl, 'examples')); })),
        note('Examples are templates of the same format as your exports. You replace the placeholder entities with your own on insert.'));
    };

    /* ───── Community tab ───── */
    const viewCommunity = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading the community catalog…'));
      const reload = (force) => { tab = 'community'; stage = null; communityForce = !!force; draw(); };
      let C;
      try { C = await loadCommunity(communityForce); } catch (e) {
        if (my !== drawId) return;
        body.replaceChildren(note('Could not load the community catalog (' + (e && e.message ? e.message : e) + '). Check your internet connection. You can find ready-made samples on the Examples tab.', true),
          h('button', { class: 'tb', onclick: () => reload(true) }, h('ha-icon', { icon: 'mdi:refresh' }), 'Try again'));
        return;
      }
      communityForce = false;
      if (my !== drawId) return;
      let mine = []; try { mine = await listMine(hass()); } catch (e) { /* no label */ }
      if (my !== drawId) return;
      const mineBy = new Map(mine.map((e) => [e.id, e]));
      const when = new Date(C.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const repoUrl = 'https://github.com/' + COMMUNITY.repo;
      const link = (href, t) => h('a', { href, target: '_blank', rel: 'noopener noreferrer', style: 'color:var(--primary-color,#03a9f4)' }, t);
      let q = '', ty = '', tg = '';
      const tags = [...new Set(C.list.flatMap((e) => Array.isArray(e.tags) ? e.tags : []))].sort();
      const list = h('div', {});
      const search = h('input', { type: 'text', placeholder: 'Search names, descriptions, tags and authors…', style: 'margin-bottom:8px' });
      const chip = (label, on, fn) => h('button', { class: 'tb', style: on ? 'background:var(--primary-color,#03a9f4);color:#fff' : '', onclick: fn }, label);
      const chips = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px' });
      const drawChips = () => chips.replaceChildren(chip('All', !ty, () => { ty = ''; drawChips(); render(); }), chip('Cards', ty === 'card', () => { ty = ty === 'card' ? '' : 'card'; drawChips(); render(); }), chip('Objects', ty === 'object', () => { ty = ty === 'object' ? '' : 'object'; drawChips(); render(); }),
        ...tags.slice(0, 20).map((t) => chip('#' + t, tg === t, () => { tg = tg === t ? '' : t; drawChips(); render(); })));
      const render = () => {
        const f = C.list.filter((e) => (!ty || e.type === ty) && (!tg || (e.tags || []).includes(tg)) && (!q || (e.name + ' ' + (e.description || '') + ' ' + (e.tags || []).join(' ') + ' ' + e.author).toLowerCase().includes(q)));
        if (!C.list.length) { list.replaceChildren(h('div', { style: 'padding:24px;text-align:center' }, h('div', { style: 'font-size:15px;margin-bottom:8px' }, 'The catalog is empty so far.'), note('Be the first: on the Export tab create a template and use “Share with the community”.'))); return; }
        list.replaceChildren(f.length ? grid(...f.map((e) => {
          const id = e.author + '/' + e.id, have = mineBy.get(id);
          const open = async () => { try { const t = await getCommunityTpl(e); openStage(t, 'community', { id }); } catch (er) { alert('Could not download the template: ' + (er && er.message ? er.message : er)); } };
          const state = !have ? null : (have.version && e.version && have.version !== e.version ? 'New version (you have ' + have.version + ')' : 'Saved in My');
          const newer = e.min_version && verCmp(e.min_version, core.VERSION) > 0;
          const use = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: open }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), 'Use');
          return tile({ name: e.name, description: e.description, type: e.type }, () => getCommunityTpl(e), open,
            h('div', {},
              h('div', { class: 'hint', style: 'margin:0 0 6px' }, e.author + ' · v' + e.version + (e.license ? ' · ' + e.license : '') + (e.requires && e.requires.length ? ' · requires ' + e.requires.join(', ') : '') + (newer ? ' · requires Magic Cards ' + e.min_version + '+' : '')),
              h('div', { style: 'display:flex;gap:6px;align-items:center' }, use, h('span', { style: 'flex:1' }), state ? h('span', { class: 'hint', style: 'margin:0' + (have && have.version && e.version && have.version !== e.version ? ';color:#ffa726;font-weight:600' : '') }, state) : null, h('span', { class: 'hint', style: 'margin:0' }, kb(e.size || 0)))));
        })) : note('Nothing matches the search.'));
      };
      search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
      const top = h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px' },
        h('span', { class: 'hint', style: 'margin:0;flex:1' }, C.list.length + ' templates · catalog from ' + when, C.stale ? h('span', { style: 'color:#ffa726' }, ' · offline, showing a saved copy') : null),
        h('button', { class: 'tb', title: 'Reload the catalog from GitHub', onclick: () => reload(true) }, h('ha-icon', { icon: 'mdi:refresh' }), 'Refresh'));
      drawChips();
      body.replaceChildren(top, search, chips, list,
        h('div', { class: 'hint', style: 'margin-top:12px' }, 'Templates come from people in the community. Before inserting you always see a preview, the entity selection and warnings about code and actions. Want to add your own or update yours? On the Export tab create a template and use “Share with the community” (or “Update”). You find the rules in the ', link(repoUrl + '/blob/' + COMMUNITY.branch + '/CONTRIBUTING.md', 'CONTRIBUTING'), ' · ', link(repoUrl, 'GitHub repository'), '.'));
      render();
    };

    /* ───── Import tab ───── */
    const viewImport = () => {
      const msg = h('div', {});
      const ta = h('textarea', { placeholder: 'Paste the content of the template file (JSON) here …', style: 'min-height:150px' });
      const parse = (text, src) => {
        try {
          if (text.length > MAX_IMPORT) throw new Error('The file is too large (' + kb(text.length) + ', limit ' + kb(MAX_IMPORT) + ').');
          let j; try { j = JSON.parse(text); } catch (e) { throw new Error('The content is not valid JSON.'); }
          openStage(validate(j), 'import');
        } catch (e) { msg.replaceChildren(note((src ? src + ': ' : '') + (e && e.message ? e.message : e), true)); }
      };
      const file = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
      file.addEventListener('change', async () => { const f = file.files && file.files[0]; if (f) parse(await f.text(), f.name); });
      const drop = h('div', { style: 'border:2px dashed var(--divider-color,#bbb);border-radius:12px;padding:22px;text-align:center;cursor:pointer;margin-bottom:12px', onclick: () => file.click() },
        h('ha-icon', { icon: 'mdi:file-upload-outline' }), h('div', { style: 'font-weight:600' }, 'Pick a template file (.json) or drag it here'));
      ['dragover', 'dragenter'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.style.borderColor = 'var(--primary-color,#03a9f4)'; }));
      drop.addEventListener('dragleave', () => { drop.style.borderColor = ''; });
      drop.addEventListener('drop', async (e) => { e.preventDefault(); drop.style.borderColor = ''; const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) parse(await f.text(), f.name); });
      const urlIn = h('input', { type: 'text', placeholder: 'https://… link to a template file (e.g. raw.githubusercontent.com)' });
      const urlBtn = h('button', { class: 'tb', onclick: async () => {
        const u = urlIn.value.trim(); if (!u) return;
        if (!/^https:\/\//i.test(u)) { msg.replaceChildren(note('Only https:// addresses are allowed', true)); return; }
        msg.replaceChildren(note('Downloading…'));
        try { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); parse(await r.text(), 'URL'); } catch (e) { msg.replaceChildren(note('Could not download (' + (e && e.message ? e.message : e) + '). The server must allow CORS; otherwise download the file and upload it from a file.', true)); }
      } }, h('ha-icon', { icon: 'mdi:cloud-download-outline' }), 'Download');
      const pasteBtn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => { if (!ta.value.trim()) { msg.replaceChildren(note('Paste the template content.', true)); return; } parse(ta.value); } }, h('ha-icon', { icon: 'mdi:check' }), 'Load the pasted text');
      body.replaceChildren(drop, file, sec('Or paste text'), ta, h('div', { style: 'margin-top:6px' }, pasteBtn), sec('Or from a link'), h('div', { class: 'inl' }, urlIn, urlBtn), msg,
        note('Before inserting into the card you see a preview, the entity selection and warnings (JS templates, actions, external links).'));
    };

    /* ───── sharing and update in the community (from the export) ───── */
    const pubPanel = async (tpl, box) => {
      const P = { author: '', license: 'MIT', ok: false, version: '', touched: false };
      try { P.author = localStorage.getItem('mc-lib-gh') || ''; } catch (e) { /* */ }
      if (!P.author && GH_RE.test(String((tpl.meta && tpl.meta.author) || '').trim())) P.author = tpl.meta.author.trim();
      box.replaceChildren(note('Checking the community catalog…'));
      let list = [];
      try { list = (await loadCommunity(true)).list; } catch (e) { list = []; }
      const kind = tpl.type === 'card' ? 'card' : 'object';
      const find = () => commFind(list, P.author.trim(), commId(tpl.meta && tpl.meta.name));
      const title = h('div', { style: 'font-weight:600' }, 'Share with the community');
      const intro = h('div', { class: 'hint', style: 'margin:6px 0' });
      const res = clean(h('div', {})), info = h('div', {});
      const goTxt = h('span', {}, 'Open GitHub and submit');
      const go = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => send() }, h('ha-icon', { icon: 'mdi:github' }), goTxt);
      const verField = field('New version', P.version, (v) => { P.version = v.trim(); P.touched = true; update(); }, '1.0.1');
      const verNote = h('div', { class: 'hint' });
      const verWrap = h('div', {}, verField, verNote);
      const state = () => {
        const ex = find();
        if (ex && !P.touched) P.version = nextPatch(ex.version);
        const C = communityPrepare(tpl, P.author.trim(), P.license, core, hass(), ex ? P.version : '');
        const errors = C.errors.slice();
        if (ex && ex.type !== tpl.type) errors.push('In the catalog under this name there is ' + (ex.type === 'card' ? 'card' : 'object') + ', you are sharing ' + (tpl.type === 'card' ? 'card' : 'object') + '. Choose another name.');
        if (ex) {
          if (!/^\d+\.\d+\.\d+$/.test(P.version)) errors.push('The version must have the form 1.0.1.');
          else if (verCmp(P.version, ex.version) <= 0) errors.push('The new version must be higher than the current one in the catalog (' + ex.version + ').');
        }
        return { ex, C, errors };
      };
      const update = () => {
        const { ex, C, errors } = state();
        title.textContent = ex ? 'Update ' + kind + ' in the community' : 'Share with the community';
        intro.textContent = ex ? 'This ' + (tpl.type === 'card' ? 'card' : 'object template') + ' is already in the catalog (version ' + ex.version + '). The new content will replace it; the maintainer first checks and approves the change.' : 'You send the template as a proposal to the public catalog on GitHub. The maintainer checks it and only after approval is it shown to others in the Community tab.';
        goTxt.textContent = ex ? 'Open GitHub and update' : 'Open GitHub and submit';
        verWrap.style.display = ex ? '' : 'none';
        if (ex) { const vi = verWrap.querySelector('input'); if (vi && vi !== document.activeElement && vi.value !== P.version) vi.value = P.version; verNote.textContent = 'In the catalog there is version ' + ex.version + '. According to the higher version, others will see “New version”.'; }
        res.replaceChildren(...errors.map((e) => note('✗ ' + e, true)), ...C.notes.map((n) => note('• ' + n)), errors.length ? null : note('✓ The check passed. The file will go to the address ' + C.path));
        const on = !errors.length && P.ok; go.disabled = !on; go.style.opacity = on ? '' : '.5';
      };
      const lic = h('select', {}, ...LICENSES.map(([v, l]) => h('option', { value: v }, l)));
      lic.value = P.license; lic.addEventListener('change', () => { P.license = lic.value; update(); });
      const send = async () => {
        const { ex, C, errors } = state(); if (errors.length || !P.ok) return;
        try { localStorage.setItem('mc-lib-gh', P.author.trim()); } catch (e) { /* */ }
        const base = 'https://github.com/' + COMMUNITY.repo;
        let msg;
        if (ex) {
          /* editing an existing file: GitHub does not know content prefill, so via the clipboard */
          const ok = await copyText(C.text);
          if (!ok) download('template.json', C.text);
          window.open(base + '/edit/' + COMMUNITY.branch + '/' + C.path, '_blank', 'noopener');
          msg = 'GitHub opened with the original file. ' + (ok ? 'The new content is in your clipboard: click into the big field, select all (Ctrl+A) and paste (Ctrl+V).' : 'The file was downloaded: open it in a text editor, copy all the content, select all in the field on GitHub (Ctrl+A) and paste it.') + ' If GitHub offers “Fork this repository”, confirm it. Then click “Commit changes…”, choose “Create a new branch… and start a pull request”, “Propose changes” and “Create pull request”. The version changes from ' + ex.version + ' to ' + P.version + '.';
        } else {
          const q = '?filename=' + encodeURIComponent(C.path) + '&message=' + encodeURIComponent('Add template ' + P.author.trim() + '/' + C.id);
          const full = q + '&value=' + encodeURIComponent(C.text);
          if (full.length <= PUB_URL_MAX) {
            window.open(base + '/new/' + COMMUNITY.branch + full, '_blank', 'noopener');
            msg = 'GitHub opened with the finished file. At the bottom click “Commit changes…”, choose “Create a new branch… and start a pull request”, then “Propose changes” and “Create pull request”. If you don’t have a GitHub account yet, create one (it is free).';
          } else {
            const ok = await copyText(C.text);
            if (!ok) download('template.json', C.text);
            window.open(base + '/new/' + COMMUNITY.branch + q, '_blank', 'noopener');
            msg = 'The template is too large for a link. GitHub opened with a prepared file name. ' + (ok ? 'The content is in your clipboard: click into the big field and paste it (Ctrl+V).' : 'The file was downloaded: open it in a text editor, copy all the content and paste it into the big field.') + ' Then click “Commit changes…”, choose “Create a new branch… and start a pull request”, “Propose changes” and “Create pull request”.';
          }
        }
        info.replaceChildren(note(msg + ' The maintainer checks the change and after approval it is shown to everyone in the Community tab.'));
      };
      box.replaceChildren(h('div', { style: 'border:1px solid var(--divider-color,#ccc);border-radius:10px;padding:12px;margin:8px 0' },
        title, intro,
        field('Your GitHub username', P.author, (v) => { P.author = v; P.touched = false; update(); }, 'e.g. filipjurik'),
        verWrap,
        h('div', { class: 'f' }, h('label', {}, 'Licencia'), lic),
        res,
        checkbox('I confirm that I may share the template under this license and that it contains no private data (addresses, tokens, personal images). After publishing it cannot be fully withdrawn.', false, (v) => { P.ok = v; update(); }),
        h('div', { style: 'margin-top:8px' }, go), info));
      update();
    };

    /* ───── Export tab ───── */
    const viewExport = () => {
      const sel = ed._ms && ed._ms.size > 1 ? [...ed._ms] : (ed._sel ? [ed._sel] : []);
      const X = { scope: startArg === 'card' || !sel.length ? 'card' : 'selection', name: '', desc: '', author: '', tags: '', demo: true, images: true, use: {}, labels: {}, result: null };
      try { X.author = localStorage.getItem('mc-lib-author') || ''; } catch (e) { /* */ }
      let nameTouched = false;
      const gather = () => {
        let payload, type, defName;
        if (X.scope === 'selection') {
          const set = new Set(sel); const top = sel.filter((id) => !ed._hasSelAncestor(id, set));
          const objs = top.map((id) => { const f = ed._find(id); if (!f) return null; const c = cl(f.o); walk([c], (x) => { delete x.locked; }); delete c.view; return c; }).filter(Boolean);
          const defs = []; const used = new Set(); walk(objs, (o) => Object.keys(o.states || {}).forEach((k) => used.add(k)));
          (ed._cfg.state_defs || []).forEach((d) => { if (used.has(d.id)) defs.push(cl(d)); });
          payload = { objects: objs }; if (defs.length) payload.state_defs = defs;
          type = 'object'; defName = objs.length === 1 ? (objs[0].name || objs[0].id) : objs.length + ' objects';
        } else {
          const full = cl(ed._mergedFull ? ed._mergedFull() : normalize(mergeView(ed._full || ed._cfg, ed._cfg, ed._view))); delete full.__view;
          payload = { config: full }; type = 'card'; defName = full.title || full.popup_name || 'My card';
        }
        const text = JSON.stringify(payload);
        const det = detectEntities(text, payload, hass());
        const imgs = []; let m; IMG_RE.lastIndex = 0; const seen = new Set();
        while ((m = IMG_RE.exec(text))) { const u = m[0]; if (seen.has(u)) continue; seen.add(u); if (/^https?:/.test(u) && !u.startsWith(location.origin)) continue; if (/\/api\/image\/serve\//.test(u) || IMG_EXT.test(u)) imgs.push(u); }
        return { payload, type, defName, text, det, imgs };
      };
      let G = gather();
      const draw2 = () => {
        if (!nameTouched) X.name = G.defName;
        const out = clean(h('div', {}));
        const scopeRow = h('div', { style: 'display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px' },
          ...[['selection', 'Selected objects (' + sel.length + ')', !sel.length], ['card', 'Whole card (all views, settings, popup)', false]].map(([k, l, dis]) => {
            const r = h('input', { type: 'radio', name: 'mc-ex-scope', checked: X.scope === k, disabled: dis }); r.addEventListener('change', () => { X.scope = k; G = gather(); X.use = {}; X.result = null; draw2(); });
            return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px' + (dis ? ';opacity:.5' : '') }, r, l);
          }));
        out.append(scopeRow);
        if (!sel.length) out.append(note('If you want to export only some objects, first select them in the design (Shift/Ctrl + click adds more).'));
        out.append(sec('Template details'),
          field('Name', X.name, (v) => { X.name = v; nameTouched = true; }),
          field('Description (what the template does, how to use it)', X.desc, (v) => { X.desc = v; }, '', true),
          h('div', { class: 'g2' }, field('Author (optional)', X.author, (v) => { X.author = v; }), field('Tags (separated by a comma)', X.tags, (v) => { X.tags = v; }, 'e.g. blind, heating')));
        out.append(sec('Entity'));
        if (!G.det.found.length) out.append(note('The template contains no entities.'));
        else {
          out.append(note('Entities are replaced with placeholders – the recipient picks their own on insert. For each you can edit the name they will see, or leave it as it is.'));
          G.det.found.forEach((e) => {
            if (X.use[e] === undefined) X.use[e] = true;
            if (X.labels[e] === undefined) X.labels[e] = (states()[e] && states()[e].attributes && states()[e].attributes.friendly_name) || e;
            const lab = h('input', { type: 'text', value: X.labels[e], style: 'flex:1;min-width:0' }); lab.addEventListener('input', () => { X.labels[e] = lab.value; });
            out.append(h('div', { style: 'display:flex;align-items:center;gap:8px;margin:4px 0' }, h('input', { type: 'checkbox', checked: X.use[e], onchange: (ev) => { X.use[e] = ev.target.checked; lab.disabled = !X.use[e]; } }), h('code', { style: 'font-size:12px;flex:0 0 38%;overflow:hidden;text-overflow:ellipsis' }, e), lab));
          });
        }
        if (G.det.unresolved.length) out.append(note('I found texts that look like entities but are not in your HA (and will not be replaced): ' + G.det.unresolved.slice(0, 8).join(', ') + (G.det.unresolved.length > 8 ? ' …' : '') + '. If they are entities, check them in the template after export.'));
        out.append(sec('Options'),
          checkbox('Add sample entity values (state, attributes) – the template preview will look right even without the recipient’s entities', X.demo, (v) => { X.demo = v; }),
          G.imgs.length ? checkbox('Embed images directly into the file (' + G.imgs.length + ' pcs; each max ' + kb(MAX_IMG) + ', total ' + kb(MAX_IMG_TOTAL) + ')', X.images, (v) => { X.images = v; }) : null);
        const btn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff;margin-top:12px', onclick: build }, h('ha-icon', { icon: 'mdi:package-variant-closed' }), 'Create the template');
        out.append(btn);
        const res = h('div', {}); out.append(res);
        if (X.result) renderResult(res, X.result);
        body.replaceChildren(out);
        function renderResult(box, R) {
          const { tpl, mineTpl, text, report } = R;
          const shareLbl = h('span', {}, 'Share with the community');
          const buttons = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin:10px 0' },
            h('button', { class: 'tb', onclick: () => download(fname(tpl), text) }, h('ha-icon', { icon: 'mdi:download' }), 'Download the file (.json)'),
            h('button', { class: 'tb', onclick: async (ev) => { const ok = await copyText(text); ev.target.closest('button').lastChild.textContent = ok ? 'Copied' : 'Copying failed'; } }, h('ha-icon', { icon: 'mdi:content-copy' }), h('span', {}, 'Copy to clipboard')),
            h('button', { class: 'tb', title: 'Saves the template to My templates with placeholder entities – on insert you pick the entities for each use', onclick: async (ev) => {
              const b = ev.target.closest('button'); const lab = b.lastChild;
              try {
                let mode = '';
                const ex = await findMine(hass(), tpl.meta.id);
                if (ex) mode = confirm('The template “' + ex.name + '” already exists in My.\nOK = overwrite, Cancel = save as new.') ? 'over' : 'new';
                await saveMine(hass(), tpl, mode); lab.textContent = 'Saved to My';
              } catch (e) { lab.textContent = 'Saving failed'; msgBox.replaceChildren(note(e && e.message ? e.message : String(e), true)); }
            } }, h('ha-icon', { icon: 'mdi:folder-plus-outline' }), h('span', {}, 'Save to My')),
            COMMUNITY_ENABLED ? h('button', { class: 'tb', title: 'Sends the template as a proposal to the public community catalog on GitHub', onclick: () => pubPanel(tpl, pubBox) }, h('ha-icon', { icon: 'mdi:share-variant' }), shareLbl) : null);
          const msgBox = h('div', {}), pubBox = h('div', {});
          (async () => { /* if the template is already in the catalog (by the name stored on GitHub), the button offers an update */
            if (!COMMUNITY_ENABLED) return;
            let a = ''; try { a = localStorage.getItem('mc-lib-gh') || ''; } catch (e) { /* */ }
            if (!GH_RE.test(a)) a = String((tpl.meta && tpl.meta.author) || '').trim();
            if (!GH_RE.test(a)) return;
            const C = await loadCommunity(false);
            const ex0 = commFind(C.list, a, commId(tpl.meta && tpl.meta.name)); if (ex0 && ex0.type === tpl.type) shareLbl.textContent = 'Update ' + (tpl.type === 'card' ? 'card' : 'object');
          })().catch(() => { /* without the catalog Share stays */ });
          box.replaceChildren(sec('Hotovo'), note('The template “' + tpl.meta.name + '“ · ' + kb(text.length) + ' · entity: ' + tpl.slots.length + (tpl.assets.length ? ' · embedded images: ' + tpl.assets.length : '')),
            ...report.map((r) => note('Image ' + r.url + ' stayed as a link – ' + r.skipped)), buttons, pubBox, msgBox,
            h('details', {}, h('summary', { style: 'cursor:pointer;font-size:13px' }, 'Show JSON'), h('textarea', { readonly: true, style: 'min-height:200px;margin-top:6px' }, '')));
          box.querySelector('textarea').value = text.length > 200000 ? text.slice(0, 200000) + '\n… (only a part is shown, the file is complete)' : text;
          if (text.length > 1048576) box.append(note('The file is larger than 1 MB – when sharing, consider turning off embedding images.'));
        }
      };
      const build = async () => {
        try {
          try { localStorage.setItem('mc-lib-author', X.author.trim()); } catch (e) { /* */ }
          let text = G.text; const slots = []; const map = {};
          G.det.found.forEach((e) => { if (!X.use[e]) return; const id = 's' + (slots.length + 1); map[e] = '@slot:' + id + '@'; slots.push({ id, domain: e.split('.')[0], label: (X.labels[e] || e).trim() || e, demo: X.demo ? demoOf(states()[e]) : undefined }); });
          text = replaceEntities(text, hass(), map);
          const report = []; let assets = [];
          if (X.images && G.imgs.length) { const r = await embedImages(text, report); text = r.text; assets = r.assets; }
          const payload = JSON.parse(text);
          const tags = X.tags.split(',').map((t) => t.trim()).filter(Boolean);
          const name = X.name.trim() || G.defName;
          const meta = { id: slug(X.author || 'local') + '/' + slug(name), name, description: X.desc.trim(), author: X.author.trim(), version: '1.0.0', tags, license: '', min_version: core.VERSION, created: new Date().toISOString().slice(0, 10) };
          const cc = []; let m; const cre = /"type":"custom:([a-z0-9_-]+)"/g; while ((m = cre.exec(text))) { if (!/^(magic-cards|mcd2-)/.test(m[1]) && !cc.includes('custom:' + m[1])) cc.push('custom:' + m[1]); }
          const tpl = { magic_cards_template: FORMAT, type: G.type, meta, slots, assets, requires: { custom_cards: cc }, payload };
          X.result = { tpl, mineTpl: tpl, text: JSON.stringify(tpl, null, 2), report };
        } catch (e) { X.result = null; alert('Creating the template failed: ' + (e && e.message ? e.message : e)); }
        draw2();
      };
      draw2();
    };

    /* ───── template detail: preview, entities, warnings, insertion ───── */
    const stageView = () => {
      const { tpl, from } = stage;
      const slots = tpl.slots || [];
      const map = {}; slots.forEach((s) => { map[s.id] = guess(s.domain); });
      const R = analyze(tpl, core, hass());
      const S = { strip: false, consent: false, mode: 'replace', inGroup: false };
      const isCard = tpl.type === 'card';
      const hasObjs = (ed._cfg.objects || []).length > 0;
      S.mode = isCard ? (hasObjs ? 'views' : 'replace') : 'objects';
      const m = tpl.meta || {};
      const prev = h('div', { style: 'border-radius:10px;overflow:hidden;background:#fff' });
      const redraw = () => prev.replaceChildren(preview(tpl, map, 460, 300));
      const head = h('div', {}, h('div', { style: 'font-size:17px;font-weight:700;display:flex;gap:8px;align-items:center' }, h('ha-icon', { icon: m.icon || (isCard ? 'mdi:card-outline' : 'mdi:shape-outline') }), m.name),
        h('div', { class: 'hint', style: 'margin:2px 0 0' }, (isCard ? 'Whole card' : 'Objects (' + tpl.payload.objects.length + ')') + (m.author ? ' · author: ' + m.author : '') + (m.version ? ' · v' + m.version : '') + (m.license ? ' · license: ' + m.license : '') + (m.tags && m.tags.length ? ' · ' + m.tags.join(', ') : '')),
        m.description ? h('div', { style: 'margin:6px 0;font-size:14px;white-space:pre-wrap' }, m.description) : null);
      const slotRows = slots.map((s) => {
        const d = s.domain || '';
        const dl = h('datalist', { id: 'mc-lib-' + d + '-' + s.id }, Object.keys(states()).filter((e) => !d || e.startsWith(d + '.')).sort().map((e) => h('option', { value: e }, (states()[e].attributes && states()[e].attributes.friendly_name) || '')));
        const i = h('input', { type: 'text', value: map[s.id], list: 'mc-lib-' + d + '-' + s.id, placeholder: (d || 'entity') + '.…' });
        i.addEventListener('change', () => { map[s.id] = i.value.trim(); redraw(); });
        return h('div', { class: 'f' }, h('label', {}, s.label || ('Entity (' + d + ')')), dl, i, map[s.id] ? null : h('div', { class: 'hint' }, 'I did not find an entity of the domain ' + d + ' in your HA – leave it empty and set it later in the card.'));
      });
      /* upozornenia */
      const warn = [];
      if (R.minVersion) warn.push(h('div', { style: 'color:var(--error-color,#db4437)' }, 'The template requires Magic Cards ' + m.min_version + ' or newer (you have ' + core.VERSION + '). Some things may not work.'));
      if (R.unknownKinds.length) warn.push(h('div', { style: 'color:var(--error-color,#db4437)' }, 'Unknown object kinds (they become a rectangle): ' + R.unknownKinds.join(', ')));
      R.customCards.forEach((c) => warn.push(h('div', { style: c.present ? '' : 'color:var(--error-color,#db4437)' }, 'Embedded card ' + c.type + (c.present ? ' – is installed.' : ' – is NOT installed, install it (e.g. via HACS).'))));
      if (R.urls.length) warn.push(h('div', {}, 'External addresses (images, links): ' + R.urls.join(', ')));
      if (R.images) warn.push(h('div', {}, 'Contains embedded images (' + R.images + ' pcs, total ' + kb(R.imageBytes) + '). They are stored directly in the card configuration.'));
      const risk = h('div', {});
      if (R.needsConsent || R.actions.length || R.templates.length || R.html.length) {
        risk.append(h('div', { style: 'border:1px solid ' + (R.needsConsent ? '#ffa726' : 'var(--divider-color,#ccc)') + ';border-radius:10px;padding:10px 12px;background:' + (R.needsConsent ? 'rgba(255,167,38,.10)' : 'transparent') },
          h('div', { style: 'font-weight:600;display:flex;gap:6px;align-items:center' }, h('ha-icon', { icon: R.needsConsent ? 'mdi:alert-outline' : 'mdi:information-outline' }), 'What the template contains'),
          R.templates.length ? h('div', { style: 'margin-top:6px;font-size:13px' }, 'JS templates [[[ … ]]] (' + R.templates.length + '): these are small programs that run in your browser with access to your Home Assistant. Review them:') : null,
          R.templates.length ? h('details', {}, h('summary', { style: 'cursor:pointer;font-size:13px' }, 'Show templates'), h('pre', { style: 'white-space:pre-wrap;font-size:11.5px;max-height:180px;overflow:auto;margin:6px 0' }, R.templates.slice(0, 30).join('\n──\n'))) : null,
          R.html.length ? h('div', { style: 'margin-top:6px;font-size:13px' }, 'HTML that runs code (' + R.html.length + '): it runs in your browser with access to your Home Assistant.') : null,
          R.html.length ? h('details', {}, h('summary', { style: 'cursor:pointer;font-size:13px' }, 'Show HTML'), h('pre', { style: 'white-space:pre-wrap;font-size:11.5px;max-height:180px;overflow:auto;margin:6px 0' }, R.html.slice(0, 30).join('\n──\n'))) : null,
          R.actions.length ? h('div', { style: 'margin-top:6px;font-size:13px' }, 'Actions on click: ', ...R.actions.slice(0, 20).map((a, i) => h('span', { style: a.risky ? 'color:var(--error-color,#db4437);font-weight:600' : '' }, (i ? ' · ' : '') + a.label))) : null));
      }
      if (R.customCards.length) risk.append(h('div', { style: 'margin-top:6px;font-size:13px' }, 'Embedded cards (' + R.customCards.map((c) => c.type).join(', ') + '): they have their own settings, buttons and service calls (custom cards are other authors\' code). Review them before you agree (File button).'));
      const stripCb = R.needsConsent || R.actions.length || R.templates.length || R.html.length ? checkbox('Import without JS templates, actions, links and embedded cards (safer, objects will have no dynamic content and control)', false, (v) => { S.strip = v; refresh(); }) : null;
      const consentRow = h('div', { style: 'max-width:320px;font-size:13px' });
      const importBtn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => doImport() }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), target ? (target.kind === 'group' ? 'Import into the group' : 'Import into Tabs') : isCard ? 'Use the card' : 'Insert objects');
      const refresh = () => {
        consentRow.replaceChildren();
        const need = R.needsConsent && !S.strip;
        if (need) consentRow.append(checkbox('I have reviewed the content and understand that the template contains code / actions / embedded cards', S.consent, (v) => { S.consent = v; importBtn.disabled = !v; importBtn.style.opacity = v ? '' : '.5'; }));
        importBtn.disabled = need && !S.consent; importBtn.style.opacity = importBtn.disabled ? '.5' : '';
      };
      /* where to insert it */
      const dest = h('div', {});
      if (target) { /* import into a Group / Tabs object: the card becomes a group with its own layout (grid or X / Y) */
        const to = target.o;
        if (target.kind === 'group') {
          const nk = (to.children || []).length;
          dest.append(sec('Where to insert'), h('div', { class: 'hint' }, 'The card is inserted into the group “' + (to.name || to.id) + '” – the group takes over its layout (' + 'grid or X / Y), size and background.'),
            nk ? h('div', { style: 'color:var(--error-color,#db4437);font-size:13px;margin-top:6px' }, 'The group already contains ' + nk + ' object(s). They will be replaced (can be undone with Undo).') : null);
        } else {
          const pages = (to.children || []).filter((c) => c && c.kind === 'group' && !c.hidden);
          S.tabDest = 'new';
          const rNew = h('input', { type: 'radio', name: 'mc-lib-tab', checked: true }), rOld = h('input', { type: 'radio', name: 'mc-lib-tab', disabled: !pages.length });
          const pick = h('select', { disabled: true }, pages.map((c) => h('option', { value: c.id }, (c.tab && c.tab.name) || c.name || c.id)));
          rNew.addEventListener('change', () => { S.tabDest = 'new'; pick.disabled = true; });
          rOld.addEventListener('change', () => { S.tabDest = 'old'; pick.disabled = false; });
          S.tabPick = () => pick.value;
          dest.append(sec('Where to insert'),
            h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, rNew, 'As a new tab'),
            h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, rOld, 'Into an existing tab:', pick),
            h('div', { class: 'hint' }, 'The card is always wrapped into its own group (grid or X / Y, as it was created) placed at X 0 / Y 0 and keeps the size it has in the library.'));
        }
      } else if (isCard) {
        const opts = [['views', 'Add as a new view / views (the current card stays)'], ['objects', 'Insert only the objects of the main view into the current view'], ['replace', 'Replace the whole current card (can be undone with Undo)']];
        dest.append(sec('Where to insert'), ...opts.map(([k, l]) => { const r = h('input', { type: 'radio', name: 'mc-lib-dest', checked: S.mode === k }); r.addEventListener('change', () => { S.mode = k; }); return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, r, l); }));
      } else if (!target && ed._o && ed._o.kind === 'group') {
        dest.append(sec('Where to insert'), checkbox('Insert inside the selected group “' + (ed._o.name || ed._o.id) + '“', false, (v) => { S.inGroup = v; }));
      }
      const doImport = () => {
        try {
          let text = applyMap(JSON.stringify(tpl.payload), map);
          let p = safeThemes(safeParse(text)); cleanEmpty(p);
          if (S.strip || !R.needsConsent) cleanHtml(p, core.cleanSvg); /* before stripCode: the cleaning can join pieces into a template */
          scrub(p); if (S.strip) { dropThemes(p, core, hass()); stripCode(p); dropEmbedded(p); }
          p = safeParse(JSON.stringify(p)); /* the cleaning can join pieces into a forbidden name ("__pro<!---->to__") */
          /* checked again on the finished content: nothing may be inserted that was not listed and agreed to */
          const again = !S.strip && !R.needsConsent ? analyze({ type: tpl.type, payload: p, meta: {} }, core, hass()) : null;
          if (again && (again.templates.length || again.html.length || again.customCards.length || again.actions.some((a) => a.risky && !a.label.startsWith('controls ')))) throw new Error('The template hides code that appears only after it is processed. It was not inserted.');
          const notes = [];
          if (target) {
            const cfgIn = isCard ? p.config : { objects: p.objects, state_defs: p.state_defs };
            if (target.kind === 'group' && (target.o.children || []).length && !confirm('The group already contains ' + target.o.children.length + ' object(s). They will be replaced by the imported card.\nContinue?')) return;
            importIntoTarget(cfgIn, (m && m.name) || 'Imported', notes, S);
          } else if (isCard) importCard(p.config, S.mode, tpl, notes); else importObjects(p.objects, p.state_defs, '', S.inGroup ? ed._o : null, notes);
          ed._note = ['The template “' + m.name + '” inserted.'].concat(notes);
          if (S.strip && (R.templates.length || R.actions.length || R.html.length || R.customCards.length)) ed._note.push('Imported without JS templates, actions, links and embedded cards.');
          M.close(); ed._mode = 'design'; ed._build();
        } catch (e) { alert('Insert failed: ' + (e && e.message ? e.message : e)); }
      };
      const bottom = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px' },
        h('button', { class: 'tb', onclick: () => { stage = null; draw(); } }, h('ha-icon', { icon: 'mdi:arrow-left' }), 'Back'),
        h('span', { style: 'flex:1' }),
        from !== 'mine' ? h('button', { class: 'tb', title: 'Saves the template to My templates without inserting it into the card', onclick: async (ev) => {
          const b = ev.target.closest('button');
          try { let mode = ''; const ex = await findMine(hass(), tpl.meta.id); if (ex) mode = confirm('The template “' + ex.name + '” already exists in My.\nOK = overwrite, Cancel = save as new.') ? 'over' : 'new'; await saveMine(hass(), cl(tpl), mode); b.lastChild.textContent = 'Saved'; } catch (e) { alert(e && e.message ? e.message : String(e)); }
        } }, h('ha-icon', { icon: 'mdi:folder-plus-outline' }), h('span', {}, 'Save to My')) : null,
        consentRow,
        h('button', { class: 'tb', onclick: () => download(fname(tpl), JSON.stringify(tpl, null, 2)) }, h('ha-icon', { icon: 'mdi:download' }), 'File'),
        importBtn);
      body.replaceChildren(head, h('div', { style: 'height:10px' }), prev, R.templates.length || R.actions.length || R.html.length || R.customCards.length ? h('div', { class: 'hint', style: 'margin-top:4px' }, 'The preview is drawn without the JS templates, unsafe HTML, embedded cards and actions – no code of the template runs until you insert it.') : null, slots.length ? sec('Replace the entities with your own') : null, ...slotRows, warn.length ? sec('Upozornenia') : null, warn.length ? h('div', { style: 'font-size:13px;line-height:1.55' }, ...warn) : null, h('div', { style: 'height:8px' }), risk, stripCb, dest, bottom);
      refresh(); redraw();
    };
    /* ───── insertion into the card ───── */
    /* card states (state_defs): merging with the existing ones, on a collision a new ID; returns a map of old IDs to new ones */
    const mergeDefs = (holder, objs, defs) => {
      const remap = {};
      if (!defs || !defs.length) return remap;
      holder.state_defs = Array.isArray(holder.state_defs) ? holder.state_defs : [];
      defs.forEach((d) => {
        const ex = holder.state_defs.find((x) => x.id === d.id);
        if (ex && JSON.stringify(ex.cond) === JSON.stringify(d.cond)) return;
        const nd = cl(d);
        if (ex || holder.state_defs.some((x) => x.id === d.id)) { let n = 1; while (holder.state_defs.some((x) => x.id === 'st_' + n) || defs.some((x) => x !== d && x.id === 'st_' + n)) n++; nd.id = 'st_' + n; remap[d.id] = nd.id; }
        holder.state_defs.push(nd);
      });
      if (Object.keys(remap).length) walk(objs, (o) => { if (!isObj(o.states)) return; const ns = {}; Object.keys(o.states).forEach((k) => { ns[remap[k] || k] = o.states[k]; }); o.states = ns; });
      return remap;
    };
    const importObjects = (objs, defs, cardEnt, parent, notes) => {
      const list0 = objs.map((o) => { const x = cl(o); walk([x], (y) => { delete y.locked; }); return x; });
      mergeDefs(ed._cfg, list0, defs);
      const multiView = hasViews(ed._cfg);
      const vids = new Set((ed._cfg.views || []).map((v) => v.id)); let lostPage = 0;
      const added = [];
      list0.forEach((x) => {
        deepWalk(x, (a) => { if (isObj(a) && a.action === 'magic-page' && a.page && !vids.has(a.page)) { delete a.page; lostPage++; } });
        if (x.view !== '*' || !multiView) delete x.view;
        if (cardEnt && !x.entity && x.kind !== 'pager') x.entity = cardEnt;
        ed._reid(x);
        let list = ed._cfg.objects;
        if (parent) { parent.children = parent.children || []; list = parent.children; if (parent.kind === 'group' && (parent.group || {}).dir !== 'free' && x.css) { delete x.css.left; delete x.css.top; } }
        list.push(x);
        if (!parent && gridOn(ed._cfg)) ed._absNew(x);
        added.push(x.id);
      });
      ed._sel = added[0] || null; ed._ms.clear(); if (added.length > 1) added.forEach((id) => ed._ms.add(id));
      notes.push('Added objects: ' + added.length + '.');
      if (lostPage) notes.push('The “switch view” actions referred to views that are not in this card – the view reference was removed (' + lostPage + ').');
      ed._changed();
    };
    /* ───── import of a card into a Group / Tabs object: the card becomes a group with the layout it was created with (grid or X / Y) ───── */
    const pxs = (v) => (typeof v === 'number' && isFinite(v) ? v + 'px' : (typeof v === 'string' && /^\d+(\.\d+)?(px)?$/.test(v.trim()) ? parseFloat(v) + 'px' : ''));
    const cardParts = (config, name, notes) => {
      const imp = normalize(cl(config));
      const multi = hasViews(imp), V = multi && imp.views[0].id !== 'main' ? imp.views[0] : imp, mainId = multi ? imp.views[0].id : 'main';
      if (multi && imp.views.length > 1) notes.push('The card has more views – only the first one (“' + (imp.views[0].name || imp.views[0].id) + '”) was taken.');
      const objs = (imp.objects || []).filter((o) => !o.view || o.view === mainId || o.view === '*').map((o) => { const x = cl(o); walk([x], (y) => { delete y.locked; delete y.view; }); return x; });
      mergeDefs(ed._cfg, objs, imp.state_defs);
      /* unique IDs (the areas of the grid and the references are renamed too) */
      const used = new Set(ed._cfg.__xids || []); walk(ed._cfg.objects, (o) => used.add(o.id));
      const lm = {};
      const rename = (o) => { if (used.has(o.id)) { let k = 1; while (used.has(o.kind + '_' + k)) k++; lm[o.id] = o.kind + '_' + k; o.id = lm[o.id]; } used.add(o.id); (o.children || []).forEach(rename); };
      objs.forEach(rename);
      let grid = gridOn(V) ? cl(V.grid) : null;
      const hasLm = Object.keys(lm).length > 0;
      if (hasLm) {
        const fix = (v) => (typeof v === 'string' ? (lm[v] !== undefined ? lm[v] : v.replace(/"oid":"([^"]+)"/g, (mm, i) => (lm[i] ? '"oid":"' + lm[i] + '"' : mm))) : Array.isArray(v) ? v.map(fix) : isObj(v) ? Object.keys(v).reduce((a, k) => { a[k] = k === 'id' ? v[k] : fix(v[k]); return a; }, {}) : v);
        objs.forEach((o, i) => { const f = fix(o); Object.keys(o).forEach((k) => delete o[k]); Object.assign(o, f); });
        if (grid && Array.isArray(grid.areas)) grid.areas = grid.areas.map((row) => String(row).split(/(\s+)/).map((t) => (lm[t] !== undefined ? lm[t] : t)).join(''));
      }
      const vids = new Set((ed._cfg.views || []).map((v) => v.id)); let lost = 0;
      objs.forEach((x) => deepWalk(x, (a) => { if (isObj(a) && a.action === 'magic-page' && a.page && !vids.has(a.page)) { delete a.page; lost++; } }));
      if (lost) notes.push('The “switch view” actions referred to views that are not in this card – the view reference was removed (' + lost + ').');
      /* size: the same as the card has in the library */
      let w = pxs(V.width !== undefined ? V.width : imp.width), hh = pxs(V.height !== undefined ? V.height : imp.height);
      if (!w || !hh) {
        let mx = 0, my = 0;
        objs.forEach((o) => { const c = o.css || {}; const n = (k) => parseFloat(c[k]) || 0; mx = Math.max(mx, n('left') + n('width')); my = Math.max(my, n('top') + n('height')); });
        if (!w) w = (mx ? Math.ceil(mx + 16) : 320) + 'px'; if (!hh) hh = (my ? Math.ceil(my + 16) : 160) + 'px';
      }
      const css = { width: w, height: hh };
      VIEW_BG.forEach((k) => { const c = Object.assign({}, imp.css || {}, V.css || {}); if (c[k] !== undefined) css[k] = c[k]; });
      if (imp.bg_image || V.bg_image) notes.push('The background image of the card was not carried over.');
      const group = grid ? { dir: 'grid', grid } : { dir: 'free' };
      return { objs, group, css, entity: imp.entity, used, name };
    };
    const importIntoTarget = (config, name, notes, S0) => {
      const to = target.o, P = cardParts(config, name, notes);
      if (target.kind === 'group') {
        to.group = P.group; to.children = P.objs;
        to.css = Object.assign(to.css || {}, P.css); delete to.fill;
        if (P.entity && !to.entity) to.entity = P.entity;
        if (to.group.dir === 'free') (to.children || []).forEach((k) => { k.css = k.css || {}; if (k.css.left == null && k.css.right == null) k.css.left = '0px'; if (k.css.top == null && k.css.bottom == null) k.css.top = '0px'; });
        ed._sel = to.id; notes.push('The group was filled with the card (' + (P.group.dir === 'grid' ? 'grid' : 'X / Y') + ' layout, ' + P.css.width + ' × ' + P.css.height + ').');
      } else {
        let n = 1; while (P.used.has('group_' + n)) n++;
        const cg = { id: 'group_' + n, kind: 'group', name: P.name, group: P.group, css: Object.assign({ left: '0px', top: '0px' }, P.css), children: P.objs };
        P.used.add(cg.id);
        if (P.entity) cg.entity = P.entity;
        if (P.group.dir === 'free') cg.children.forEach((k) => { k.css = k.css || {}; if (k.css.left == null && k.css.right == null) k.css.left = '0px'; if (k.css.top == null && k.css.bottom == null) k.css.top = '0px'; });
        let page = null;
        if (S0.tabDest === 'old' && S0.tabPick) page = (to.children || []).find((c) => c.id === S0.tabPick());
        if (page) { page.children = page.children || []; page.children.push(cg); notes.push('Added to the tab “' + ((page.tab && page.tab.name) || page.name || page.id) + '”.'); }
        else {
          let m2 = 1; while (P.used.has('group_' + (n + m2))) m2++;
          page = { id: 'group_' + (n + m2), kind: 'group', name: P.name, group: { dir: 'free' }, css: { width: '100%', height: '100%' }, children: [cg] };
          to.children = to.children || []; to.children.push(page); notes.push('Added as a new tab “' + P.name + '”.');
        }
        ed._sel = cg.id; ed._coll = ed._coll || new Set(); ed._coll.add(cg.id); /* the imported card starts collapsed in the layers list */
      }
      ed._ms.clear(); ed._changed();
    };
    const importCard = (config, mode, tpl, notes) => {
      const imp = normalize(cl(config));
      if (mode === 'replace') {
        const c = normalize(cl(imp)); c.type = 'custom:magic-cards';
        if (c.popup && c.popup_name && window.MagicCardsPopup && window.MagicCardsPopup.names && ed._cfg.popup_name !== c.popup_name && window.MagicCardsPopup.names().includes(c.popup_name)) { c.popup_name = c.popup_name + ' 2'; notes.push('The popup name was already in use, renamed to “' + c.popup_name + '“.'); }
        ed._full = c; ed._view = 'main'; ed._lay = ''; ed._sel = null; ed._ms.clear(); ed._st = ''; if (ed._thSet) ed._thSet(c.theme_base || '');
        ed._project(); ed._geoSnap(); ed._emit();
        return;
      }
      if (mode === 'objects') {
        const objs = (imp.objects || []).filter((o) => !o.view || o.view === 'main' || (o.view === '*' && hasViews(ed._cfg)));
        importObjects(objs, imp.state_defs, imp.entity, null, notes);
        return;
      }
      /* new views */
      const full = cl(ed._mergedFull ? ed._mergedFull() : normalize(mergeView(ed._full || ed._cfg, ed._cfg, ed._view)));
      if (!hasViews(full)) full.views = [{ id: 'main', name: 'Main' }];
      const impViews = hasViews(imp) ? imp.views : [{ id: 'main', name: (tpl.meta && tpl.meta.name) || 'Imported' }];
      const vmap = {}, taken = new Set(full.views.map((v) => v.id)); let n = 2;
      impViews.forEach((v) => { while (taken.has('v' + n)) n++; vmap[v.id] = 'v' + n; taken.add('v' + n); });
      const used = new Set(); walk(full.objects, (o) => used.add(o.id));
      const newObjs = [], newViews = [];
      impViews.forEach((v) => {
        const nid = vmap[v.id], lm = {};
        const tn = (tpl.meta && tpl.meta.name) || 'Imported';
        const nv = v.id === 'main' ? { id: nid } : Object.assign(cl(v), { id: nid });
        nv.name = hasViews(imp) ? tn + ': ' + (v.name || v.id) : tn;
        if (v.id === 'main') {
          VIEW_BG.forEach((k) => { if (imp.css && imp.css[k] !== undefined) { nv.css = nv.css || {}; nv.css[k] = imp.css[k]; } });
          if (isObj(imp.grid)) nv.grid = cl(imp.grid);
          if (imp.bg_image) nv.bg_image = cl(imp.bg_image);
          if (imp.width !== undefined || imp.height !== undefined) { nv.size = true; if (imp.width !== undefined) nv.width = imp.width; if (imp.height !== undefined) nv.height = imp.height; }
        }
        const rename = (o) => { if (used.has(o.id)) { let k = 1; while (used.has(o.kind + '_' + k)) k++; lm[o.id] = o.kind + '_' + k; o.id = lm[o.id]; } used.add(o.id); (o.children || []).forEach(rename); };
        (imp.objects || []).filter((o) => o.view === '*' || (o.view || 'main') === v.id).forEach((o) => {
          const c = cl(o); walk([c], (y) => { delete y.locked; });
          rename(c); c.view = nid;
          if (imp.entity && !c.entity && c.kind !== 'pager') c.entity = imp.entity;
          deepWalk(c, (x) => { if (isObj(x) && x.action === 'magic-page' && x.page) { if (vmap[x.page]) x.page = vmap[x.page]; else delete x.page; } });
          newObjs.push(c);
        });
        if (nv.grid && Array.isArray(nv.grid.areas) && Object.keys(lm).length) nv.grid.areas = nv.grid.areas.map((row) => String(row).split(/(\s+)/).map((t) => lm[t] || t).join(''));
        newViews.push(nv);
      });
      mergeDefs(full, newObjs, imp.state_defs);
      full.views.push(...newViews); full.objects.push(...newObjs);
      ed._full = normalize(full); ed._view = vmap[impViews[0].id]; ed._sel = null; ed._ms.clear(); ed._st = '';
      ed._project(); ed._geoSnap(); ed._emit();
      notes.push('Added views: ' + newViews.length + '.');
    };

    /* ───── kreslenie ───── */
    const draw = () => {
      drawId++;
      tabsBar.replaceChildren(...TABS.map(([k, l]) => h('button', { class: !stage && tab === k ? 'on' : '', onclick: () => { tab = k; stage = null; startArg = ''; draw(); } }, l)));
      const foot = h('div', { style: 'display:flex;justify-content:flex-end;padding:8px 16px;border-top:1px solid var(--divider-color,#ddd)' }, h('button', { class: 'mode', onclick: () => M.close() }, 'Close'));
      M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), tabsBar, body, foot);
      body.scrollTop = 0;
      if (stage) return stageView();
      ({ mine: viewMine, community: viewCommunity, examples: viewEx, import: viewImport, export: viewExport })[tab]();
    };
    draw();
  }

  window.MagicCardsLibrary = { version: VERSION, format: FORMAT, open: ui, detectEntities, analyze, validate, applyMap, scrub, stripCode, cleanEmpty, exampleToTpl, listMine, saveMine, getMine, deleteMine };
  window.dispatchEvent(new Event('mc-library-ready'));
  console.info('%c MAGIC-CARDS-LIBRARY %c ' + VERSION + ' ', 'color:#fff;background:#26a69a;font-weight:700', 'color:#26a69a;background:#fff;font-weight:700');
})();
