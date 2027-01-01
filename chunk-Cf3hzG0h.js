import{t as St}from"./chunk-Bztbq3qJ.js";import{Da as Hf,Ea as Gm,Eo as XT,Es as uy,Fa as Jf,Fs as yy,Ft as Po,Ha as LT,Ho as cr,I as qt,Jo as ep,L as Bl,Ns as xl,Qi as sn,Ro as ay,S as yt,Uo as cy,Va as L2,Xa as N,Xo as fs,ba as FT,cs as ly,do as RT,fs as nt$1,hn as B,ho as Sl,ia as $f,is as kT,ja as Ir,jo as Z_,ks as wS,la as AT,ls as m,ns as jb,oo as Pl,os as kt,so as QC,vo as UT,vs as q,wa as GT,wo as Vy,ya as F2,yo as Ua}from"./main-JOC5VC24.js";var st=(()=>{class i{changes=new q;itemsPerPageLabel=`Items per page:`;nextPageLabel=`Next page`;previousPageLabel=`Previous page`;firstPageLabel=`First page`;lastPageLabel=`Last page`;getRangeLabel=(e,a,s)=>{if(s==0||a==0)return`0 of ${s}`;s=Math.max(s,0);let d=e*a,v=d<s?Math.min(d+a,s):d+a;return`${d+1} \u2013 ${v} of ${s}`};static ɵfac=function(a){return new(a||i)};static ɵprov=kt({token:i,factory:i.ɵfac})}return i})();var lt=50;var pt=new N(`MAT_PAGINATOR_DEFAULT_OPTIONS`);var L=(()=>{class i{_intl=m(st);_changeDetectorRef=m(Z_);_formFieldAppearance;_pageSizeLabelId=m(B).getId(`mat-paginator-page-size-label-`);_intlChanges;_isInitialized=!1;_initializedStream=new Ir(1);color;get pageIndex(){return this._pageIndex}set pageIndex(e){this._pageIndex=Math.max(e||0,0),this._changeDetectorRef.markForCheck()}_pageIndex=0;get length(){return this._length}set length(e){this._length=e||0,this._changeDetectorRef.markForCheck()}_length=0;get pageSize(){return this._pageSize}set pageSize(e){this._pageSize=Math.max(e||0,0),this._updateDisplayedPageSizeOptions()}_pageSize;get pageSizeOptions(){return this._pageSizeOptions}set pageSizeOptions(e){this._pageSizeOptions=(e||[]).map(a=>L2(a,0)),this._updateDisplayedPageSizeOptions()}_pageSizeOptions=[];hidePageSize=!1;showFirstLastButtons=!1;selectConfig={};disabled=!1;page=new nt$1;_displayedPageSizeOptions;initialized=this._initializedStream;constructor(){let e=this._intl,a=m(pt,{optional:!0});if(this._intlChanges=e.changes.subscribe(()=>this._changeDetectorRef.markForCheck()),a){let{pageSize:s,pageSizeOptions:d,hidePageSize:v,showFirstLastButtons:D}=a;s!=null&&(this._pageSize=s),d!=null&&(this._pageSizeOptions=d),v!=null&&(this.hidePageSize=v),D!=null&&(this.showFirstLastButtons=D)}this._formFieldAppearance=a?.formFieldAppearance||`outline`}ngOnInit(){this._isInitialized=!0,this._updateDisplayedPageSizeOptions(),this._initializedStream.next()}ngOnDestroy(){this._initializedStream.complete(),this._intlChanges.unsubscribe()}nextPage(){this.hasNextPage()&&this._navigate(this.pageIndex+1)}previousPage(){this.hasPreviousPage()&&this._navigate(this.pageIndex-1)}firstPage(){this.hasPreviousPage()&&this._navigate(0)}lastPage(){this.hasNextPage()&&this._navigate(this.getNumberOfPages()-1)}hasPreviousPage(){return this.pageIndex>=1&&this.pageSize!=0}hasNextPage(){let e=this.getNumberOfPages()-1;return this.pageIndex<e&&this.pageSize!=0}getNumberOfPages(){return this.pageSize?Math.ceil(this.length/this.pageSize):0}_changePageSize(e){let a=this.pageIndex*this.pageSize,s=this.pageIndex;this.pageIndex=Math.floor(a/e)||0,this.pageSize=e,this._emitPageEvent(s)}_nextButtonsDisabled(){return this.disabled||!this.hasNextPage()}_previousButtonsDisabled(){return this.disabled||!this.hasPreviousPage()}_updateDisplayedPageSizeOptions(){this._isInitialized&&(this.pageSize||(this._pageSize=this.pageSizeOptions.length!=0?this.pageSizeOptions[0]:lt),this._displayedPageSizeOptions=this.pageSizeOptions.slice(),this._displayedPageSizeOptions.indexOf(this.pageSize)===-1&&this._displayedPageSizeOptions.push(this.pageSize),this._displayedPageSizeOptions.sort((e,a)=>e-a),this._changeDetectorRef.markForCheck())}_emitPageEvent(e){this.page.emit({previousPageIndex:e,pageIndex:this.pageIndex,pageSize:this.pageSize,length:this.length})}_navigate(e){let a=this.pageIndex;e!==a&&(this.pageIndex=e,this._emitPageEvent(a))}_buttonClicked(e,a){a||this._navigate(e)}static ɵfac=function(a){return new(a||i)};static ɵcmp=(function(){function e(n,c){if(n&1&&(fs(0,`mat-option`,17),wS(1),xl()),n&2){let t=c.$implicit;uy(`value`,t),QC(),Pl(` `,t,` `)}}function a(n,c){if(n&1){let t=UT();fs(0,`mat-form-field`,14)(1,`mat-select`,16,0),yy(`selectionChange`,function(p){Hf(t);let ot=GT(2);return $f(ot._changePageSize(p.value))}),FT(3,e,2,2,`mat-option`,17,kT),xl(),fs(5,`div`,18),yy(`click`,function(){Hf(t);let p=XT(2);return $f(p.open())}),xl()()}if(n&2){let t=GT(2);uy(`appearance`,t._formFieldAppearance)(`color`,t.color),QC(),uy(`value`,t.pageSize)(`disabled`,t.disabled),ay(`aria-labelledby`,t._pageSizeLabelId),uy(`panelClass`,t.selectConfig.panelClass||``)(`disableOptionCentering`,t.selectConfig.disableOptionCentering),QC(2),LT(t._displayedPageSizeOptions)}}function s(n,c){if(n&1&&(fs(0,`div`,15),wS(1),xl()),n&2){let t=GT(2);QC(),Vy(t.pageSize)}}function d(n,c){if(n&1&&(fs(0,`div`,3)(1,`div`,13),wS(2),xl(),AT(3,a,6,7,`mat-form-field`,14),AT(4,s,2,1,`div`,15),xl()),n&2){let t=GT();QC(),cy(`id`,t._pageSizeLabelId),QC(),Pl(` `,t._intl.itemsPerPageLabel,` `),QC(),RT(t._displayedPageSizeOptions.length>1?3:-1),QC(),RT(t._displayedPageSizeOptions.length<=1?4:-1)}}function v(n,c){if(n&1){let t=UT();fs(0,`button`,19),yy(`click`,function(){Hf(t);let p=GT();return $f(p._buttonClicked(0,p._previousButtonsDisabled()))}),Jf(),fs(1,`svg`,8),ly(2,`path`,20),xl()()}if(n&2){let t=GT();uy(`matTooltip`,t._intl.firstPageLabel)(`matTooltipDisabled`,t._previousButtonsDisabled())(`disabled`,t._previousButtonsDisabled())(`tabindex`,t._previousButtonsDisabled()?-1:null),cy(`aria-label`,t._intl.firstPageLabel)}}function D(n,c){if(n&1){let t=UT();fs(0,`button`,21),yy(`click`,function(){Hf(t);let p=GT();return $f(p._buttonClicked(p.getNumberOfPages()-1,p._nextButtonsDisabled()))}),Jf(),fs(1,`svg`,8),ly(2,`path`,22),xl()()}if(n&2){let t=GT();uy(`matTooltip`,t._intl.lastPageLabel)(`matTooltipDisabled`,t._nextButtonsDisabled())(`disabled`,t._nextButtonsDisabled())(`tabindex`,t._nextButtonsDisabled()?-1:null),cy(`aria-label`,t._intl.lastPageLabel)}}return jb({type:i,selectors:[[`mat-paginator`]],hostAttrs:[`role`,`group`,1,`mat-mdc-paginator`],inputs:{color:`color`,pageIndex:[2,`pageIndex`,`pageIndex`,L2],length:[2,`length`,`length`,L2],pageSize:[2,`pageSize`,`pageSize`,L2],pageSizeOptions:`pageSizeOptions`,hidePageSize:[2,`hidePageSize`,`hidePageSize`,F2],showFirstLastButtons:[2,`showFirstLastButtons`,`showFirstLastButtons`,F2],selectConfig:`selectConfig`,disabled:[2,`disabled`,`disabled`,F2]},outputs:{page:`page`},exportAs:[`matPaginator`],decls:14,vars:14,consts:[[`selectRef`,``],[1,`mat-mdc-paginator-outer-container`],[1,`mat-mdc-paginator-container`],[1,`mat-mdc-paginator-page-size`],[1,`mat-mdc-paginator-range-actions`],[`aria-atomic`,`true`,`aria-live`,`polite`,`role`,`status`,1,`mat-mdc-paginator-range-label`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-previous`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`viewBox`,`0 0 24 24`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-paginator-icon`],[`d`,`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-next`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`aria-hidden`,`true`,1,`mat-mdc-paginator-page-size-label`],[1,`mat-mdc-paginator-page-size-select`,3,`appearance`,`color`],[1,`mat-mdc-paginator-page-size-value`],[`hideSingleSelectionIndicator`,``,3,`selectionChange`,`value`,`disabled`,`aria-labelledby`,`panelClass`,`disableOptionCentering`],[3,`value`],[1,`mat-mdc-paginator-touch-target`,3,`click`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-first`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z`],[`matIconButton`,``,`type`,`button`,`matTooltipPosition`,`above`,`disabledInteractive`,``,1,`mat-mdc-paginator-navigation-last`,3,`click`,`matTooltip`,`matTooltipDisabled`,`disabled`,`tabindex`],[`d`,`M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z`]],template:function(c,t){c&1&&(fs(0,`div`,1)(1,`div`,2),AT(2,d,5,4,`div`,3),fs(3,`div`,4)(4,`div`,5),wS(5),xl(),AT(6,v,3,5,`button`,6),fs(7,`button`,7),yy(`click`,function(){return t._buttonClicked(t.pageIndex-1,t._previousButtonsDisabled())}),Jf(),fs(8,`svg`,8),ly(9,`path`,9),xl()(),ep(),fs(10,`button`,10),yy(`click`,function(){return t._buttonClicked(t.pageIndex+1,t._nextButtonsDisabled())}),Jf(),fs(11,`svg`,8),ly(12,`path`,11),xl()(),AT(13,D,3,5,`button`,12),xl()()()),c&2&&(QC(2),RT(t.hidePageSize?-1:2),QC(3),Pl(` `,t._intl.getRangeLabel(t.pageIndex,t.pageSize,t.length),` `),QC(),RT(t.showFirstLastButtons?6:-1),QC(),uy(`matTooltip`,t._intl.previousPageLabel)(`matTooltipDisabled`,t._previousButtonsDisabled())(`disabled`,t._previousButtonsDisabled())(`tabindex`,t._previousButtonsDisabled()?-1:null),cy(`aria-label`,t._intl.previousPageLabel),QC(3),uy(`matTooltip`,t._intl.nextPageLabel)(`matTooltipDisabled`,t._nextButtonsDisabled())(`disabled`,t._nextButtonsDisabled())(`tabindex`,t._nextButtonsDisabled()?-1:null),cy(`aria-label`,t._intl.nextPageLabel),QC(3),RT(t.showFirstLastButtons?13:-1))},dependencies:[Po,St,yt,qt,Bl],styles:[`.mat-mdc-paginator {
  display: block;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-paginator-container-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-paginator-container-background-color, var(--%NS%mat-sys-surface));
  font-family: var(--%NS%mat-paginator-container-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-paginator-container-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-paginator-container-text-size, var(--%NS%mat-sys-body-small-size));
  font-weight: var(--%NS%mat-paginator-container-text-weight, var(--%NS%mat-sys-body-small-weight));
  letter-spacing: var(--%NS%mat-paginator-container-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  --%NS%mat-form-field-container-height: var(--%NS%mat-paginator-form-field-container-height, 40px);
  --%NS%mat-form-field-container-vertical-padding: var(--%NS%mat-paginator-form-field-container-vertical-padding, 8px);
}
.mat-mdc-paginator .mat-mdc-select-value {
  font-size: var(--%NS%mat-paginator-select-trigger-text-size, var(--%NS%mat-sys-body-small-size));
}
.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {
  display: none;
}
.mat-mdc-paginator .mat-mdc-select {
  line-height: 1.5;
}

.mat-mdc-paginator-outer-container {
  display: flex;
}

.mat-mdc-paginator-container {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
  flex-wrap: wrap;
  width: 100%;
  min-height: var(--%NS%mat-paginator-container-size, 56px);
}

.mat-mdc-paginator-page-size {
  display: flex;
  align-items: baseline;
  margin-right: 8px;
}
[dir=rtl] .mat-mdc-paginator-page-size {
  margin-right: 0;
  margin-left: 8px;
}

.mat-mdc-paginator-page-size-label {
  margin: 0 4px;
}

.mat-mdc-paginator-page-size-select {
  margin: 0 4px;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
}

.mat-mdc-paginator-range-label {
  margin: 0 32px 0 24px;
}

.mat-mdc-paginator-range-actions {
  display: flex;
  align-items: center;
}

.mat-mdc-paginator-icon {
  display: inline-block;
  width: 28px;
  fill: var(--%NS%mat-paginator-enabled-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {
  fill: var(--%NS%mat-paginator-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
[dir=rtl] .mat-mdc-paginator-icon {
  transform: rotate(180deg);
}

@media (forced-colors: active) {
  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,
  .mat-mdc-paginator-icon {
    fill: currentColor;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {
    outline: solid 1px;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {
    color: GrayText;
  }
}
.mat-mdc-paginator-touch-target {
  display: var(--%NS%mat-paginator-touch-target-display, block);
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--%NS%mat-paginator-page-size-select-width, 84px);
  height: var(--%NS%mat-paginator-page-size-select-touch-target-height, 48px);
  background-color: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
`],encapsulation:2})})()}return i})();var It=(()=>{class i{static ɵfac=function(a){return new(a||i)};static ɵmod=Gm({type:i});static ɵinj=Ua({imports:[L]})}return i})();var nt=class i{_host=m(cr);constructor(){m(L).page.pipe(sn()).subscribe(()=>this._scrollToTableTop())}_scrollToTableTop(){let h=this._host.nativeElement.closest(`.table-card`)??this._host.nativeElement.parentElement;if(!h)return;h.querySelector(`.table-scroll`)?.scrollTo({top:0});let e=h.closest(`.page-area`);e&&h.getBoundingClientRect().top<e.getBoundingClientRect().top&&h.scrollIntoView({block:`start`})}static ɵfac=function(e){return new(e||i)};static ɵdir=Sl({type:i,selectors:[[`mat-paginator`,`appScrollTopOnPage`,``]]})};export{st as i,L as n,nt as r,It as t};