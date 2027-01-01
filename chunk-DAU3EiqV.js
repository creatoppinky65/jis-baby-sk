import{n as De$1}from"./chunk-CygnrA-I.js";import{$a as Ny,Ea as Gm,Fa as Jf,Fo as _D,Fs as yy,Ho as cr,Lo as _u,Po as _2,To as WT,Uo as cy,Xa as N,Zo as gt,_n as Z,an as be,bn as he,do as RT,fn as oo,fo as Rl,fs as nt,ho as Sl,ja as Ir,jo as Z_,la as AT,ls as m,no as Ol,ns as jb,pn as ul,qo as dy,sn as ht,so as QC,to as Oi,vs as q,ya as F2,yo as Ua,ys as qT}from"./main-JOC5VC24.js";var K=new N(`MAT_SORT_DEFAULT_OPTIONS`);var Q=(()=>{class t{_defaultOptions;_initializedStream=new Ir(1);sortables=/* @__PURE__ */ new Map;_stateChanges=new q;active;start=`asc`;get direction(){return this._direction}set direction(e){this._direction=e}_direction=``;disableClear;disabled=!1;sortChange=new nt;initialized=this._initializedStream;constructor(e){this._defaultOptions=e}register(e){this.sortables.set(e.id,e)}deregister(e){this.sortables.delete(e.id)}sort(e){this.active!=e.id?(this.active=e.id,this.direction=e.start?e.start:this.start):this.direction=this.getNextSortDirection(e),this.sortChange.emit({active:this.active,direction:this.direction})}getNextSortDirection(e){if(!e)return``;let n=e?.disableClear??this.disableClear??!!this._defaultOptions?.disableClear,c=X(e.start||this.start,n),a=c.indexOf(this.direction)+1;return a>=c.length&&(a=0),c[a]}ngOnInit(){this._initializedStream.next()}ngOnChanges(){this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete(),this._initializedStream.complete()}static ɵfac=function(n){return new(n||t)(gt(K,8))};static ɵdir=Sl({type:t,selectors:[[``,`matSort`,``]],hostAttrs:[1,`mat-sort`],inputs:{active:[0,`matSortActive`,`active`],start:[0,`matSortStart`,`start`],direction:[0,`matSortDirection`,`direction`],disableClear:[2,`matSortDisableClear`,`disableClear`,F2],disabled:[2,`matSortDisabled`,`disabled`,F2]},outputs:{sortChange:`matSortChange`},exportAs:[`matSort`],features:[_u]})}return t})();function X(t,o){let e=[`asc`,`desc`];return t==`desc`&&e.reverse(),o||e.push(``),e}var we=(()=>{class t{_sort=m(Q,{optional:!0});_columnDef=m(De$1,{optional:!0});_changeDetectorRef=m(Z_);_focusMonitor=m(be);_elementRef=m(cr);_ariaDescriber=m(ul,{optional:!0});_renderChanges;_animationsDisabled=ht();_recentlyCleared=Oi(null);_sortButton;id;arrowPosition=`after`;start;disabled=!1;get sortActionDescription(){return this._sortActionDescription}set sortActionDescription(e){this._updateSortActionDescription(e)}_sortActionDescription=`Sort`;disableClear;constructor(){m(he).load(oo);let e=m(K,{optional:!0});this._sort,e?.arrowPosition&&(this.arrowPosition=e?.arrowPosition)}ngOnInit(){!this.id&&this._columnDef&&(this.id=this._columnDef.name),this._sort.register(this),this._renderChanges=_D(this._sort._stateChanges,this._sort.sortChange).subscribe(()=>this._changeDetectorRef.markForCheck()),this._sortButton=this._elementRef.nativeElement.querySelector(`.mat-sort-header-container`),this._updateSortActionDescription(this._sortActionDescription)}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(()=>{Promise.resolve().then(()=>this._recentlyCleared.set(null))})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._sort.deregister(this),this._renderChanges?.unsubscribe(),this._sortButton&&this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription)}_toggleOnInteraction(){if(!this._isDisabled()){let e=this._isSorted(),n=this._sort.direction;this._sort.sort(this),this._recentlyCleared.set(e&&!this._isSorted()?n:null)}}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(e.preventDefault(),this._toggleOnInteraction())}_isSorted(){return this._sort.active==this.id&&(this._sort.direction===`asc`||this._sort.direction===`desc`)}_isDisabled(){return this._sort.disabled||this.disabled}_getAriaSortAttribute(){return this._isSorted()?this._sort.direction==`asc`?`ascending`:`descending`:`none`}_renderArrow(){return!this._isDisabled()||this._isSorted()}_updateSortActionDescription(e){this._sortButton&&(this._ariaDescriber?.removeDescription(this._sortButton,this._sortActionDescription),this._ariaDescriber?.describe(this._sortButton,e)),this._sortActionDescription=e}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`*`,[[``,`matSortHeaderIcon`,``]]],n=[`*`,`[matSortHeaderIcon]`];function c(i,s){i&1&&(Jf(),Rl(0,`svg`,3),dy(1,`path`,4),Ol())}function a(i,s){i&1&&(Rl(0,`div`,2),qT(1,1,null,c,2,0),Ol())}return jb({type:t,selectors:[[``,`mat-sort-header`,``]],hostAttrs:[1,`mat-sort-header`],hostVars:3,hostBindings:function(s,r){s&1&&yy(`click`,function(){return r._toggleOnInteraction()})(`keydown`,function(G){return r._handleKeydown(G)})(`mouseleave`,function(){return r._recentlyCleared.set(null)}),s&2&&(cy(`aria-sort`,r._getAriaSortAttribute()),Ny(`mat-sort-header-disabled`,r._isDisabled()))},inputs:{id:[0,`mat-sort-header`,`id`],arrowPosition:`arrowPosition`,start:`start`,disabled:[2,`disabled`,`disabled`,F2],sortActionDescription:`sortActionDescription`,disableClear:[2,`disableClear`,`disableClear`,F2]},exportAs:[`matSortHeader`],ngContentSelectors:n,decls:4,vars:17,consts:[[1,`mat-sort-header-container`,`mat-focus-indicator`],[1,`mat-sort-header-content`],[1,`mat-sort-header-arrow`],[`viewBox`,`0 -960 960 960`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M440-240v-368L296-464l-56-56 240-240 240 240-56 56-144-144v368h-80Z`]],template:function(s,r){s&1&&(WT(e),Rl(0,`div`,0)(1,`div`,1),qT(2),Ol(),AT(3,a,3,0,`div`,2),Ol()),s&2&&(Ny(`mat-sort-header-sorted`,r._isSorted())(`mat-sort-header-position-before`,r.arrowPosition===`before`)(`mat-sort-header-descending`,r._sort.direction===`desc`)(`mat-sort-header-ascending`,r._sort.direction===`asc`)(`mat-sort-header-recently-cleared-ascending`,r._recentlyCleared()===`asc`)(`mat-sort-header-recently-cleared-descending`,r._recentlyCleared()===`desc`)(`mat-sort-header-animations-disabled`,r._animationsDisabled),cy(`tabindex`,r._isDisabled()?null:0)(`role`,r._isDisabled()?null:`button`),QC(3),RT(r._renderArrow()?3:-1))},styles:[`.mat-sort-header {
  cursor: pointer;
}

.mat-sort-header-disabled {
  cursor: default;
}

.mat-sort-header-container {
  display: flex;
  align-items: center;
  letter-spacing: normal;
  outline: 0;
}
[mat-sort-header].cdk-keyboard-focused .mat-sort-header-container, [mat-sort-header].cdk-program-focused .mat-sort-header-container {
  border-bottom: var(--%NS%mat-focus-indicator-fallback-border-style, solid) 1px currentColor;
}
.mat-sort-header-container::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 4px) * -1);
}

.mat-sort-header-content {
  display: flex;
  align-items: center;
}

.mat-sort-header-position-before {
  flex-direction: row-reverse;
}

@keyframes _mat-sort-header-recently-cleared-ascending {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(-25%);
    opacity: 0;
  }
}
@keyframes _mat-sort-header-recently-cleared-descending {
  from {
    transform: translateY(0) rotate(180deg);
    opacity: 1;
  }
  to {
    transform: translateY(25%) rotate(180deg);
    opacity: 0;
  }
}
.mat-sort-header-arrow {
  height: 12px;
  width: 12px;
  position: relative;
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1), opacity 225ms cubic-bezier(0.4, 0, 0.2, 1);
  opacity: 0;
  overflow: visible;
  color: var(--%NS%mat-sort-arrow-color, var(--%NS%mat-sys-on-surface));
}
.mat-sort-header.cdk-keyboard-focused .mat-sort-header-arrow, .mat-sort-header.cdk-program-focused .mat-sort-header-arrow, .mat-sort-header:hover .mat-sort-header-arrow {
  opacity: 0.54;
}
.mat-sort-header .mat-sort-header-sorted .mat-sort-header-arrow {
  opacity: 1;
}
.mat-sort-header-descending .mat-sort-header-arrow {
  transform: rotate(180deg);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transform: translateY(-25%);
}
.mat-sort-header-recently-cleared-ascending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-ascending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-recently-cleared-descending .mat-sort-header-arrow {
  transition: none;
  animation: _mat-sort-header-recently-cleared-descending 225ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
}
.mat-sort-header-animations-disabled .mat-sort-header-arrow {
  transition-duration: 0ms;
  animation-duration: 0ms;
}
.mat-sort-header-arrow > svg, .mat-sort-header-arrow [matSortHeaderIcon] {
  width: 24px;
  height: 24px;
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  margin: -12px 0 0 -12px;
  transform: translateZ(0);
}
.mat-sort-header-arrow, [dir=rtl] .mat-sort-header-position-before .mat-sort-header-arrow {
  margin: 0 0 0 6px;
}
.mat-sort-header-position-before .mat-sort-header-arrow, [dir=rtl] .mat-sort-header-arrow {
  margin: 0 6px 0 0;
}
`],encapsulation:2})})()}return t})();var De=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Gm({type:t});static ɵinj=Ua({imports:[Z]})}return t})();function U(t){return t==null||t===``}function ee(t,o){return typeof t==`number`&&typeof o==`number`?t-o:typeof t==`boolean`&&typeof o==`boolean`?Number(t)-Number(o):String(t).localeCompare(String(o),`zh-Hant`,{numeric:!0})}function Me(t,o,e,n=(c,a)=>c[a]){if(!o||!e)return[...t];let c=e===`asc`?1:-1;return t.map((a,i)=>({row:a,index:i,value:n(a,o)})).sort((a,i)=>{let s=U(a.value),r=U(i.value);return s||r?s&&r?a.index-i.index:s?1:-1:c*(ee(a.value,i.value)||a.index-i.index)}).map(a=>a.row)}var y=class t{active=Oi(null);static ɵfac=function(e){return new(e||t)};static ɵdir=Sl({type:t,selectors:[[``,`appActiveRows`,``]]})};var $=class t{appActiveRow=_2.required();_group=m(y);static ɵfac=function(e){return new(e||t)};static ɵdir=Sl({type:t,selectors:[[``,`appActiveRow`,``]],hostVars:2,hostBindings:function(e,n){e&1&&yy(`click`,function(){return n._group.active.set(n.appActiveRow())}),e&2&&Ny(`row-active`,n._group.active()===n.appActiveRow())},inputs:{appActiveRow:[1,`appActiveRow`]}})};export{we as a,Q as i,De as n,y as o,Me as r,$ as t};