import{t as c}from"./chunk-vDJp2WIW.js";import{$ as D,$a as Ny,Aa as Ie,As as wy,At as Li,Bt as gr,Ca as GS,Cs as tr,Da as Hf,Ea as Gm,Es as uy,F as ft,Fa as Jf,Fo as _D,Fs as yy,Ft as Po,Gt as rt,Ha as LT,Ho as cr,Ht as mr,I as qt,Io as _n,Kt as vr,L as Bl,Lo as _u,Ls as zw,Ma as Iv,Mo as Zd,N as It,Na as Iy,No as Zm,Ns as xl,Nt as Oo,Oa as Hl,Oo as YS,Ot as Ii,P as Wt,Pa as Je,Qa as NS,Ra as KT,Rs as zy,Rt as Zt,Sa as Fl,Si as te,To as WT,Ua as Ll,Uo as cy,Ut as pr$1,Va as L2,Wi as Mn$1,Xa as N,Xo as fs,Ya as My,Yo as fp,Za as N2,_n as Z,aa as $t,an as be,ba as FT,bi as ne,bn as he,bo as Ue,ca as AS,co as QT,cs as ly,do as RT,ds as ns,ea as wn$1,eo as OT,fn as oo,fo as Rl,fs as nt,gs as pr,hi as v,hn as B,ho as Sl,ia as $f,is as kT,jo as Z_,ko as YT,ks as wS,la as AT,ls as m,n as Z$1,na as $,no as Ol,ns as jb,on as fd,oo as Pl,ot as ii$1,qo as dy,rn as Yr,ro as P2,rs as kS,sn as ht,so as QC,t as J,to as Oi,uo as Qm,va as Ey,vo as UT,vs as q,wa as GT,wo as Vy,xs as qw,ya as F2,yo as Ua,ys as qT,zt as fr}from"./main-JOC5VC24.js";import{n as S}from"./chunk-B7mfBrXa.js";import{a as we,i as Q,n as De,o as y,r as Me,t as $$1}from"./chunk-DAU3EiqV.js";import{t as C}from"./chunk-CdxvvJeU.js";import{i as me,o as w,r as le,t as ae}from"./chunk-DJxYzvOu.js";import{n as Ue$1,r as Ze,t as F}from"./chunk-CUkJNmfF.js";import{A as na,B as sa,C as ir,D as lt,E as la,G as ua,H as ta,S as ia,b as fa,f as aa,h as ca,k as mo,m as ar,p as ao,r as Jl,v as ea,x as ha}from"./chunk-CygnrA-I.js";import{n as J$1,r as K,t as De$1}from"./chunk-EEUjTor6.js";import"./chunk-BP2rx_ld.js";import{a as hn$1,c as se,i as gn$1,l as un,n as ct,s as pn$1}from"./chunk-C0KR0ZkV.js";import{r as R}from"./chunk-CzW4Y54N.js";import{t as _}from"./chunk-Cbo4kPyu.js";var rn=new N(`CdkAccordion`);var sn=(()=>{class t{accordion=m(rn,{optional:!0,skipSelf:!0});_changeDetectorRef=m(Z_);_expansionDispatcher=m(mo);_openCloseAllSubscription=$.EMPTY;closed=new nt;opened=new nt;destroyed=new nt;expandedChange=new nt;id=m(B).getId(`cdk-accordion-child-`);get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let n=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,n)}else this.closed.emit();this._changeDetectorRef.markForCheck()}}_expanded=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Oi(!1);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,n)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===n&&this.id!==e&&(this.expanded=!1)}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions())}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe()}toggle(){this.disabled||(this.expanded=!this.expanded)}close(){this.disabled||(this.expanded=!1)}open(){this.disabled||(this.expanded=!0)}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e)})}static ɵfac=function(n){return new(n||t)};static ɵdir=Sl({type:t,selectors:[[`cdk-accordion-item`],[``,`cdkAccordionItem`,``]],inputs:{expanded:[2,`expanded`,`expanded`,F2],disabled:[2,`disabled`,`disabled`,F2]},outputs:{closed:`closed`,opened:`opened`,destroyed:`destroyed`,expandedChange:`expandedChange`},exportAs:[`cdkAccordionItem`],features:[kS([{provide:rn,useValue:void 0}])]})}return t})();var dn=new N(`MAT_ACCORDION`);var pn=new N(`MAT_EXPANSION_PANEL`);var bn=(()=>{class t{_template=m(tr);_expansionPanel=m(pn,{optional:!0});static ɵfac=function(n){return new(n||t)};static ɵdir=Sl({type:t,selectors:[[`ng-template`,`matExpansionPanelContent`,``]]})}return t})();var cn=new N(`MAT_EXPANSION_PANEL_DEFAULT_OPTIONS`);var ue=(()=>{class t extends sn{_viewContainerRef=m(pr);_animationsDisabled=ht();_document=m(Ie);_ngZone=m(Ue);_elementRef=m(cr);_renderer=m(ns);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e}_hideToggle=!1;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e}_togglePosition;afterExpand=new nt;afterCollapse=new nt;_inputChanges=new q;accordion=m(dn,{optional:!0,skipSelf:!0});_lazyContent;_body;_bodyWrapper;_portal;_headerId=m(B).getId(`mat-expansion-panel-header-`);constructor(){super();let e=m(cn,{optional:!0});this._expansionDispatcher=m(mo),e&&(this.hideToggle=e.hideToggle)}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":!1}_getExpandedState(){return this.expanded?`expanded`:`collapsed`}toggle(){this.expanded=!this.expanded}close(){this.expanded=!1}open(){this.expanded=!0}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(Zd(null),_n(()=>this.expanded&&!this._portal),$t(1)).subscribe(()=>{this._portal=new D(this._lazyContent._template,this._viewContainerRef)}),this._setupAnimationEvents()}ngOnChanges(e){this._inputChanges.next(e)}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete()}_containsFocus(){if(this._body){let e=this._document.activeElement,n=this._body.nativeElement;return e===n||n.contains(e)}return!1}_transitionEndListener=({target:e,propertyName:n})=>{e===this._bodyWrapper?.nativeElement&&n===`grid-template-rows`&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit()})};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,`transitionend`,this._transitionEndListener),e.classList.add(`mat-expansion-panel-animations-enabled`)},200)})}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`body`],n=[`bodyWrapper`],s=[[[`mat-expansion-panel-header`]],`*`,[[`mat-action-row`]]],g=[`mat-expansion-panel-header`,`*`,`mat-action-row`];function f(x,v){}return jb({type:t,selectors:[[`mat-expansion-panel`]],contentQueries:function(v,C,F){if(v&1&&Ey(F,bn,5),v&2){let ye;YT(ye=QT())&&(C._lazyContent=ye.first)}},viewQuery:function(v,C){if(v&1&&Iy(e,5)(n,5),v&2){let F;YT(F=QT())&&(C._body=F.first),YT(F=QT())&&(C._bodyWrapper=F.first)}},hostAttrs:[1,`mat-expansion-panel`],hostVars:4,hostBindings:function(v,C){v&2&&Ny(`mat-expanded`,C.expanded)(`mat-expansion-panel-spacing`,C._hasSpacing())},inputs:{hideToggle:[2,`hideToggle`,`hideToggle`,F2],togglePosition:`togglePosition`},outputs:{afterExpand:`afterExpand`,afterCollapse:`afterCollapse`},exportAs:[`matExpansionPanel`],features:[kS([{provide:dn,useValue:void 0},{provide:pn,useExisting:t}]),Zm,_u],ngContentSelectors:g,decls:9,vars:4,consts:[[`bodyWrapper`,``],[`body`,``],[1,`mat-expansion-panel-content-wrapper`],[`role`,`region`,1,`mat-expansion-panel-content`,3,`id`],[1,`mat-expansion-panel-body`],[3,`cdkPortalOutlet`]],template:function(v,C){v&1&&(WT(s),qT(0),fs(1,`div`,2,0)(3,`div`,3,1)(5,`div`,4),qT(6,1),Qm(7,f,0,0,`ng-template`,5),xl(),qT(8,2),xl()()),v&2&&(QC(),cy(`inert`,C.expanded?null:``),QC(2),uy(`id`,C.id),cy(`aria-labelledby`,C._headerId),QC(4),uy(`cdkPortalOutlet`,C._portal))},dependencies:[ii$1],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-expansion-container-text-color, var(--%NS%mat-sys-on-surface));
  border-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--%NS%mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--%NS%mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--%NS%mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: minmax(0, 0fr);
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: minmax(0, 1fr);
}
@supports not (grid-template-rows: minmax(0, 0fr)) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--%NS%mat-expansion-container-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-expansion-container-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-expansion-container-text-weight, var(--%NS%mat-sys-body-large-weight));
  line-height: var(--%NS%mat-expansion-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  letter-spacing: var(--%NS%mat-expansion-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--%NS%mat-expansion-actions-divider-color, var(--%NS%mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})})()}return t})();var mn=(()=>{class t{panel=m(ue,{host:!0});_element=m(cr);_focusMonitor=m(be);_changeDetectorRef=m(Z_);_parentChangeSubscription=$.EMPTY;constructor(){m(he).load(oo);let e=this.panel,n=m(cn,{optional:!0}),s=m(new Iv(`tabindex`),{optional:!0}),g=e.accordion?e.accordion._stateChanges.pipe(_n(f=>!!(f.hideToggle||f.togglePosition))):Je;this.tabIndex=parseInt(s||``)||0,this._parentChangeSubscription=_D(e.opened,e.closed,g,e._inputChanges.pipe(_n(f=>!!(f.hideToggle||f.disabled||f.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(_n(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,`program`)),n&&(this.expandedHeight=n.expandedHeight,this.collapsedHeight=n.collapsedHeight)}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle()}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return!this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Yr(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,n){e?this._focusMonitor.focusVia(this._element,e,n):this._element.nativeElement.focus(n)}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this)})}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element)}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[[[`mat-panel-title`]],[[`mat-panel-description`]],`*`],n=[`mat-panel-title`,`mat-panel-description`,`*`];function s(g,f){g&1&&(Rl(0,`span`,1),Jf(),Rl(1,`svg`,2),dy(2,`path`,3),Ol()())}return jb({type:t,selectors:[[`mat-expansion-panel-header`]],hostAttrs:[`role`,`button`,1,`mat-expansion-panel-header`,`mat-focus-indicator`],hostVars:13,hostBindings:function(f,x){f&1&&yy(`click`,function(){return x._toggle()})(`keydown`,function(C){return x._keydown(C)}),f&2&&(cy(`id`,x.panel._headerId)(`tabindex`,x.disabled?-1:x.tabIndex)(`aria-controls`,x._getPanelId())(`aria-expanded`,x._isExpanded())(`aria-disabled`,x.panel.disabled),My(`height`,x._getHeaderHeight()),Ny(`mat-expanded`,x._isExpanded())(`mat-expansion-toggle-indicator-after`,x._getTogglePosition()===`after`)(`mat-expansion-toggle-indicator-before`,x._getTogglePosition()===`before`))},inputs:{expandedHeight:`expandedHeight`,collapsedHeight:`collapsedHeight`,tabIndex:[2,`tabIndex`,`tabIndex`,g=>g==null?0:L2(g)]},ngContentSelectors:n,decls:5,vars:3,consts:[[1,`mat-content`],[1,`mat-expansion-indicator`],[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 -960 960 960`,`aria-hidden`,`true`,`focusable`,`false`],[`d`,`M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z`]],template:function(f,x){f&1&&(WT(e),Rl(0,`span`,0),qT(1),qT(2,1),qT(3,2),Ol(),AT(4,s,3,0,`span`,1)),f&2&&(Ny(`mat-content-hide-toggle`,!x._showToggle()),QC(4),RT(x._showToggle()?4:-1))},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
  outline: 0;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--%NS%mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--%NS%mat-expansion-header-text-font, var(--%NS%mat-sys-title-medium-font));
  font-size: var(--%NS%mat-expansion-header-text-size, var(--%NS%mat-sys-title-medium-size));
  font-weight: var(--%NS%mat-expansion-header-text-weight, var(--%NS%mat-sys-title-medium-weight));
  line-height: var(--%NS%mat-expansion-header-text-line-height, var(--%NS%mat-sys-title-medium-line-height));
  letter-spacing: var(--%NS%mat-expansion-header-text-tracking, var(--%NS%mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--%NS%mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--%NS%mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--%NS%mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--%NS%mat-expansion-container-background-color, var(--%NS%mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--%NS%mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--%NS%mat-expansion-header-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--%NS%mat-expansion-header-description-color, var(--%NS%mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--%NS%mat-expansion-header-indicator-color, var(--%NS%mat-sys-on-surface-variant));
  display: var(--%NS%mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})})()}return t})();var gn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵdir=Sl({type:t,selectors:[[`mat-panel-title`]],hostAttrs:[1,`mat-expansion-panel-header-title`]})}return t})();var xn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Gm({type:t});static ɵinj=Ua({imports:[Z]})}return t})();var hn={"zh-TW":ao};var vn=[`addDialog`];var Sn=[`editDialog`];function wn(t,o){t&1&&ly(0,`app-page-state`,6)}function Mn(t,o){if(t&1){let e=UT();fs(0,`app-page-state`,9),yy(`retry`,function(){Hf(e);let s=GT();return $f(s.sheetConfig.refresh())}),xl()}if(t&2){GT();let e=AS(1),n=AS(2);uy(`message`,e.loadFailed)(`retryLabel`,n.retry)}}function En(t,o){if(t&1&&(fs(0,`th`,26),wS(1),xl()),t&2){let e=GT(2);QC(),Vy(e.i18n.t().common.columnNo)}}function Tn(t,o){if(t&1&&(fs(0,`td`,27),wS(1),xl()),t&2){let e=o.$implicit,n=GT(2);QC(),Vy(n.rowNumbers().get(e))}}function Pn(t,o){if(t&1&&(fs(0,`th`,28),wS(1),xl()),t&2){GT(2);let e=AS(0);QC(),Vy(e.columnName)}}function Dn(t,o){if(t&1&&(fs(0,`mat-icon`,31),wS(1,`error`),xl()),t&2){let e=GT().$implicit,n=GT(2),s=AS(0);uy(`matTooltip`,n.issueText(e)),cy(`aria-label`,s.issueLabel+`：`+n.issueText(e))}}function kn(t,o){if(t&1&&(fs(0,`span`,32),wS(1),xl()),t&2){GT(3);let e=AS(0);QC(),Vy(e.activeBadge)}}function Nn(t,o){if(t&1&&(fs(0,`td`,29)(1,`div`,30),wS(2),AT(3,Dn,2,2,`mat-icon`,31),AT(4,kn,2,1,`span`,32),xl()()),t&2){let e=o.$implicit,n=GT(2);QC(2),Pl(` `,e.name,` `),QC(),RT(n.issueOf(e)?3:-1),QC(),RT(e.isActive?4:-1)}}function In(t,o){if(t&1&&(fs(0,`th`,33),wS(1),xl()),t&2){GT(2);let e=AS(0);QC(),Vy(e.columnSheetId)}}function An(t,o){if(t&1&&(fs(0,`td`,34)(1,`code`,35),wS(2),xl()()),t&2){let e=o.$implicit;QC(2),Vy(e.sheetId)}}function On(t,o){if(t&1&&(fs(0,`th`,33),wS(1),xl()),t&2){GT(2);let e=AS(0);QC(),Vy(e.columnCreatedAt)}}function Fn(t,o){if(t&1&&(fs(0,`td`,34),wS(1),xl()),t&2){let e=o.$implicit,n=GT(2);QC(),Vy(n.formatDate(e.createdAt))}}function Hn(t,o){if(t&1&&(fs(0,`th`,36),wS(1),xl()),t&2){GT(2);let e=AS(0);QC(),Vy(e.columnActions)}}function Rn(t,o){if(t&1){let e=UT();fs(0,`td`,29)(1,`div`,37)(2,`button`,38),yy(`click`,function(){let s=Hf(e).$implicit,g=GT(2);return $f(g.selectSheet(s))}),fs(3,`mat-icon`),wS(4,`login`),xl(),wS(5),xl(),fs(6,`button`,39),yy(`click`,function(s){let g=Hf(e).$implicit,f=GT(2);return $f(f.openEditDialog(g,s))}),fs(7,`mat-icon`),wS(8,`edit`),xl()(),fs(9,`button`,40),yy(`click`,function(s){let g=Hf(e).$implicit,f=GT(2);return $f(f.deleteSheet(g,s))}),fs(10,`mat-icon`),wS(11,`delete`),xl()()()()}if(t&2){let e=o.$implicit,n=GT(2),s=AS(0);QC(2),Ny(`btn-current`,e.isActive),uy(`matButton`,e.isActive?`filled`:`outlined`)(`disabled`,e.isActive||!!n.issueOf(e)),QC(3),Pl(` `,s.use,` `),QC(),uy(`matTooltip`,s.edit)(`disabled`,!!n.issueOf(e)),cy(`aria-label`,s.edit),QC(3),uy(`matTooltip`,s.delete),cy(`aria-label`,s.delete)}}function Ln(t,o){t&1&&ly(0,`tr`,41)}function Vn(t,o){if(t&1&&ly(0,`tr`,42),t&2){let e=o.$implicit;uy(`appActiveRow`,e.id)}}function zn(t,o){if(t&1){let e=UT();fs(0,`div`,8)(1,`div`,10)(2,`table`,11),yy(`matSortChange`,function(s){Hf(e);let g=GT();return $f(g.onSort(s))}),Fl(3,12),Qm(4,En,2,1,`th`,13)(5,Tn,2,1,`td`,14),Ll(),Fl(6,15),Qm(7,Pn,2,1,`th`,16)(8,Nn,5,3,`td`,17),Ll(),Fl(9,18),Qm(10,In,2,1,`th`,19)(11,An,3,1,`td`,20),Ll(),Fl(12,21),Qm(13,On,2,1,`th`,19)(14,Fn,2,1,`td`,20),Ll(),Fl(15,22),Qm(16,Hn,2,1,`th`,23)(17,Rn,12,10,`td`,17),Ll(),Qm(18,Ln,1,0,`tr`,24)(19,Vn,1,1,`tr`,25),xl()()()}if(t&2){let e=GT();QC(2),uy(`dataSource`,e.sortedConfigs()),QC(16),uy(`matHeaderRowDef`,e.displayedColumns)(`matHeaderRowDefSticky`,!0),QC(),uy(`matRowDefColumns`,e.displayedColumns)}}function Bn(t,o){t&1&&ly(0,`app-page-state`)}function jn(t,o){if(t&1&&(fs(0,`mat-error`),wS(1),xl()),t&2){let e=GT(2);QC(),Vy(e.errorOf(e.createForm.controls.name))}}function qn(t,o){if(t&1&&(fs(0,`p`,54),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function $n(t,o){if(t&1){let e=UT();fs(0,`button`,72),yy(`click`,function(){Hf(e);let s=GT(2);return $f(s.clearFolder())}),fs(1,`mat-icon`),wS(2,`close`),xl()()}if(t&2){GT(2);let e=AS(0);uy(`matTooltip`,e.clearFolder),cy(`aria-label`,e.clearFolder)}}function Gn(t,o){if(t&1&&(fs(0,`li`),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function Qn(t,o){if(t&1&&(fs(0,`li`),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function Wn(t,o){t&1&&ly(0,`mat-spinner`,66)}function Zn(t,o){t&1&&(fs(0,`mat-icon`),wS(1,`add_to_drive`),xl())}function Kn(t,o){if(t&1&&(fs(0,`mat-error`),wS(1),xl()),t&2){let e=GT(2);QC(),Vy(e.errorOf(e.existingForm.controls.name))}}function Xn(t,o){if(t&1&&(fs(0,`p`,54),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function Un(t,o){if(t&1&&(fs(0,`li`),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function Yn(t,o){if(t&1&&(fs(0,`li`),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function Jn(t,o){if(t&1){let e=UT();fs(0,`h2`,43),wS(1),xl(),fs(2,`mat-dialog-content`)(3,`div`,44)(4,`section`,45)(5,`h3`,46)(6,`mat-icon`),wS(7,`note_add`),xl(),wS(8),xl(),fs(9,`p`,47),wS(10),xl(),fs(11,`form`,48),yy(`ngSubmit`,function(){Hf(e);let s=GT();return $f(s.createTemplate())}),fs(12,`div`,49)(13,`label`,50),wS(14),fs(15,`span`,51),wS(16,`*`),xl()(),fs(17,`mat-form-field`,52)(18,`input`,53),zw(),xl(),AT(19,jn,2,1,`mat-error`),xl(),FT(20,qn,2,1,`p`,54,kT),xl(),fs(22,`div`,49)(23,`span`,55),wS(24),xl(),fs(25,`div`,56)(26,`mat-icon`,57),wS(27,`folder`),xl(),fs(28,`span`,58),wS(29),xl(),AT(30,$n,3,2,`button`,59),fs(31,`button`,60),yy(`click`,function(){Hf(e);let s=GT();return $f(s.pickFolder())}),fs(32,`mat-icon`),wS(33,`drive_folder_upload`),xl(),wS(34),xl()()(),fs(35,`button`,61)(36,`mat-icon`),wS(37,`add_circle`),xl(),wS(38),xl()(),fs(39,`mat-expansion-panel`,62)(40,`mat-expansion-panel-header`)(41,`mat-panel-title`)(42,`mat-icon`),wS(43,`help_outline`),xl(),wS(44),xl()(),fs(45,`h4`),wS(46),xl(),fs(47,`ol`,63),FT(48,Gn,2,1,`li`,null,OT),xl(),fs(50,`div`,64)(51,`mat-icon`),wS(52,`warning`),xl(),fs(53,`div`)(54,`strong`),wS(55),xl(),fs(56,`ul`),FT(57,Qn,2,1,`li`,null,OT),xl()()()()(),fs(59,`section`,45)(60,`h3`,46)(61,`mat-icon`),wS(62,`link`),xl(),wS(63),xl(),fs(64,`p`,47),wS(65),xl(),fs(66,`form`,48),yy(`ngSubmit`,function(){Hf(e);let s=GT();return $f(s.addExisting())}),fs(67,`div`,49)(68,`span`,55),wS(69),fs(70,`span`,51),wS(71,`*`),xl()(),fs(72,`div`,56)(73,`mat-icon`,57),wS(74,`table_view`),xl(),fs(75,`span`,58),wS(76),xl()(),fs(77,`button`,65),yy(`click`,function(){Hf(e);let s=GT();return $f(s.pickSheet())}),AT(78,Wn,1,0,`mat-spinner`,66)(79,Zn,2,0,`mat-icon`),wS(80),xl()(),fs(81,`div`,49)(82,`label`,67),wS(83),fs(84,`span`,51),wS(85,`*`),xl()(),fs(86,`mat-form-field`,52)(87,`input`,68),zw(),xl(),AT(88,Kn,2,1,`mat-error`),xl(),FT(89,Xn,2,1,`p`,54,kT),fs(91,`small`,69),wS(92),xl()(),fs(93,`button`,61)(94,`mat-icon`),wS(95,`check`),xl(),wS(96),xl()(),fs(97,`mat-expansion-panel`,62)(98,`mat-expansion-panel-header`)(99,`mat-panel-title`)(100,`mat-icon`),wS(101,`help_outline`),xl(),wS(102),xl()(),fs(103,`h4`),wS(104),xl(),fs(105,`ol`,63),FT(106,Un,2,1,`li`,null,OT),xl(),fs(108,`div`,64)(109,`mat-icon`),wS(110,`warning`),xl(),fs(111,`div`)(112,`strong`),wS(113),xl(),fs(114,`ul`),FT(115,Yn,2,1,`li`,null,OT),xl()()()()()()(),fs(117,`mat-dialog-actions`,70)(118,`button`,71),yy(`click`,function(){Hf(e);let s=GT();return $f(s.closeDialog())}),fs(119,`mat-icon`),wS(120,`close`),xl(),wS(121),xl()()}if(t&2){let e=GT(),n=AS(0),s=AS(1),g=AS(2);QC(),Vy(n.dialogTitle),QC(7),Pl(` `,n.createTitle,` `),QC(2),Vy(n.createDescription),QC(),uy(`formGroup`,e.createForm),QC(3),Pl(``,n.sheetNameLabel,` `),QC(4),uy(`placeholder`,n.sheetNamePlaceholder),qw(),QC(),RT(e.errorOf(e.createForm.controls.name)?19:-1),QC(),LT(e.errorDetailsOf(e.createForm.controls.name)),QC(4),Vy(n.folderLabel),QC(5),Vy(e.sheetConfig.pickedFolder()?.name||n.folderRoot),QC(),RT(e.sheetConfig.pickedFolder()?30:-1),QC(4),Pl(` `,n.pickFolder,` `),QC(),uy(`disabled`,e.createForm.invalid),QC(3),Pl(` `,n.createTemplate,` `),QC(6),Pl(` `,n.instructionsTitle,` `),QC(2),Vy(n.stepsTitle),QC(2),LT(n.createSteps),QC(7),Vy(n.noticeTitle),QC(2),LT(n.createNotices),QC(6),Pl(` `,n.existingTitle,` `),QC(2),Vy(n.existingDescription),QC(),uy(`formGroup`,e.existingForm),QC(3),Pl(``,n.pickedSheetLabel,` `),QC(6),Ny(`placeholder`,!e.sheetConfig.fetchedSheet()),QC(),Pl(` `,e.sheetConfig.fetchedSheet()?.title||n.noSheetPicked,` `),QC(),uy(`disabled`,e.sheetConfig.fetchingInfo()),QC(),RT(e.sheetConfig.fetchingInfo()?78:79),QC(2),Pl(` `,e.sheetConfig.fetchingInfo()?n.pickingSheet:n.pickSheet,` `),QC(3),Pl(``,n.sheetNameLabel,` `),QC(4),uy(`placeholder`,s.pickSheetFirst),qw(),QC(),RT(e.errorOf(e.existingForm.controls.name)?88:-1),QC(),LT(e.errorDetailsOf(e.existingForm.controls.name)),QC(3),Vy(n.renameHint),QC(),uy(`disabled`,!e.canAddExisting()),QC(3),Pl(` `,n.addExisting,` `),QC(6),Pl(` `,n.instructionsTitle,` `),QC(2),Vy(n.stepsTitle),QC(2),LT(n.existingSteps),QC(7),Vy(n.noticeTitle),QC(2),LT(n.existingNotices),QC(6),Pl(` `,g.cancel,` `)}}function ei(t,o){t&1&&ly(0,`app-record-id`,73),t&2&&uy(`id`,o.id)}function ti(t,o){if(t&1&&(fs(0,`mat-error`),wS(1),xl()),t&2){let e=GT(2);QC(),Vy(e.errorOf(e.editForm.controls.name))}}function ni(t,o){if(t&1&&(fs(0,`p`,54),wS(1),xl()),t&2){let e=o.$implicit;QC(),Vy(e)}}function ii(t,o){if(t&1){let e=UT();fs(0,`h2`,43),wS(1),AT(2,ei,1,1,`app-record-id`,73),xl(),fs(3,`mat-dialog-content`)(4,`form`,74),yy(`ngSubmit`,function(){Hf(e);let s=GT();return $f(s.saveEdit())}),fs(5,`div`,49)(6,`span`,55),wS(7),xl(),fs(8,`code`,75),wS(9),xl()(),fs(10,`div`,49)(11,`label`,76),wS(12),fs(13,`span`,51),wS(14,`*`),xl()(),fs(15,`mat-form-field`,52)(16,`input`,77),zw(),xl(),AT(17,ti,2,1,`mat-error`),xl(),FT(18,ni,2,1,`p`,54,kT),fs(20,`small`,69),wS(21),xl()()()(),fs(22,`mat-dialog-actions`,70)(23,`button`,71),yy(`click`,function(){Hf(e);let s=GT();return $f(s.closeDialog())}),fs(24,`mat-icon`),wS(25,`close`),xl(),wS(26),xl(),fs(27,`button`,78),yy(`click`,function(){Hf(e);let s=GT();return $f(s.saveEdit())}),fs(28,`mat-icon`),wS(29,`check`),xl(),wS(30),xl()()}if(t&2){let e,n=GT(),s=AS(0),g=AS(2);QC(),Pl(` `,s.editDialogTitle,` `),QC(),RT((e=n.editingConfig())?2:-1,e),QC(2),uy(`formGroup`,n.editForm),QC(3),Vy(s.editSheetIdLabel),QC(2),Vy(n.editingConfig()?.sheetId),QC(3),Pl(``,s.sheetNameLabel,` `),QC(4),qw(),QC(),RT(n.errorOf(n.editForm.controls.name)?17:-1),QC(),LT(n.errorDetailsOf(n.editForm.controls.name)),QC(3),Vy(s.editHint),QC(5),Pl(` `,g.cancel,` `),QC(),uy(`disabled`,n.editForm.invalid),QC(3),Pl(` `,s.save,` `)}}var _e=wn$1.sheetNameMaxLength;var fn=class t{rowNumbers=YS(()=>new Map(this.sortedConfigs().map((o,e)=>[o,e+1])));sheetConfig=m(v);i18n=m(ft);text=YS(()=>hn[this.i18n.locale()]);_notification=m(c);_dialog=m(ct);_fb=m(gr);createForm=this._fb.group({name:[``,[rt.required,rt.maxLength(_e)]]});existingForm=this._fb.group({name:[{value:``,disabled:!0},[rt.required,rt.maxLength(_e)]]});editForm=this._fb.group({name:[``,[rt.required,rt.maxLength(_e)]]});notices=Oi([]);editingConfig=Oi(null);sort=Oi({active:`createdAt`,direction:`desc`});sortedConfigs=YS(()=>Me(this.sheetConfig.configs(),this.sort().active,this.sort().direction));onSort(o){this.sort.set(o)}displayedColumns=[`no`,`name`,`sheetId`,`createdAt`,`actions`];_addDialogTpl=N2.required(`addDialog`);_editDialogTpl=N2.required(`editDialog`);_dialogRef=null;constructor(){De$1(()=>this.sheetConfig.refresh(),()=>this.sheetConfig.loadStatus()===`loading`||this.sheetConfig.saveStatus()===`loading`),P2(()=>{this.sheetConfig.loadStatus()===`success`&&this.sheetConfig.configs().length===0&&Hl(()=>this.openAddDialog())}),fp(()=>{let o=this.sheetConfig.fetchedSheet();Hl(()=>{let e=this.existingForm.controls.name;o?(e.setValue(o.title),e.enable()):(e.reset(``),e.disable())})}),fp(()=>{this.sheetConfig.saveStatus()===`success`&&Hl(()=>this.closeDialog())})}openHelp(){let o=Jl[this.i18n.locale()];ar(this._dialog,{title:o.helpTitle,sections:o.helpSections,labels:ir(this.i18n.t().common)})}ngOnDestroy(){this._dialogRef?.close()}openAddDialog(){this._dialogRef||(this.sheetConfig.addDialogOpened(),this.createForm.reset({name:this.text().templateSheetTitle}),this._openDialog(this._addDialogTpl(),Mn$1.addSheet))}openEditDialog(o,e){e.stopPropagation(),!this._dialogRef&&(this.editingConfig.set(o),this.editForm.reset({name:o.name}),this._openDialog(this._editDialogTpl(),Mn$1.editSheet))}closeDialog(){this._dialogRef?.close()}_openDialog(o,e){this._dialogRef=this._dialog.open(o,{width:e,maxWidth:Mn$1.maxWidth}),this._dialogRef.afterClosed().subscribe(()=>this._dialogRef=null)}pickFolder(){this.sheetConfig.pickFolder()}clearFolder(){this.sheetConfig.clearFolder()}createTemplate(){if(this.createForm.invalid){this.createForm.markAllAsTouched(),this._notification.show(`error`,`common.errorTitle`,`common.requiredFields`);return}this.sheetConfig.createTemplate(this.createForm.controls.name.value??``)}pickSheet(){this.sheetConfig.pickExisting()}canAddExisting(){return!!this.sheetConfig.fetchedSheet()&&this.existingForm.valid}addExisting(){let o=this.sheetConfig.fetchedSheet();if(!o||!this.canAddExisting()){this._notification.show(`error`,`common.errorTitle`,`sheetConfig.pickSheetFirst`);return}this.sheetConfig.addExisting(o.sheetId,this.existingForm.controls.name.value??``,o.title)}saveEdit(){let o=this.editingConfig();if(!o)return;if(this.editForm.invalid){this._notification.show(`error`,`common.errorTitle`,`common.requiredFields`);return}let e=(this.editForm.controls.name.value??``).trim();if(e===o.name){this.closeDialog();return}this.sheetConfig.rename(o.id,e)}selectSheet(o){this.sheetConfig.select(o.id)}deleteSheet(o,e){e.stopPropagation();let n=this.i18n.t();w(this._dialog,{title:this.text().deleteConfirmTitle,message:this.text().deleteConfirm(o.name),confirmLabel:n.common.delete,cancelLabel:n.common.cancel,danger:!0}).subscribe(s=>{s&&this.sheetConfig.remove(o.id,o.name)})}errorOf(o){return le(ae(o,this.i18n.t().common),this.i18n.t().common.fieldSeeBelow)}errorDetailsOf(o){return me([ae(o,this.i18n.t().common)])}issueOf(o){return this.sheetConfig.issues()[o.id]}issueText(o){let e=this.issueOf(o);return e?this.i18n.translate(e.messageKey,e.params):``}formatDate(o){return ne(te(new Date(o)))}static ɵfac=function(e){return new(e||t)};static ɵcmp=jb({type:t,selectors:[[`app-sheet-config`]],viewQuery:function(e,n){e&1&&wy(n._addDialogTpl,vn,5)(n._editDialogTpl,Sn,5),e&2&&KT(2)},decls:15,vars:8,consts:[[`addDialog`,``],[`editDialog`,``],[1,`page`],[3,`help`,`title`,`showHelp`],[3,`add`,`label`],[3,`notices`],[`kind`,`loading`],[`kind`,`error`,3,`message`,`retryLabel`],[1,`table-card`],[`kind`,`error`,3,`retry`,`message`,`retryLabel`],[1,`table-scroll`],[`mat-table`,``,`appActiveRows`,``,`matSort`,``,`matSortActive`,`createdAt`,`matSortDirection`,`desc`,1,`config-table`,3,`matSortChange`,`dataSource`],[`matColumnDef`,`no`],[`mat-header-cell`,``,`class`,`list-no`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`list-no`,4,`matCellDef`],[`matColumnDef`,`name`],[`mat-header-cell`,``,`mat-sort-header`,``,4,`matHeaderCellDef`],[`mat-cell`,``,4,`matCellDef`],[`matColumnDef`,`sheetId`],[`mat-header-cell`,``,`mat-sort-header`,``,`class`,`hide-mobile`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`hide-mobile`,4,`matCellDef`],[`matColumnDef`,`createdAt`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,`class`,`actions-column`,4,`matHeaderCellDef`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,3,`appActiveRow`,4,`matRowDef`,`matRowDefColumns`],[`mat-header-cell`,``,1,`list-no`],[`mat-cell`,``,1,`list-no`],[`mat-header-cell`,``,`mat-sort-header`,``],[`mat-cell`,``],[1,`config-name`],[`tabindex`,`0`,1,`issue-icon`,3,`matTooltip`],[1,`tag`,`tag--success`],[`mat-header-cell`,``,`mat-sort-header`,``,1,`hide-mobile`],[`mat-cell`,``,1,`hide-mobile`],[1,`sheet-id`],[`mat-header-cell`,``,1,`actions-column`],[1,`action-buttons`],[`type`,`button`,3,`click`,`matButton`,`disabled`],[`matIconButton`,``,`type`,`button`,1,`edit-btn`,3,`click`,`matTooltip`,`disabled`],[`matIconButton`,``,`type`,`button`,1,`btn-danger`,3,`click`,`matTooltip`],[`mat-header-row`,``],[`mat-row`,``,3,`appActiveRow`],[`mat-dialog-title`,``],[1,`add-columns`],[1,`add-column`],[1,`column-title`],[1,`column-description`],[`autocomplete`,`off`,1,`column-form`,3,`ngSubmit`,`formGroup`],[1,`form-group`],[`for`,`createName`,1,`form-label`],[1,`required`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`w-full`],[`autocomplete`,`off`,`matInput`,``,`id`,`createName`,`formControlName`,`name`,3,`placeholder`],[`role`,`alert`,1,`error-box`],[1,`form-label`],[1,`picked-row`],[1,`picked-icon`],[1,`picked-name`],[`matIconButton`,``,`type`,`button`,3,`matTooltip`],[`matButton`,`outlined`,`type`,`button`,3,`click`],[`matButton`,`filled`,`type`,`submit`,1,`column-action`,3,`disabled`],[1,`instructions-panel`],[1,`steps-list`],[1,`warning-box`],[`matButton`,`outlined`,`type`,`button`,1,`pick-button`,3,`click`,`disabled`],[`diameter`,`16`,1,`button-spinner`],[`for`,`existingName`,1,`form-label`],[`autocomplete`,`off`,`matInput`,``,`id`,`existingName`,`formControlName`,`name`,3,`placeholder`],[1,`field-hint`],[`align`,`end`],[`matButton`,``,`type`,`button`,3,`click`],[`matIconButton`,``,`type`,`button`,3,`click`,`matTooltip`],[3,`id`],[`autocomplete`,`off`,3,`ngSubmit`,`formGroup`],[1,`sheet-id`,`readonly-id`],[`for`,`editName`,1,`form-label`],[`autocomplete`,`off`,`matInput`,``,`id`,`editName`,`formControlName`,`name`],[`matButton`,`filled`,`type`,`button`,3,`click`,`disabled`]],template:function(e,n){if(e&1&&(zy(0)(1)(2),fs(3,`div`,2)(4,`app-page-header`,3),yy(`help`,function(){return n.openHelp()}),fs(5,`app-add-button`,4),yy(`add`,function(){return n.openAddDialog()}),xl()(),ly(6,`app-page-notices`,5),AT(7,wn,1,0,`app-page-state`,6)(8,Mn,1,2,`app-page-state`,7)(9,zn,20,4,`div`,8)(10,Bn,1,0,`app-page-state`),xl(),Qm(11,Jn,122,36,`ng-template`,null,0,GS)(13,ii,31,11,`ng-template`,null,1,GS)),e&2){let s=NS(n.text());QC(),NS(n.i18n.t().sheetConfig),QC(),NS(n.i18n.t().common),QC(2),uy(`title`,s.title)(`showHelp`,!0),QC(),uy(`label`,s.addButton),QC(),uy(`notices`,n.notices()),QC(),RT(!n.sheetConfig.configs().length&&(n.sheetConfig.loadStatus()===`loading`||n.sheetConfig.loadStatus()===`idle`)?7:!n.sheetConfig.configs().length&&n.sheetConfig.loadStatus()===`error`?8:n.sheetConfig.configs().length>0?9:10)}},dependencies:[lt,C,S,y,$$1,J$1,K,se,vr,pr$1,Zt,fr,mr,Ii,Li,_,fd,qt,pn$1,gn$1,un,hn$1,xn,ue,mn,gn,F,Po,Oo,Wt,It,Ue$1,Ze,J,Z$1,De,Q,we,ha,ea,na,sa,ia,ta,ca,aa,la,ua,fa,R,Bl],styles:[`.table-card[_ngcontent-%COMP%], .table-scroll[_ngcontent-%COMP%]{overflow:visible}.config-table[_ngcontent-%COMP%]{width:100%}.config-table[_ngcontent-%COMP%]   tr.mat-mdc-header-row[_ngcontent-%COMP%]:first-of-type   th[_ngcontent-%COMP%]:first-child{border-top-left-radius:var(--%NS%radius-md)}.config-table[_ngcontent-%COMP%]   tr.mat-mdc-header-row[_ngcontent-%COMP%]:first-of-type   th[_ngcontent-%COMP%]:last-child{border-top-right-radius:var(--%NS%radius-md)}.config-table[_ngcontent-%COMP%]   tr.mat-mdc-row[_ngcontent-%COMP%]:nth-child(2n){background:var(--%NS%bg-light)}.actions-column[_ngcontent-%COMP%]{width:240px}@media(max-width:1023px){.actions-column[_ngcontent-%COMP%]{width:auto}}tr.mat-mdc-row[_ngcontent-%COMP%]:hover{background:var(--%NS%color-success-bg)!important}.edit-btn[_ngcontent-%COMP%]{color:var(--%NS%color-success-dark)}.config-name[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;font-weight:500}.issue-icon[_ngcontent-%COMP%]{color:#e53e3e;font-size:20px;width:20px;height:20px;cursor:help;outline:none}.issue-icon[_ngcontent-%COMP%]:focus-visible{border-radius:50%;box-shadow:0 0 0 2px #feb2b2}.sheet-id[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-secondary);font-family:Courier New,monospace;word-break:break-all}.action-buttons[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px;white-space:nowrap}.action-buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex-shrink:0}.add-columns[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-top:4px;align-items:start}@media(max-width:1023px){.add-columns[_ngcontent-%COMP%]{grid-template-columns:1fr}}.add-column[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%space-md);min-width:0;padding:20px;border:1px solid var(--%NS%border-color);border-radius:var(--%NS%radius-md);background:var(--%NS%bg-white)}.column-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;font-size:var(--%NS%font-section);font-weight:700;color:var(--%NS%text-primary);margin:0}.column-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--%NS%color-success-dark)}.column-description[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-secondary);line-height:1.6;margin:0}.column-form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:16px}.column-action[_ngcontent-%COMP%]{align-self:flex-start}.form-group[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:6px}.form-label[_ngcontent-%COMP%]{font-size:var(--%NS%font-body);font-weight:500;color:var(--%NS%text-primary)}.form-label[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]{color:var(--%NS%color-error)}.field-hint[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-muted);line-height:1.5}.picked-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;min-height:44px;padding:4px 8px 4px 12px;border:1px solid var(--%NS%border-color);border-radius:8px;background:var(--%NS%bg-white)}.picked-icon[_ngcontent-%COMP%]{color:var(--%NS%color-success-dark);flex-shrink:0}.picked-name[_ngcontent-%COMP%]{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--%NS%font-body)}.picked-name.placeholder[_ngcontent-%COMP%]{color:var(--%NS%text-muted)}.pick-button[_ngcontent-%COMP%]{align-self:flex-start}.button-spinner[_ngcontent-%COMP%]{display:inline-block;margin-right:8px;vertical-align:middle}.readonly-id[_ngcontent-%COMP%]{display:block;padding:10px 12px;background:var(--%NS%bg-light);border:1px solid var(--%NS%border-color);border-radius:8px}.instructions-panel[_ngcontent-%COMP%]{box-shadow:none!important;border:1px solid var(--%NS%border-color);border-radius:8px!important}.instructions-panel[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;font-size:var(--%NS%font-body);font-weight:600}.instructions-panel[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:18px;width:18px;height:18px;color:var(--%NS%color-success-dark)}.instructions-panel[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{font-size:var(--%NS%font-body);font-weight:600;color:var(--%NS%text-primary);margin:0 0 8px}.steps-list[_ngcontent-%COMP%]{padding-left:20px;margin:0 0 12px}.steps-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-secondary);line-height:1.6;margin-bottom:6px}.warning-box[_ngcontent-%COMP%]{display:flex;gap:12px;padding:20px;background:var(--%NS%color-warning-bg);border:1px solid var(--%NS%color-warning);border-radius:8px}.warning-box[_ngcontent-%COMP%] > mat-icon[_ngcontent-%COMP%]{color:var(--%NS%color-warning-dark);font-size:18px;width:18px;height:18px;flex-shrink:0;margin-top:2px}.warning-box[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{display:block;margin-bottom:6px;font-size:var(--%NS%font-body);color:var(--%NS%text-primary)}.warning-box[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:0;padding-left:18px}.warning-box[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-secondary);margin-bottom:2px}`],changeDetection:1})};export{fn as SheetConfigComponent};