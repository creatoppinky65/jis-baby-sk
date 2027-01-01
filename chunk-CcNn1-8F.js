import{i as yt,n as Ot,r as wt,t as Ge$1}from"./chunk-CJ7yUbro.js";import{t as c}from"./chunk-vDJp2WIW.js";import{$a as Ny,Aa as Ie,Ao as Yd,As as wy,At as Li,Bs as m$1,Bt as gr,Ca as GS,Ct as Dn,Da as Hf,Dn as x,Ds as vM,Ea as Gm,Eo as XT,Es as uy,Et as Hi,F as ft,Fo as _D,Fs as yy,Ft as Po,Gt as rt,Ha as LT,Ho as cr,Ht as mr,I as qt,Ia as Ji,It as Si,Ja as Mh,Kt as vr,L as Bl,Lo as _u,Ls as zw,Lt as To,Mo as Zd,Mt as Oi$1,N as It,Na as Iy,No as Zm,Ns as xl,Nt as Oo,Oa as Hl,Oo as YS,Ot as Ii,P as Wt,Qa as NS,Qr as i,Ra as KT,Rs as zy,Rt as Zt,S as yt$1,Sa as Fl,Si as te,To as WT,Tt as Gi,Ua as Ll,Uo as cy,Ut as pr,Va as L2,Vt as kn,Wi as Mn,Wt as ro,Xa as N,Xo as fs,Xr as n,Yo as fp,Yt as z,Za as N2,Zi as pe,_n as Z,_s as py,an as be$1,as as kg,ba as FT,bn as he$1,bo as Ue$1,ca as AS,ci as p,cn as io,co as QT,cs as ly,dn as nn,do as RT,ds as ns,en as Je$1,es as ie,fa as By,fn as oo,fo as Rl,fs as nt,hn as B,ho as Sl,hs as pe$1,ia as $f,ii as g,io as PS,is as kT,jo as Z_,jt as Lo,ko as YT,ks as wS,la as AT,ls as m,ma as DM,ms as pS,no as Ol,ns as jb,on as fd,oo as Pl,qa as Md,qt as wi,ra as $S,rn as Yr,rs as kS,sn as ht,so as QC,ti as c$1,tn as Pt,to as Oi,ts as jS,ua as BS,uo as Qm,us as my,va as Ey,vo as UT,vs as q,wa as GT,wo as Vy,wt as Ei,xs as qw,ya as F2,yo as Ua,ys as qT,zo as b2,zs as l,zt as fr}from"./main-JOC5VC24.js";import{t as g$1}from"./chunk-BRWXJUXS.js";import{c as c$2,o as V,s as a,t as A,u as g$2}from"./chunk-ywHixOvC.js";import{n as S,t as N$1}from"./chunk-B7mfBrXa.js";import{a as we$1,i as Q,n as De,o as y,r as Me,t as $}from"./chunk-DAU3EiqV.js";import{n as ge,t as ae}from"./chunk-Cyp38ojb.js";import{t as p$1}from"./chunk-BPaZykwS.js";import{t as C}from"./chunk-CdxvvJeU.js";import{t as n$1}from"./chunk-BRtlfzxC.js";import{i as me$1,o as w,r as le}from"./chunk-DJxYzvOu.js";import"./chunk-DgwphKso.js";import{n as Ue$2,r as Ze$1,t as F}from"./chunk-CUkJNmfF.js";import{t as f}from"./chunk-BXb2-1ov.js";import"./chunk-Bztbq3qJ.js";import{t as m$2}from"./chunk-DJKMWb78.js";import{A as na$1,B as sa$1,C as ir,D as lt,E as la$1,G as ua$1,H as ta$1,S as ia$1,W as ts,b as fa$1,f as aa$1,h as ca$1,m as ar,v as ea$1,w as jn,x as ha$1,z as rt$1}from"./chunk-CygnrA-I.js";import{n as J,r as K,t as De$1}from"./chunk-EEUjTor6.js";import"./chunk-BP2rx_ld.js";import{a as hn,c as se$1,i as gn,l as un,n as ct,r as fe$1,s as pn,t as P}from"./chunk-C0KR0ZkV.js";import{r as R}from"./chunk-CzW4Y54N.js";import{t as _}from"./chunk-Cbo4kPyu.js";var Rt={"zh-TW":jn};var _e=new N(`mat-chips-default-options`,{providedIn:`root`,factory:()=>({separatorKeyCodes:[13]})});var me=new N(`MatChipAvatar`);var se=new N(`MatChipLeadingIcon`);var he=new N(`MatChipTrailingIcon`);var ue=new N(`MatChipEdit`);var ei=new N(`MatChipRemove`);var ri=new N(`MatChip`);var fe=(()=>{class n{_elementRef=m(cr);_parentChip=m(ri);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(t){this._disabled=t}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?``:null}constructor(){m(he$1).load(oo),this._elementRef.nativeElement.nodeName===`BUTTON`&&this._elementRef.nativeElement.setAttribute(`type`,`button`)}focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(i){return new(i||n)};static ɵdir=Sl({type:n,selectors:[[``,`matChipContent`,``]],hostAttrs:[1,`mat-mdc-chip-action`,`mdc-evolution-chip__action`,`mdc-evolution-chip__action--presentational`],hostVars:8,hostBindings:function(i,a){i&2&&(cy(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a.disabled),Ny(`mdc-evolution-chip__action--primary`,a._isPrimary)(`mdc-evolution-chip__action--secondary`,!a._isPrimary)(`mdc-evolution-chip__action--trailing`,!a._isPrimary&&!a._isLeading))},inputs:{disabled:[2,`disabled`,`disabled`,F2],tabIndex:[2,`tabIndex`,`tabIndex`,t=>t==null?-1:L2(t)],_allowFocusWhenDisabled:`_allowFocusWhenDisabled`}})}return n})();var di=(()=>{class n extends fe{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(t){!this.disabled&&this._isPrimary&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static ɵfac=(()=>{let t;return function(a){return(t||(t=Mh(n)))(a||n)}})();static ɵdir=Sl({type:n,selectors:[[``,`matChipAction`,``]],hostVars:3,hostBindings:function(i,a){i&1&&yy(`click`,function(l){return a._handleClick(l)})(`keydown`,function(l){return a._handleKeydown(l)}),i&2&&(cy(`tabindex`,a._getTabindex()),Ny(`mdc-evolution-chip__action--presentational`,!1))},features:[Zm]})}return n})();var ye=(()=>{class n extends di{_isPrimary=!1;_handleClick(t){this.disabled||(t.stopPropagation(),t.preventDefault(),this._parentChip.remove())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&(t.stopPropagation(),t.preventDefault(),this._parentChip.remove())}static ɵfac=(()=>{let t;return function(a){return(t||(t=Mh(n)))(a||n)}})();static ɵdir=Sl({type:n,selectors:[[``,`matChipRemove`,``]],hostAttrs:[`role`,`button`,1,`mat-mdc-chip-remove`,`mat-mdc-chip-trailing-icon`,`mat-focus-indicator`,`mdc-evolution-chip__icon`,`mdc-evolution-chip__icon--trailing`],hostVars:1,hostBindings:function(i,a){i&2&&cy(`aria-hidden`,null)},features:[kS([{provide:ei,useExisting:n}]),Zm]})}return n})();var ai=(()=>{class n{_changeDetectorRef=m(Z_);_elementRef=m(cr);_tagName=m(b2);_ngZone=m(Ue$1);_focusMonitor=m(be$1);_globalRippleOptions=m(nn,{optional:!0});_document=m(Ie);_onFocus=new q;_onBlur=new q;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=ht();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=m(B).getId(`mat-mdc-chip-`);ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(t){this._value=t}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(t){this._disabled=t}_disabled=!1;removed=new nt;destroyed=new nt;basicChipAttrName=`mat-basic-chip`;avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=m(io);_injector=m(ie);constructor(){let t=m(he$1);t.load(oo),t.load(Pt),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:`mat-mdc-chip-ripple`,disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(`.mat-mdc-chip-action-label`),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=_D(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(t){(t.keyCode===8&&!t.repeat||t.keyCode===46)&&(t.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(t){return this._getActions().find(i=>{let a=i._elementRef.nativeElement;return a===t||a.contains(t)})}_getActions(){let t=[];return this.editIcon&&t.push(this.editIcon),this.primaryAction&&t.push(this.primaryAction),this.removeIcon&&t.push(this.removeIcon),t}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(t){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{let i=t!==null;i!==this._hasFocusInternal&&(this._hasFocusInternal=i,i?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],i=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function a(l,_){l&1&&(fs(0,`span`,3),qT(1,1),xl())}function d(l,_){l&1&&(fs(0,`span`,7),qT(1,2),xl())}return jb({type:n,selectors:[[`mat-basic-chip`],[``,`mat-basic-chip`,``],[`mat-chip`],[``,`mat-chip`,``]],contentQueries:function(_,u,N){if(_&1&&Ey(N,me,5)(N,se,5)(N,ue,5)(N,he,5)(N,ei,5)(N,me,5)(N,se,5)(N,he,5)(N,ue,5)(N,ei,5),_&2){let f;YT(f=QT())&&(u.avatar=f.first),YT(f=QT())&&(u.leadingIcon=f.first),YT(f=QT())&&(u.editIcon=f.first),YT(f=QT())&&(u.trailingIcon=f.first),YT(f=QT())&&(u.removeIcon=f.first),YT(f=QT())&&(u._allAvatars=f),YT(f=QT())&&(u._allLeadingIcons=f),YT(f=QT())&&(u._allTrailingIcons=f),YT(f=QT())&&(u._allEditIcons=f),YT(f=QT())&&(u._allRemoveIcons=f)}},viewQuery:function(_,u){if(_&1&&Iy(di,5),_&2){let N;YT(N=QT())&&(u.primaryAction=N.first)}},hostAttrs:[1,`mat-mdc-chip`],hostVars:33,hostBindings:function(_,u){_&1&&yy(`keydown`,function(f){return u._handleKeydown(f)}),_&2&&(my(`id`,u.id),cy(`role`,u.role)(`aria-label`,u.ariaLabel),pS(`mat-`+(u.color||`primary`)),Ny(`mdc-evolution-chip`,!u._isBasicChip)(`mdc-evolution-chip--disabled`,u.disabled)(`mdc-evolution-chip--with-trailing-action`,u._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,u._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,u.leadingIcon||u.avatar)(`mdc-evolution-chip--with-avatar`,u.avatar)(`mat-mdc-chip-with-avatar`,u.avatar)(`mat-mdc-chip-with-leading-icon`,u.leadingIcon)(`mat-mdc-chip-highlighted`,u.highlighted)(`mat-mdc-chip-disabled`,u.disabled)(`mat-mdc-basic-chip`,u._isBasicChip)(`mat-mdc-standard-chip`,!u._isBasicChip)(`mat-mdc-chip-with-trailing-icon`,u._hasTrailingIcon())(`_mat-animation-noopable`,u._animationsDisabled))},inputs:{role:`role`,id:`id`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaDescription:[0,`aria-description`,`ariaDescription`],value:`value`,color:`color`,removable:[2,`removable`,`removable`,F2],highlighted:[2,`highlighted`,`highlighted`,F2],disableRipple:[2,`disableRipple`,`disableRipple`,F2],disabled:[2,`disabled`,`disabled`,F2]},outputs:{removed:`removed`,destroyed:`destroyed`},exportAs:[`matChip`],features:[kS([{provide:ri,useExisting:n}])],ngContentSelectors:i,decls:9,vars:2,consts:[[1,`mat-mdc-chip-focus-overlay`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipContent`,``],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`]],template:function(_,u){_&1&&(WT(t),ly(0,`span`,0),fs(1,`span`,1)(2,`span`,2),AT(3,a,2,0,`span`,3),fs(4,`span`,4),qT(5),ly(6,`span`,5),xl(),ly(7,`span`,6),xl()(),AT(8,d,2,0,`span`,7)),_&2&&(QC(3),RT(u._hasLeadingGraphic()?3:-1),QC(5),RT(u._hasTrailingIcon()?8:-1))},dependencies:[fe],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var ni=(()=>{class n{_elementRef=m(cr);_document=m(Ie);initialize(t){this.getNativeElement().focus(),this.setValue(t)}getNativeElement(){return this._elementRef.nativeElement}setValue(t){this.getNativeElement().textContent=t,this._moveCursorToEndOfInput()}getValue(){return this.getNativeElement().textContent||``}_moveCursorToEndOfInput(){let t=this._document.createRange();t.selectNodeContents(this.getNativeElement()),t.collapse(!1);let i=window.getSelection();i.removeAllRanges(),i.addRange(t)}static ɵfac=function(i){return new(i||n)};static ɵdir=Sl({type:n,selectors:[[`span`,`matChipEditInput`,``]],hostAttrs:[`role`,`textbox`,`tabindex`,`-1`,`contenteditable`,`true`,1,`mat-chip-edit-input`]})}return n})();var li=(()=>{class n extends ai{basicChipAttrName=`mat-basic-chip-row`;_renderer=m(ns);_cleanupMousedown;_editStartPending=!1;editable=!1;edited=new nt;defaultEditInput;contentEditInput;_alreadyFocused=!1;_isEditing=!1;constructor(){super(),this.role=`row`,this._onBlur.pipe(Md(this.destroyed)).subscribe(()=>{this._isEditing&&!this._editStartPending&&this._onEditFinish(),this._alreadyFocused=!1})}ngAfterViewInit(){super.ngAfterViewInit(),this._cleanupMousedown=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,`mousedown`,()=>{this._alreadyFocused=this._hasFocus()}))}ngOnDestroy(){super.ngOnDestroy(),this._cleanupMousedown?.()}_hasLeadingActionIcon(){return!this._isEditing&&!!this.editIcon}_hasTrailingIcon(){return!this._isEditing&&super._hasTrailingIcon()}_handleFocus(){!this._isEditing&&!this.disabled&&this.focus()}_handleKeydown(t){t.keyCode===13&&!this.disabled?this._isEditing?(t.preventDefault(),this._onEditFinish()):this.editable&&this._startEditing(t):this._isEditing?t.stopPropagation():super._handleKeydown(t)}_handleClick(t){!this.disabled&&this.editable&&!this._isEditing&&this._alreadyFocused&&(t.preventDefault(),t.stopPropagation(),this._startEditing(t))}_handleDoubleclick(t){!this.disabled&&this.editable&&this._startEditing(t)}_edit(){this._changeDetectorRef.markForCheck(),this._startEditing()}_startEditing(t){if(!this.primaryAction||this.removeIcon&&t&&this._getSourceAction(t.target)===this.removeIcon)return;let i=this.value;this._isEditing=this._editStartPending=!0,kg(()=>{this._getEditInput().initialize(i),setTimeout(()=>this._ngZone.run(()=>this._editStartPending=!1))},{injector:this._injector})}_onEditFinish(){this._isEditing=this._editStartPending=!1,this.edited.emit({chip:this,value:this._getEditInput().getValue()}),(this._document.activeElement===this._getEditInput().getNativeElement()||this._document.activeElement===this._document.body)&&this.primaryAction.focus()}_isRippleDisabled(){return super._isRippleDisabled()||this._isEditing}_getEditInput(){return this.contentEditInput||this.defaultEditInput}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let t=[[[``,`matChipEdit`,``]],[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[``,`matChipEditInput`,``]],`*`,[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],i=[`[matChipEdit]`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`[matChipEditInput]`,`*`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function a(w,C){w&1&&ly(0,`span`,0)}function d(w,C){w&1&&(fs(0,`span`,1),qT(1),xl())}function l(w,C){w&1&&(fs(0,`span`,3),qT(1,1),xl())}function _(w,C){w&1&&qT(0,2)}function u(w,C){w&1&&ly(0,`span`,8)}function N(w,C){if(w&1&&AT(0,_,1,0)(1,u,1,0,`span`,8),w&2){let v=GT();RT(v.contentEditInput?0:1)}}function f(w,C){w&1&&qT(0,3)}function ke(w,C){w&1&&(fs(0,`span`,7),qT(1,4),xl())}return jb({type:n,selectors:[[`mat-chip-row`],[``,`mat-chip-row`,``],[`mat-basic-chip-row`],[``,`mat-basic-chip-row`,``]],contentQueries:function(C,v,W){if(C&1&&Ey(W,ni,5),C&2){let X;YT(X=QT())&&(v.contentEditInput=X.first)}},viewQuery:function(C,v){if(C&1&&Iy(ni,5),C&2){let W;YT(W=QT())&&(v.defaultEditInput=W.first)}},hostAttrs:[1,`mat-mdc-chip`,`mat-mdc-chip-row`,`mdc-evolution-chip`],hostVars:31,hostBindings:function(C,v){C&1&&yy(`focus`,function(){return v._handleFocus()})(`click`,function(X){return v._hasInteractiveActions()?v._handleClick(X):null})(`dblclick`,function(X){return v._handleDoubleclick(X)}),C&2&&(my(`id`,v.id),cy(`tabindex`,v.disabled?null:-1)(`aria-label`,null)(`aria-description`,null)(`role`,v.role),Ny(`mat-mdc-chip-with-avatar`,v.avatar)(`mat-mdc-chip-with-leading-icon`,v.leadingIcon)(`mat-mdc-chip-disabled`,v.disabled)(`mat-mdc-chip-editing`,v._isEditing)(`mat-mdc-chip-editable`,v.editable)(`mdc-evolution-chip--disabled`,v.disabled)(`mdc-evolution-chip--with-leading-action`,v._hasLeadingActionIcon())(`mdc-evolution-chip--with-trailing-action`,v._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,v._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,v.leadingIcon||v.avatar)(`mdc-evolution-chip--with-avatar`,v.avatar)(`mat-mdc-chip-highlighted`,v.highlighted)(`mat-mdc-chip-with-trailing-icon`,v._hasTrailingIcon()))},inputs:{editable:`editable`},outputs:{edited:`edited`},features:[kS([{provide:ai,useExisting:n},{provide:ri,useExisting:n}]),Zm],ngContentSelectors:i,decls:10,vars:8,consts:[[1,`mat-mdc-chip-focus-overlay`],[`role`,`gridcell`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--leading`],[`role`,`gridcell`,`matChipAction`,``,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`,3,`disabled`],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[`aria-hidden`,`true`,1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[`role`,`gridcell`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`],[`matChipEditInput`,``]],template:function(C,v){C&1&&(WT(t),AT(0,a,1,0,`span`,0),AT(1,d,2,0,`span`,1),fs(2,`span`,2),AT(3,l,2,0,`span`,3),fs(4,`span`,4),AT(5,N,2,1)(6,f,1,0),ly(7,`span`,5),xl(),ly(8,`span`,6),xl(),AT(9,ke,2,0,`span`,7)),C&2&&(RT(v._isEditing?-1:0),QC(),RT(v._hasLeadingActionIcon()?1:-1),QC(),uy(`disabled`,v.disabled),cy(`aria-description`,v.ariaDescription)(`aria-label`,v.ariaLabel),QC(),RT(v._hasLeadingGraphic()?3:-1),QC(2),RT(v._isEditing?5:6),QC(4),RT(v._hasTrailingIcon()?9:-1))},dependencies:[di,ni],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return n})();var Ee=(()=>{class n{_elementRef=m(cr);_changeDetectorRef=m(Z_);_dir=m(x,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new q;_defaultRole=`presentation`;get chipFocusChanges(){return this._getChipStream(t=>t._onFocus)}get chipDestroyedChanges(){return this._getChipStream(t=>t.destroyed)}get chipRemovedChanges(){return this._getChipStream(t=>t.removed)}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(t){this._explicitRole=t}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new Ji;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(t=>t._hasFocus())}_syncChipsState(){this._chips?.forEach(t=>{t._chipListDisabled=this._disabled,t._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(t){this._originatesFromChip(t)&&this._keyManager.onKeydown(t)}_isValidIndex(t){return t>=0&&t<this._chips.length}_allowFocusEscape(){let t=this._elementRef.nativeElement.tabIndex;t!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=t))}_getChipStream(t){return this._chips.changes.pipe(Zd(null),Yd(()=>_D(...this._chips.map(t))))}_originatesFromChip(t){let i=t.target;for(;i&&i!==this._elementRef.nativeElement;){if(i.classList.contains(`mat-mdc-chip`))return!0;i=i.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(Zd(this._chips)).subscribe(t=>{let i=[];t.forEach(a=>a._getActions().forEach(d=>i.push(d))),this._chipActions.reset(i),this._chipActions.notifyOnChanges()}),this._keyManager=new Je$1(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:`ltr`).withHomeAndEnd().skipPredicate(t=>this._skipPredicate(t)),this.chipFocusChanges.pipe(Md(this._destroyed)).subscribe(({chip:t})=>{let i=t._getSourceAction(document.activeElement);i&&this._keyManager.updateActiveItem(i)}),this._dir?.change.pipe(Md(this._destroyed)).subscribe(t=>this._keyManager.withHorizontalOrientation(t))}_skipPredicate(t){return t.disabled}_trackChipSetChanges(){this._chips.changes.pipe(Zd(null),Md(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(Md(this._destroyed)).subscribe(t=>{let a=this._chips.toArray().indexOf(t.chip),d=t.chip._hasFocus(),l=t.chip._hadFocusOnRemove&&this._keyManager.activeItem&&t.chip._getActions().includes(this._keyManager.activeItem),_=d||l;this._isValidIndex(a)&&_&&(this._lastDestroyedFocusedChipIndex=a)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let t=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),i=this._chips.toArray()[t];i.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():i.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){return jb({type:n,selectors:[[`mat-chip-set`]],contentQueries:function(a,d,l){if(a&1&&Ey(l,ai,5),a&2){let _;YT(_=QT())&&(d._chips=_)}},hostAttrs:[1,`mat-mdc-chip-set`,`mdc-evolution-chip-set`],hostVars:1,hostBindings:function(a,d){a&1&&yy(`keydown`,function(_){return d._handleKeydown(_)}),a&2&&cy(`role`,d.role)},inputs:{disabled:[2,`disabled`,`disabled`,F2],role:`role`,tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?0:L2(i)]},ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(a,d){a&1&&(WT(),Rl(0,`div`,0),qT(1),Ol())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();var oi=class{source;value;constructor(e,t){this.source=e,this.value=t}};var be=(()=>{class n extends Ee{ngControl=m(z,{optional:!0,self:!0});controlType=`mat-chip-grid`;_chipInput;_defaultRole=`grid`;_errorStateTracker;_uid=m(B).getId(`mat-chip-grid-`);_ariaDescribedbyIds=[];_onTouched=()=>{};_onChange=()=>{};get disabled(){return this.ngControl?!!this.ngControl.disabled:this._disabled}set disabled(t){this._disabled=t,this._syncChipsState(),this.stateChanges.next()}get id(){return this._chipInput?this._chipInput.id:this._uid}get empty(){return(!this._chipInput||this._chipInput.empty)&&(!this._chips||this._chips.length===0)}get placeholder(){return this._chipInput?this._chipInput.placeholder:this._placeholder}set placeholder(t){this._placeholder=t,this.stateChanges.next()}_placeholder=``;get focused(){return this._chipInput?.focused||this._hasFocusedChip()}get required(){return this._required??this.ngControl?.control?.hasValidator(rt.required)??!1}set required(t){this._required=t,this.stateChanges.next()}_required;get shouldLabelFloat(){return!this.empty||this.focused}get value(){return this._value}set value(t){this._value=t}_value=[];get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(t){this._errorStateTracker.matcher=t}get chipBlurChanges(){return this._getChipStream(t=>t._onBlur)}change=new nt;valueChange=new nt;_chips=void 0;stateChanges=new q;get errorState(){return this._errorStateTracker.errorState}set errorState(t){this._errorStateTracker.errorState=t}constructor(){super();let t=m(Ei,{optional:!0}),i=m(Ii,{optional:!0}),a=m(Lo),d=m(ro,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._errorStateTracker=new kn(a,d||this.ngControl,i,t,this.stateChanges)}ngAfterContentInit(){this.chipBlurChanges.pipe(Md(this._destroyed)).subscribe(()=>{this._blur(),this.stateChanges.next()}),_D(this.chipFocusChanges,this._chips.changes).pipe(Md(this._destroyed)).subscribe(()=>this.stateChanges.next())}ngDoCheck(){this.ngControl&&this.updateErrorState()}ngOnDestroy(){super.ngOnDestroy(),this.stateChanges.complete()}registerInput(t){this._chipInput=t,this._chipInput.setDescribedByIds(this._ariaDescribedbyIds),this._elementRef.nativeElement.removeAttribute(`aria-describedby`)}onContainerClick(t){!this.disabled&&!this._originatesFromChip(t)&&this.focus()}focus(){if(!(this.disabled||this._chipInput?.focused)){if(!this._chips.length||this._chips.first.disabled){if(!this._chipInput)return;Promise.resolve().then(()=>this._chipInput.focus())}else{let t=this._keyManager.activeItem;t?t.focus():this._keyManager.setFirstItemActive()}this.stateChanges.next()}}get describedByIds(){if(this._chipInput)return this._chipInput.describedByIds||[];let t=this._elementRef.nativeElement.getAttribute(`aria-describedby`);return t?t.split(` `):[]}setDescribedByIds(t){this._ariaDescribedbyIds=t,this._chipInput?this._chipInput.setDescribedByIds(t):t.length?this._elementRef.nativeElement.setAttribute(`aria-describedby`,t.join(` `)):this._elementRef.nativeElement.removeAttribute(`aria-describedby`)}writeValue(t){this._value=t}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t,this.stateChanges.next()}updateErrorState(){this._errorStateTracker.updateErrorState()}_blur(){this.disabled||setTimeout(()=>{this.focused||(this._propagateChanges(),this._markAsTouched())})}_allowFocusEscape(){this._chipInput?.focused||super._allowFocusEscape()}_handleKeydown(t){let i=t.keyCode,a=this._keyManager.activeItem;if(i===9)this._chipInput?.focused&&Yr(t,`shiftKey`)&&this._chips.length&&!this._chips.last.disabled?(t.preventDefault(),a?this._keyManager.setActiveItem(a):this._focusLastChip()):super._allowFocusEscape();else if(!this._chipInput?.focused)if((i===38||i===40)&&a){let d=this._chipActions.filter(u=>u._isPrimary===a._isPrimary&&!this._skipPredicate(u)),l=d.indexOf(a),_=t.keyCode===38?-1:1;t.preventDefault(),l>-1&&this._isValidIndex(l+_)&&this._keyManager.setActiveItem(d[l+_])}else super._handleKeydown(t);this.stateChanges.next()}_redirectDestroyedChipFocus(){this._lastDestroyedFocusedChipIndex!==null&&(super._redirectDestroyedChipFocus(),(!this._chips.length||this._chips.length===1&&this._chips.first.disabled)&&this._keyManager.updateActiveItem(-1))}_focusLastChip(){this._chips.length&&this._chips.last.focus()}_propagateChanges(){let t=this._chips.length?this._chips.toArray().map(i=>i.value):[];this._value=t,this.change.emit(new oi(this,t)),this.valueChange.emit(t),this._onChange(t),this._changeDetectorRef.markForCheck()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next()}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){return jb({type:n,selectors:[[`mat-chip-grid`]],contentQueries:function(a,d,l){if(a&1&&Ey(l,li,5),a&2){let _;YT(_=QT())&&(d._chips=_)}},hostAttrs:[1,`mat-mdc-chip-set`,`mat-mdc-chip-grid`,`mdc-evolution-chip-set`],hostVars:10,hostBindings:function(a,d){a&1&&yy(`focus`,function(){return d.focus()})(`blur`,function(){return d._blur()}),a&2&&(cy(`role`,d.role)(`tabindex`,d.disabled||d._chips&&d._chips.length===0?-1:d.tabIndex)(`aria-disabled`,d.disabled.toString())(`aria-invalid`,d.errorState),Ny(`mat-mdc-chip-list-disabled`,d.disabled)(`mat-mdc-chip-list-invalid`,d.errorState)(`mat-mdc-chip-list-required`,d.required))},inputs:{disabled:[2,`disabled`,`disabled`,F2],placeholder:`placeholder`,required:[2,`required`,`required`,F2],value:`value`,errorStateMatcher:`errorStateMatcher`},outputs:{change:`change`,valueChange:`valueChange`},features:[kS([{provide:Gi,useExisting:n}]),Zm],ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(a,d){a&1&&(WT(),Rl(0,`div`,0),qT(1),Ol())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return n})();var xe=(()=>{class n{_elementRef=m(cr);focused=!1;get chipGrid(){return this._chipGrid}set chipGrid(t){t&&(this._chipGrid=t,this._chipGrid.registerInput(this))}_chipGrid;addOnBlur=!1;separatorKeyCodes;chipEnd=new nt;placeholder=``;id=m(B).getId(`mat-mdc-chip-list-input-`);get disabled(){return this._disabled||this._chipGrid&&this._chipGrid.disabled}set disabled(t){this._disabled=t}_disabled=!1;readonly=!1;disabledInteractive;get empty(){return!this.inputElement.value}inputElement;constructor(){let t=m(_e),i=m(Hi,{optional:!0});this.inputElement=this._elementRef.nativeElement,this.separatorKeyCodes=t.separatorKeyCodes,this.disabledInteractive=t.inputDisabledInteractive??!1,i&&this.inputElement.classList.add(`mat-mdc-form-field-input-control`)}ngOnChanges(){this._chipGrid.stateChanges.next()}ngOnDestroy(){this.chipEnd.complete()}_keydown(t){this.empty&&t.keyCode===8?(t.repeat||this._chipGrid._focusLastChip(),t.preventDefault()):this._emitChipEnd(t)}_blur(){this.addOnBlur&&this._emitChipEnd(),this.focused=!1,this._chipGrid.focused||this._chipGrid._blur(),this._chipGrid.stateChanges.next()}_focus(){this.focused=!0,this._chipGrid.stateChanges.next()}_emitChipEnd(t){(!t||this._isSeparatorKey(t)&&!t.repeat)&&(this.chipEnd.emit({input:this.inputElement,value:this.inputElement.value,chipInput:this}),t?.preventDefault())}_onInput(){this._chipGrid.stateChanges.next()}focus(){this.inputElement.focus()}clear(){this.inputElement.value=``}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(t){let i=this._elementRef.nativeElement;t.length?i.setAttribute(`aria-describedby`,t.join(` `)):i.removeAttribute(`aria-describedby`)}_isSeparatorKey(t){if(!this.separatorKeyCodes)return!1;for(let i of this.separatorKeyCodes){let a,d;typeof i==`number`?(a=i,d=null):(a=i.keyCode,d=i.modifiers);let l=d?.length?Yr(t,...d):!Yr(t);if(a===t.keyCode&&l)return!0}return!1}_getReadonlyAttribute(){return this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(i){return new(i||n)};static ɵdir=Sl({type:n,selectors:[[`input`,`matChipInputFor`,``]],hostAttrs:[1,`mat-mdc-chip-input`,`mat-mdc-input-element`,`mdc-text-field__input`,`mat-input-element`],hostVars:8,hostBindings:function(i,a){i&1&&yy(`keydown`,function(l){return a._keydown(l)})(`blur`,function(){return a._blur()})(`focus`,function(){return a._focus()})(`input`,function(){return a._onInput()}),i&2&&(my(`id`,a.id),cy(`disabled`,a.disabled&&!a.disabledInteractive?``:null)(`placeholder`,a.placeholder||null)(`aria-invalid`,a._chipGrid&&a._chipGrid.ngControl?a._chipGrid.ngControl.invalid:null)(`aria-required`,a._chipGrid&&a._chipGrid.required||null)(`aria-disabled`,a.disabled&&a.disabledInteractive?`true`:null)(`readonly`,a._getReadonlyAttribute())(`required`,a._chipGrid&&a._chipGrid.required||null))},inputs:{chipGrid:[0,`matChipInputFor`,`chipGrid`],addOnBlur:[2,`matChipInputAddOnBlur`,`addOnBlur`,F2],separatorKeyCodes:[0,`matChipInputSeparatorKeyCodes`,`separatorKeyCodes`],placeholder:`placeholder`,id:`id`,disabled:[2,`disabled`,`disabled`,F2],readonly:[2,`readonly`,`readonly`,F2],disabledInteractive:[2,`matChipInputDisabledInteractive`,`disabledInteractive`,F2]},outputs:{chipEnd:`matChipInputTokenEnd`},exportAs:[`matChipInput`,`matChipInputFor`],features:[_u]})}return n})();var we=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Gm({type:n});static ɵinj=Ua({providers:[Lo,{provide:_e,useValue:{separatorKeyCodes:[13]}}],imports:[Z]})}return n})();var Pe=(n,e)=>e.symbol;function Fe(n,e){if(n&1&&ly(0,`app-record-id`,4),n&2){let t=GT();uy(`id`,t.data.setting.id)}}function Re(n,e){if(n&1&&(fs(0,`mat-error`),wS(1),xl()),n&2){let t=GT();QC(),Vy(t.errorOf(`bankName`))}}function Le(n,e){if(n&1&&(fs(0,`mat-error`),wS(1),xl()),n&2){let t=GT();QC(),Vy(t.errorOf(`alias`))}}function ze(n,e){if(n&1&&(fs(0,`mat-error`),wS(1),xl()),n&2){let t=GT();QC(),Vy(t.errorOf(`transferFee`))}}function Ve(n,e){if(n&1){let t=UT();fs(0,`mat-chip-row`,32),yy(`removed`,function(){let a=Hf(t).$implicit,d=GT();return $f(d.removeSymbol(a))}),wS(1),fs(2,`button`,33)(3,`mat-icon`),wS(4,`cancel`),xl()()()}if(n&2){let t=e.$implicit,i=GT(),a=AS(0);uy(`value`,t),QC(),By(` `,t,` `,i.symbolName(t),` `),QC(),cy(`aria-label`,a.removeSymbol(t))}}function He(n,e){if(n&1&&(fs(0,`span`),wS(1),xl()),n&2){let t=GT().$implicit;GT();let i=AS(0);QC(),Vy(i.symbolTakenBy(t.takenBy))}}function Ge(n,e){if(n&1&&(fs(0,`mat-option`,24),wS(1),AT(2,He,2,1,`span`),xl()),n&2){let t=e.$implicit;uy(`value`,t.symbol)(`disabled`,!!t.takenBy),QC(),By(` `,t.symbol,` `,t.name,` `),QC(),RT(t.takenBy?2:-1)}}function je(n,e){if(n&1&&(fs(0,`mat-error`),wS(1),xl()),n&2){let t=GT();QC(),Vy(t.errorOf(`symbols`))}}function qe(n,e){if(n&1&&(fs(0,`mat-hint`),wS(1),xl()),n&2){GT();let t=AS(0);QC(),Vy(t.symbolsHint)}}function Ke(n,e){if(n&1&&(fs(0,`mat-error`),wS(1),xl()),n&2){let t=GT();QC(),Vy(t.errorOf(`note`))}}function Qe(n,e){if(n&1&&(fs(0,`p`,28),wS(1),xl()),n&2){let t=e.$implicit;QC(),Vy(t)}}var pi=class n{data=m(fe$1);i18n=m(ft);text=YS(()=>Rt[this.i18n.locale()]);_facade=m(g$1);_ref=m(P);_ledger=m(f);_stocks=m(p$1);textLimits=a;editing=this.data.mode===`edit`;_selfId=this.editing?this.data.setting?.id??``:``;separatorKeys=[13,188,32];_symbolsValidator=e=>{let t=e.value;if(t.some(a=>!i.test(a)))return{symbolFormat:!0};if(t.length>c$2.symbolsMax)return{maxSymbols:{max:c$2.symbolsMax}};let[i$1]=p(this._facade.items(),t,this._selfId);return i$1?{symbolTaken:{symbol:i$1[0],bank:g(i$1[1])}}:null};form=m(gr).nonNullable.group({bankName:[this.data.setting?.bankName??``,[g$2,rt.maxLength(a.name),V]],alias:[this.data.mode===`copy`?``:this.data.setting?.alias??``,[rt.maxLength(a.alias),V]],transferFee:[this.data.setting?.transferFee??0,[rt.required,rt.min(0),rt.max(c$2.transferFeeMax),A]],isSettlement:[this.data.setting?.isSettlement??!1],symbols:[this.data.mode===`copy`?[]:[...this.data.setting?.symbols??[]],[this._symbolsValidator]],note:[this.data.setting?.note??``,[rt.maxLength(a.note),V]]});_valid=pe(this.form.statusChanges.pipe(pe$1(e=>e===`VALID`)),{initialValue:this.form.valid});canSave=YS(()=>this._valid()&&this._facade.saveStatus()!==`loading`);symbols=pe(this.form.controls.symbols.valueChanges,{initialValue:this.form.controls.symbols.value});_draft=Oi(``);_draftInvalid=Oi(!1);_autocomplete=N2(Ge$1);_knownSymbols=YS(()=>{let e=this._ledger.data();return e?c$1([...e.trades.map(t=>t.symbol),...e.dividends.map(t=>t.symbol)]):[]});symbolOptions=YS(()=>{let e=new Set(this.symbols()),t=d=>d.filter(l=>!e.has(l)),i=wt(this._draft(),t(this._knownSymbols()),t(this._stocks.knownSymbols()),d=>this._stocks.nameOf(d)),a=p(this._facade.items(),i.map(d=>d.symbol),this._selfId);return i.map(d=>{let l$1=a.get(d.symbol);return m$1(l({},d),{takenBy:l$1?g(l$1):``})})});symbolName(e){return this._stocks.nameOf(e)}onSymbolDraft(e){this._draft.set(e),this._draftInvalid()&&(this._draftInvalid.set(!1),this.form.controls.symbols.updateValueAndValidity())}onSymbolTokenEnd(e){this._autocomplete()?.activeOption||this._addSymbol(e.value)&&e.chipInput.clear()}pickSymbol(e,t){this._addSymbol(e),t.value=``,this._draft.set(``)}removeSymbol(e){let t=this.form.controls.symbols;t.setValue(t.value.filter(i=>i!==e)),t.markAsDirty()}_addSymbol(e){let t=e.trim().toUpperCase();if(!t)return!0;let i$2=this.form.controls.symbols;return i$2.markAsTouched(),i.test(t)?(this._draftInvalid.set(!1),this._draft.set(``),i$2.setValue(c$1([...i$2.value,t])),i$2.markAsDirty(),!0):(this._draftInvalid.set(!0),i$2.setErrors(m$1(l({},i$2.errors),{symbolFormat:!0})),!1)}constructor(){this._facade.dialogOpened(),this._stocks.loadCatalog(),fp(()=>{this._facade.saveStatus()===`success`&&Hl(()=>this._ref.close())})}save(){if(this._draft().trim()&&!this._addSymbol(this._draft()))return;if(this.form.invalid){this.form.markAllAsTouched();return}let e=this.form.getRawValue(),t={bankName:e.bankName.trim(),alias:e.alias.trim(),transferFee:e.transferFee??0,isSettlement:e.isSettlement,symbols:c$1(e.symbols),note:e.note.trim()};if(this.editing&&this.data.setting){let i=this.data.setting,a=d=>d===`symbols`?c$1(i.symbols).join()===t.symbols.join():i[d]===t[d];if(Object.keys(t).every(a)){this._ref.close();return}this._facade.update(i.id,t)}else this._facade.create(t)}cancel(){this._ref.close()}_errorText(e){let t=this.form.controls[e],i=t.errors;if(!i||!(t.touched||t.dirty))return``;let a=this.text();return i.required?a.errorRequired:i.maxlength?a.errorTooLong(String(i.maxlength.requiredLength)):i.accountLike?a.errorAccountLike:i.integer?a.errorInteger:i.min||i.max?a.errorRange(`0`,String(c$2.transferFeeMax)):i.symbolFormat?a.errorSymbolFormat:i.maxSymbols?a.errorSymbolsMax(String(i.maxSymbols.max)):i.symbolTaken?a.errorSymbolTaken(i.symbolTaken.symbol):``}errorOf(e){return le(this._errorText(e),this.i18n.t().common.fieldSeeBelow)}errorDetails(){return me$1([`bankName`,`alias`,`transferFee`,`symbols`,`note`].map(e=>this._errorText(e)))}static ɵfac=function(t){return new(t||n)};static ɵcmp=jb({type:n,selectors:[[`app-bank-setting-dialog`]],viewQuery:function(t,i){t&1&&wy(i._autocomplete,Ge$1,5),t&2&&KT()},decls:70,vars:30,consts:[[`symbolGrid`,``],[`symbolInput`,``],[`symbolAuto`,`matAutocomplete`],[`mat-dialog-title`,``],[3,`id`],[1,`preview-dialog-content`],[`autocomplete`,`off`,`id`,`bank-setting-form`,1,`dialog-form`,3,`ngSubmit`,`formGroup`],[1,`form-section`],[1,`form-row`],[1,`form-group`],[`for`,`bank-name`,1,`form-label`],[1,`required`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`w-full`],[`autocomplete`,`off`,`matInput`,``,`id`,`bank-name`,`formControlName`,`bankName`,3,`placeholder`,`maxlength`],[`for`,`bank-alias`,1,`form-label`],[`autocomplete`,`off`,`matInput`,``,`id`,`bank-alias`,`formControlName`,`alias`,3,`placeholder`,`maxlength`],[`for`,`bank-fee`,1,`form-label`],[`autocomplete`,`off`,`matInput`,``,`id`,`bank-fee`,`formControlName`,`transferFee`,`type`,`number`,`min`,`0`,`step`,`1`,`inputmode`,`numeric`],[`matTextSuffix`,``],[`for`,`bank-symbols`,1,`form-label`],[`formControlName`,`symbols`],[3,`value`],[`id`,`bank-symbols`,`autocomplete`,`off`,3,`matChipInputTokenEnd`,`input`,`placeholder`,`matChipInputFor`,`matChipInputSeparatorKeyCodes`,`matAutocomplete`],[3,`optionSelected`],[3,`value`,`disabled`],[`formControlName`,`isSettlement`],[`for`,`bank-note`,1,`form-label`],[`autocomplete`,`off`,`matInput`,``,`id`,`bank-note`,`formControlName`,`note`,3,`placeholder`,`maxlength`],[`role`,`alert`,1,`error-box`],[`align`,`end`],[`matButton`,``,`type`,`button`,3,`click`],[`matButton`,`filled`,`type`,`submit`,`form`,`bank-setting-form`,3,`disabled`],[3,`removed`,`value`],[`matChipRemove`,``,`type`,`button`]],template:function(t,i){if(t&1){let a=UT();zy(0),fs(1,`h2`,3),wS(2),AT(3,Fe,1,1,`app-record-id`,4),xl(),fs(4,`mat-dialog-content`,5)(5,`form`,6),yy(`ngSubmit`,function(){return i.save()}),fs(6,`section`,7)(7,`div`,8)(8,`div`,9)(9,`label`,10),wS(10),fs(11,`span`,11),wS(12,`*`),xl()(),fs(13,`mat-form-field`,12)(14,`input`,13),zw(),xl(),AT(15,Re,2,1,`mat-error`),xl()(),fs(16,`div`,9)(17,`label`,14),wS(18),xl(),fs(19,`mat-form-field`,12)(20,`input`,15),zw(),xl(),AT(21,Le,2,1,`mat-error`),xl()()(),fs(22,`div`,8)(23,`div`,9)(24,`label`,16),wS(25),fs(26,`span`,11),wS(27,`*`),xl()(),fs(28,`mat-form-field`,12)(29,`input`,17),zw(),xl(),fs(30,`span`,18),wS(31),xl(),AT(32,ze,2,1,`mat-error`),xl()()()(),fs(33,`section`,7)(34,`div`,9)(35,`label`,19),wS(36),xl(),fs(37,`mat-form-field`,12)(38,`mat-chip-grid`,20,0),zw(),FT(40,Ve,5,4,`mat-chip-row`,21,kT),fs(42,`input`,22,1),yy(`matChipInputTokenEnd`,function(l){return i.onSymbolTokenEnd(l)})(`input`,function(){Hf(a);let l=XT(43);return $f(i.onSymbolDraft(l.value))}),xl()(),fs(44,`mat-autocomplete`,23,2),yy(`optionSelected`,function(l){Hf(a);let _=XT(43);return $f(i.pickSymbol(l.option.value,_))}),FT(46,Ge,3,5,`mat-option`,24,Pe),xl(),AT(48,je,2,1,`mat-error`)(49,qe,2,1,`mat-hint`),xl()()(),fs(50,`section`,7)(51,`mat-checkbox`,25),zw(),wS(52),xl(),fs(53,`div`,9)(54,`label`,26),wS(55),xl(),fs(56,`mat-form-field`,12)(57,`input`,27),zw(),xl(),AT(58,Ke,2,1,`mat-error`),xl()()()(),FT(59,Qe,2,1,`p`,28,kT),xl(),fs(61,`mat-dialog-actions`,29)(62,`button`,30),yy(`click`,function(){return i.cancel()}),fs(63,`mat-icon`),wS(64,`close`),xl(),wS(65),xl(),fs(66,`button`,31)(67,`mat-icon`),wS(68,`check`),xl(),wS(69),xl()()}if(t&2){let a=XT(39),d=XT(45),l=NS(i.text()),_=i.i18n.t().common;QC(2),Pl(` `,i.editing?l.editDialogTitle:i.data.mode===`copy`?l.copyDialogTitle:l.addDialogTitle,` `),QC(),RT(i.editing&&i.data.setting?3:-1),QC(2),uy(`formGroup`,i.form),QC(5),Pl(``,l.fieldBankName,` `),QC(4),uy(`placeholder`,l.bankNamePlaceholder)(`maxlength`,i.textLimits.name),qw(),QC(),RT(i.errorOf(`bankName`)?15:-1),QC(3),Vy(l.fieldAlias),QC(2),uy(`placeholder`,l.aliasPlaceholder)(`maxlength`,i.textLimits.alias),qw(),QC(),RT(i.errorOf(`alias`)?21:-1),QC(4),Pl(``,l.fieldTransferFee,` `),QC(4),qw(),QC(2),Vy(l.unitDollar),QC(),RT(i.errorOf(`transferFee`)?32:-1),QC(4),Vy(l.fieldSymbols),QC(2),cy(`aria-label`,l.fieldSymbols),qw(),QC(2),LT(i.symbols()),QC(2),uy(`placeholder`,l.symbolsPlaceholder)(`matChipInputFor`,a)(`matChipInputSeparatorKeyCodes`,i.separatorKeys)(`matAutocomplete`,d),QC(4),LT(i.symbolOptions()),QC(2),RT(i.errorOf(`symbols`)?48:49),QC(3),qw(),QC(),Vy(l.fieldSettlement),QC(3),Vy(l.fieldNote),QC(2),uy(`placeholder`,l.notePlaceholder)(`maxlength`,i.textLimits.note),qw(),QC(),RT(i.errorOf(`note`)?58:-1),QC(),LT(i.errorDetails()),QC(6),Vy(_.cancel),QC(),uy(`disabled`,!i.canSave()),QC(3),Vy(i.editing?_.update:_.add)}},dependencies:[lt,S,vr,pr,Zt,Oi$1,fr,mr,wi,Si,Ii,Li,Ot,yt,yt$1,Ge$1,_,fd,ge,ae,we,be,xe,ye,li,pn,gn,un,hn,F,Po,Dn,Oo,To,Wt,It,Ue$2,Ze$1],styles:[`@media(max-width:1023px){.preview-dialog-content[_ngcontent-%COMP%]{max-height:none}}.dialog-form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%space-lg);padding-top:var(--%NS%space-xs)}.form-section[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%space-md)}.form-section[_ngcontent-%COMP%] + .form-section[_ngcontent-%COMP%]{padding-top:var(--%NS%space-lg);border-top:1px solid var(--%NS%border-color)}.info-icon[_ngcontent-%COMP%]{vertical-align:middle;margin-left:var(--%NS%space-xs);color:var(--%NS%text-muted);cursor:help}.info-icon.warn[_ngcontent-%COMP%]{color:var(--%NS%color-primary)}.type-toggle[_ngcontent-%COMP%]{align-self:flex-start;max-width:100%}.form-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:var(--%NS%space-md)}.form-row.fee-row[_ngcontent-%COMP%]{grid-template-columns:2fr 1fr 1fr}@media(max-width:1023px){.form-row[_ngcontent-%COMP%], .form-row.fee-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}.form-group[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:6px}.form-label[_ngcontent-%COMP%]{font-size:var(--%NS%font-body);font-weight:500;color:var(--%NS%text-primary)}.form-label[_ngcontent-%COMP%]   .required[_ngcontent-%COMP%]{color:var(--%NS%color-error-dark)}.form-label[_ngcontent-%COMP%]   .tag[_ngcontent-%COMP%]{margin-left:var(--%NS%space-sm);font-weight:400}.summary-box[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%space-lg);padding:var(--%NS%card-padding);background:var(--%NS%bg-light);border:1px solid var(--%NS%border-color);border-radius:var(--%NS%radius-md)}.summary-item[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%space-xs)}.summary-label[_ngcontent-%COMP%]{font-size:var(--%NS%font-hint);color:var(--%NS%text-muted)}.summary-value[_ngcontent-%COMP%]{font-size:var(--%NS%font-section);font-weight:700;font-variant-numeric:tabular-nums}.ratio-inputs[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%space-sm)}.ratio-inputs[_ngcontent-%COMP%]   .ratio-arrow[_ngcontent-%COMP%]{font-size:var(--%NS%font-section)}.form-label[_ngcontent-%COMP%]   .symbol-name[_ngcontent-%COMP%]{margin-left:var(--%NS%space-xs);font-weight:400}.lot-picker[_ngcontent-%COMP%]{padding:var(--%NS%card-padding);border:1px solid var(--%NS%border-color);border-radius:var(--%NS%radius-md)}.lot-picker[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin:0;font-size:var(--%NS%font-body);font-weight:600}.lot-picker-head[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--%NS%space-sm);margin-bottom:var(--%NS%space-sm)}.lot-picker-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%space-xs)}.lot-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(0,1.4fr) auto minmax(80px,auto);align-items:center;gap:var(--%NS%space-sm) var(--%NS%space-md);padding:var(--%NS%space-sm) 0;border-top:1px solid var(--%NS%border-color);font-size:var(--%NS%font-body)}.lot-row.picked[_ngcontent-%COMP%]{background:var(--%NS%color-success-bg)}.lot-row.source-row[_ngcontent-%COMP%]{grid-template-columns:minmax(0,2.4fr) minmax(0,1.4fr) auto}@media(max-width:1023px){.lot-row.source-row[_ngcontent-%COMP%]{grid-template-columns:1fr auto}}.lot-row.reduce-row[_ngcontent-%COMP%]{grid-template-columns:minmax(0,2.4fr) minmax(0,2.8fr) minmax(80px,auto)}.lot-row[_ngcontent-%COMP%]   .lot-meta[_ngcontent-%COMP%]{color:var(--%NS%text-secondary)}.lot-row[_ngcontent-%COMP%]   .lot-input[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%space-sm)}.lot-row[_ngcontent-%COMP%]   .lot-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{width:80px;padding:8px;border:1px solid var(--%NS%border-color-dark);border-radius:var(--%NS%radius-sm);font-size:var(--%NS%font-body);text-align:right}.lot-row[_ngcontent-%COMP%]   .lot-input[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:disabled{background:var(--%NS%bg-light)}.lot-row[_ngcontent-%COMP%]   .lot-pnl[_ngcontent-%COMP%]{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}@media(max-width:1023px){.lot-row[_ngcontent-%COMP%]{grid-template-columns:1fr auto;margin-top:var(--%NS%space-sm);padding:var(--%NS%space-md);border:1px solid var(--%NS%border-color-dark);border-radius:var(--%NS%radius-md)}.lot-row[_ngcontent-%COMP%]   .lot-check[_ngcontent-%COMP%], .lot-row[_ngcontent-%COMP%]   .lot-meta[_ngcontent-%COMP%]{grid-column:1/-1}.lot-row.reduce-row[_ngcontent-%COMP%]{grid-template-columns:1fr auto}.lot-row.reduce-row[_ngcontent-%COMP%]   .lot-pnl[_ngcontent-%COMP%]{grid-row:1;grid-column:2}}.source-kinds[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%space-md);margin-bottom:var(--%NS%space-sm)}.picked-summary[_ngcontent-%COMP%]{margin:var(--%NS%space-sm) 0 0;font-size:var(--%NS%font-body);font-weight:600}.picked-summary.mismatch[_ngcontent-%COMP%]{color:var(--%NS%color-error-dark)}.form-row[_ngcontent-%COMP%]{grid-template-columns:repeat(2,minmax(0,1fr))}@media(max-width:1023px){.form-row[_ngcontent-%COMP%]{grid-template-columns:minmax(0,1fr)}}`],changeDetection:1})};function Ce(n,e){return n.open(pi,l({data:e},n$1(Mn.setting,[`setting-dialog`])))}var $e=()=>[`detail`];var Lt=n=>({$implicit:n});function We(n,e){n&1&&ly(0,`app-page-state`,7)}function Ue(n,e){if(n&1){let t=UT();fs(0,`app-page-state`,10),yy(`retry`,function(){Hf(t);let a=GT();return $f(a.banks.refresh())}),xl()}if(n&2){GT();let t=AS(1),i=AS(2);uy(`message`,t.bankLoadFailed)(`retryLabel`,i.retry)}}function Ye(n,e){if(n&1&&(fs(0,`th`,36),wS(1),xl()),n&2){GT(2);let t=AS(2);QC(),Vy(t.columnNo)}}function Ze(n,e){if(n&1&&(fs(0,`td`,37),wS(1),xl()),n&2){let t=e.$implicit,i=GT(2);QC(),Vy(i.rowNumbers().get(t))}}function Xe(n,e){if(n&1&&(fs(0,`th`,38),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnBankName)}}function Je(n,e){if(n&1&&(fs(0,`span`)(1,`mat-icon`,42),wS(2),xl(),wS(3),xl()),n&2){let t=GT(3),i=AS(0);pS(`tag tag--`+t.settlementTag.tone),QC(2),Vy(t.settlementTag.icon),QC(),Vy(i.settlementBadge)}}function ta(n,e){if(n&1&&(fs(0,`span`)(1,`mat-icon`,42),wS(2),xl(),wS(3),xl()),n&2){let t=GT(3),i=AS(0);pS(`tag tag--`+t.deletedTag.tone),QC(2),Vy(t.deletedTag.icon),QC(),Vy(i.deletedBadge)}}function ia(n,e){if(n&1&&(fs(0,`td`,39)(1,`div`,40)(2,`span`),wS(3),xl(),AT(4,Je,4,4,`span`,41),AT(5,ta,4,4,`span`,41),xl()()),n&2){let t=e.$implicit;QC(),Ny(`is-deleted`,t.setting.deletedAt!==null),QC(2),Vy(t.setting.bankName),QC(),RT(t.setting.isSettlement&&t.setting.deletedAt===null?4:-1),QC(),RT(t.setting.deletedAt!==null?5:-1)}}function na(n,e){if(n&1&&(fs(0,`th`,43),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnAlias)}}function ea(n,e){if(n&1&&(fs(0,`td`,44),wS(1),xl()),n&2){let t=e.$implicit;QC(),Vy(t.setting.alias)}}function aa(n,e){if(n&1&&(fs(0,`th`,45),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnSymbols)}}function oa(n,e){n&1&&py(0)}function ca(n,e){if(n&1&&(fs(0,`td`,44),Qm(1,oa,1,0,`ng-container`,46),xl()),n&2){let t=e.$implicit;GT(2);let i=XT(14);QC(),uy(`ngTemplateOutlet`,i)(`ngTemplateOutletContext`,jS(2,Lt,t.setting))}}function ra(n,e){if(n&1&&(fs(0,`th`,47),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnTransferFee)}}function da(n,e){if(n&1&&(fs(0,`td`,48),wS(1),BS(2,`number`),xl()),n&2){let t=e.$implicit;GT(2);let i=AS(0);QC(),Vy(i.dollarText($S(2,1,t.setting.transferFee)??``))}}function la(n,e){if(n&1&&(fs(0,`th`,43),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnNote)}}function pa(n,e){if(n&1&&(fs(0,`td`,49),wS(1),xl()),n&2){let t=e.$implicit;QC(),Vy(t.setting.note)}}function ma(n,e){if(n&1&&(fs(0,`th`,43),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnUpdatedAt)}}function sa(n,e){if(n&1&&(fs(0,`td`,44),wS(1),BS(2,`displayDate`),xl()),n&2){let t=e.$implicit;QC(),Vy($S(2,1,t.updatedAt))}}function ha(n,e){if(n&1&&(fs(0,`th`,50),wS(1),xl()),n&2){GT(2);let t=AS(0);QC(),Vy(t.columnActions)}}function ua(n,e){n&1&&py(0)}function va(n,e){if(n&1&&(fs(0,`td`,44),Qm(1,ua,1,0,`ng-container`,46),xl()),n&2){let t=e.$implicit;GT(2);let i=XT(16);QC(),uy(`ngTemplateOutlet`,i)(`ngTemplateOutletContext`,jS(2,Lt,t.setting))}}function ga(n,e){n&1&&py(0)}function _a(n,e){n&1&&py(0)}function fa(n,e){if(n&1&&(fs(0,`td`,39)(1,`dl`,51)(2,`div`)(3,`dt`),wS(4),xl(),fs(5,`dd`),wS(6),xl()(),fs(7,`div`)(8,`dt`),wS(9),xl(),fs(10,`dd`),wS(11),BS(12,`emptyValue`),xl()(),fs(13,`div`)(14,`dt`),wS(15),xl(),fs(16,`dd`),wS(17),BS(18,`number`),xl()(),fs(19,`div`)(20,`dt`),wS(21),xl(),fs(22,`dd`),wS(23),BS(24,`displayDate`),xl()(),fs(25,`div`,52)(26,`dt`),wS(27),xl(),fs(28,`dd`),Qm(29,ga,1,0,`ng-container`,46),xl()(),fs(30,`div`,52)(31,`dt`),wS(32),xl(),fs(33,`dd`,53),wS(34),BS(35,`emptyValue`),xl()(),fs(36,`div`,52)(37,`dt`),wS(38),xl(),fs(39,`dd`),Qm(40,_a,1,0,`ng-container`,46),xl()()()()),n&2){let t=e.$implicit,i=GT(2),a=XT(14),d=XT(16),l=AS(0);cy(`colspan`,i.displayedColumns.length),QC(4),Vy(l.columnBankName),QC(2),Vy(t.setting.bankName),QC(3),Vy(l.columnAlias),QC(2),Vy($S(12,17,t.setting.alias)),QC(4),Vy(l.columnTransferFee),QC(2),Vy(l.dollarText($S(18,19,t.setting.transferFee)??``)),QC(4),Vy(l.columnUpdatedAt),QC(2),Vy($S(24,21,t.updatedAt)),QC(4),Vy(l.columnSymbols),QC(2),uy(`ngTemplateOutlet`,a)(`ngTemplateOutletContext`,jS(25,Lt,t.setting)),QC(3),Vy(l.columnNote),QC(2),Vy($S(35,23,t.setting.note)),QC(4),Vy(l.columnActions),QC(2),uy(`ngTemplateOutlet`,d)(`ngTemplateOutletContext`,jS(27,Lt,t.setting))}}function ya(n,e){n&1&&ly(0,`tr`,54)}function ba(n,e){if(n&1){let t=UT();fs(0,`tr`,55),yy(`click`,function(){let a=Hf(t).$implicit,d=GT(2);return $f(d.toggleExpanded(a.setting.id))}),xl()}if(n&2){let t=e.$implicit;uy(`appActiveRow`,t.setting.id)}}function xa(n,e){if(n&1&&ly(0,`tr`,56),n&2){let t=e.$implicit,i=GT(2);Ny(`expanded`,i.expandedId()===t.setting.id),uy(`appActiveRow`,t.setting.id)}}function wa(n,e){if(n&1){let t=UT();fs(0,`div`,9)(1,`div`,11)(2,`table`,12),yy(`matSortChange`,function(a){Hf(t);let d=GT();return $f(d.onSort(a))}),Fl(3,13),Qm(4,Ye,2,1,`th`,14)(5,Ze,2,1,`td`,15),Ll(),Fl(6,16),Qm(7,Xe,2,1,`th`,17)(8,ia,6,5,`td`,18),Ll(),Fl(9,19),Qm(10,na,2,1,`th`,20)(11,ea,2,1,`td`,21),Ll(),Fl(12,22),Qm(13,aa,2,1,`th`,23)(14,ca,2,4,`td`,21),Ll(),Fl(15,24),Qm(16,ra,2,1,`th`,25)(17,da,3,3,`td`,26),Ll(),Fl(18,27),Qm(19,la,2,1,`th`,20)(20,pa,2,1,`td`,28),Ll(),Fl(21,29),Qm(22,ma,2,1,`th`,20)(23,sa,3,3,`td`,21),Ll(),Fl(24,30),Qm(25,ha,2,1,`th`,31)(26,va,2,4,`td`,21),Ll(),Fl(27,32),Qm(28,fa,41,29,`td`,18),Ll(),Qm(29,ya,1,0,`tr`,33)(30,ba,1,1,`tr`,34)(31,xa,1,3,`tr`,35),xl()()()}if(n&2){let t=GT();QC(2),uy(`dataSource`,t.rows()),QC(27),uy(`matHeaderRowDef`,t.displayedColumns)(`matHeaderRowDefSticky`,!0),QC(),uy(`matRowDefColumns`,t.displayedColumns),QC(),uy(`matRowDefColumns`,PS(5,$e))}}function Ca(n,e){n&1&&ly(0,`app-page-state`)}function Sa(n,e){if(n&1&&(fs(0,`span`,58),wS(1),xl()),n&2){let t=e.$implicit,i=GT(3);uy(`matTooltip`,i.symbolName(t))(`matTooltipDisabled`,!i.symbolName(t)),QC(),Vy(t)}}function ka(n,e){if(n&1&&(fs(0,`div`,57),FT(1,Sa,2,3,`span`,58,kT),xl()),n&2){let t=GT().$implicit;QC(),LT(t.symbols)}}function Na(n,e){n&1&&(wS(0),BS(1,`emptyValue`)),n&2&&Pl(` `,$S(1,1,null),` `)}function Ia(n,e){if(n&1&&AT(0,ka,3,0,`div`,57)(1,Na,2,3),n&2){let t=e.$implicit;RT(t.symbols.length?0:1)}}function Ma(n,e){if(n&1){let t=UT();fs(0,`div`,59)(1,`span`,60)(2,`button`,61),yy(`click`,function(){let a=Hf(t).$implicit,d=GT();return $f(d.openEdit(a))}),fs(3,`mat-icon`),wS(4,`edit`),xl()()(),fs(5,`button`,62),yy(`click`,function(){let a=Hf(t).$implicit,d=GT();return $f(d.openCopy(a))}),fs(6,`mat-icon`),wS(7,`content_copy`),xl()(),fs(8,`button`,62),yy(`click`,function(){let a=Hf(t).$implicit,d=GT();return $f(d.copyId(a))}),fs(9,`mat-icon`),wS(10,`tag`),xl()(),fs(11,`span`,60)(12,`button`,63),yy(`click`,function(){let a=Hf(t).$implicit,d=GT();return $f(d.confirmRemove(a))}),fs(13,`mat-icon`),wS(14,`delete`),xl()()()()}if(n&2){let t=e.$implicit,i=GT().text();QC(),uy(`matTooltip`,t.deletedAt!==null?i.deletedLocked:i.edit),QC(),uy(`disabled`,t.deletedAt!==null),cy(`aria-label`,i.edit),QC(3),uy(`matTooltip`,i.copy),cy(`aria-label`,i.copy),QC(3),uy(`matTooltip`,i.copyId),cy(`aria-label`,i.copyId),QC(3),uy(`matTooltip`,t.deletedAt!==null?i.deletedLocked:i.delete),QC(),uy(`disabled`,t.deletedAt!==null),cy(`aria-label`,i.delete)}}var Se=class n$2{banks=m(g$1);i18n=m(ft);text=YS(()=>Rt[this.i18n.locale()]);_dialog=m(ct);_clipboard=m(N$1);_notification=m(c);_stocks=m(p$1);_dialogRef=null;settlementTag=n.settlement;deletedTag=n.settingDeleted;notices=Oi([]);showDeleted=Oi(!1);sort=Oi({active:`updatedAt`,direction:`desc`});_visible=YS(()=>this.banks.items().filter(e=>this.showDeleted()||e.deletedAt===null));rows=YS(()=>Me(this._visible().map(e=>({setting:e,updatedAt:te(new Date(e.updatedAt))})),this.sort().active,this.sort().direction,(e,t)=>t===`updatedAt`?e.updatedAt:e.setting[t]));rowNumbers=YS(()=>new Map(this.rows().map((e,t)=>[e,t+1])));hasAny=YS(()=>this.banks.items().length>0);displayedColumns=[`no`,`bankName`,`alias`,`symbols`,`transferFee`,`note`,`updatedAt`,`actions`];expandedId=Oi(null);constructor(){De$1(()=>this.banks.refresh(),()=>this.banks.loadStatus()===`loading`||this.banks.saveStatus()===`loading`)}ngOnDestroy(){this._dialogRef?.close()}symbolName(e){return this._stocks.nameOf(e)}toggleExpanded(e){this.expandedId.update(t=>t===e?null:e)}onSort(e){this.sort.set(e)}openHelp(){let e=ts[this.i18n.locale()];ar(this._dialog,{title:e.helpTitle,sections:e.helpSections,labels:ir(this.i18n.t().common)})}openAdd(){this._open({mode:`add`})}openEdit(e){e.deletedAt===null&&this._open({mode:`edit`,setting:e})}openCopy(e){this._open({mode:`copy`,setting:e})}confirmRemove(e){if(e.deletedAt!==null)return;let t=this.text(),i=this.i18n.t().common;w(this._dialog,{title:t.deleteConfirmTitle,message:t.deleteConfirm(g(e)),confirmLabel:i.delete,cancelLabel:i.cancel,danger:!0}).subscribe(a=>{a&&this.banks.remove(e.id)})}copyId(e){this._clipboard.copy(e.id)?this._notification.show(`success`,`common.successTitle`,`settings.idCopied`,[g(e)]):this._notification.show(`error`,`common.errorTitle`,`settings.idCopyFailed`)}_open(e){this._dialogRef||(this._dialogRef=Ce(this._dialog,e),this._dialogRef.afterClosed().subscribe(()=>this._dialogRef=null))}static ɵfac=function(t){return new(t||n$2)};static ɵcmp=jb({type:n$2,selectors:[[`app-bank-settings`]],decls:17,vars:10,consts:[[`symbolTags`,``],[`rowActions`,``],[1,`page`],[3,`help`,`title`,`showHelp`],[3,`change`,`checked`],[3,`add`,`label`],[3,`notices`],[`kind`,`loading`],[`kind`,`error`,3,`message`,`retryLabel`],[1,`table-card`],[`kind`,`error`,3,`retry`,`message`,`retryLabel`],[1,`table-scroll`],[`mat-table`,``,`appActiveRows`,``,`matSort`,``,`matSortActive`,`updatedAt`,`matSortDirection`,`desc`,`multiTemplateDataRows`,``,1,`setting-table`,3,`matSortChange`,`dataSource`],[`matColumnDef`,`no`],[`mat-header-cell`,``,`class`,`list-no`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`list-no`,4,`matCellDef`],[`matColumnDef`,`bankName`],[`mat-header-cell`,``,`mat-sort-header`,``,4,`matHeaderCellDef`],[`mat-cell`,``,4,`matCellDef`],[`matColumnDef`,`alias`],[`mat-header-cell`,``,`mat-sort-header`,``,`class`,`hide-mobile`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`hide-mobile`,4,`matCellDef`],[`matColumnDef`,`symbols`],[`mat-header-cell`,``,`class`,`hide-mobile`,4,`matHeaderCellDef`],[`matColumnDef`,`transferFee`],[`mat-header-cell`,``,`mat-sort-header`,``,`arrowPosition`,`before`,`class`,`num-cell`,4,`matHeaderCellDef`],[`mat-cell`,``,`class`,`num-cell`,4,`matCellDef`],[`matColumnDef`,`note`],[`mat-cell`,``,`class`,`hide-mobile note-cell`,4,`matCellDef`],[`matColumnDef`,`updatedAt`],[`matColumnDef`,`actions`],[`mat-header-cell`,``,`class`,`actions-column hide-mobile`,4,`matHeaderCellDef`],[`matColumnDef`,`detail`],[`mat-header-row`,``,4,`matHeaderRowDef`,`matHeaderRowDefSticky`],[`mat-row`,``,`class`,`setting-row expandable-row`,3,`appActiveRow`,`click`,4,`matRowDef`,`matRowDefColumns`],[`mat-row`,``,`class`,`detail-row show-mobile`,3,`appActiveRow`,`expanded`,4,`matRowDef`,`matRowDefColumns`],[`mat-header-cell`,``,1,`list-no`],[`mat-cell`,``,1,`list-no`],[`mat-header-cell`,``,`mat-sort-header`,``],[`mat-cell`,``],[1,`name-cell`],[3,`class`],[1,`tag__icon`],[`mat-header-cell`,``,`mat-sort-header`,``,1,`hide-mobile`],[`mat-cell`,``,1,`hide-mobile`],[`mat-header-cell`,``,1,`hide-mobile`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`mat-header-cell`,``,`mat-sort-header`,``,`arrowPosition`,`before`,1,`num-cell`],[`mat-cell`,``,1,`num-cell`],[`mat-cell`,``,1,`hide-mobile`,`note-cell`],[`mat-header-cell`,``,1,`actions-column`,`hide-mobile`],[1,`detail-list`],[1,`full`],[1,`detail-note`],[`mat-header-row`,``],[`mat-row`,``,1,`setting-row`,`expandable-row`,3,`click`,`appActiveRow`],[`mat-row`,``,1,`detail-row`,`show-mobile`,3,`appActiveRow`],[1,`symbol-tags`],[1,`tag`,3,`matTooltip`,`matTooltipDisabled`],[1,`action-buttons`],[3,`matTooltip`],[`matIconButton`,``,`type`,`button`,1,`edit-btn`,3,`click`,`disabled`],[`matIconButton`,``,`type`,`button`,3,`click`,`matTooltip`],[`matIconButton`,``,`type`,`button`,1,`btn-danger`,3,`click`,`disabled`]],template:function(t,i){if(t&1&&(zy(0)(1)(2),fs(3,`div`,2)(4,`app-page-header`,3),yy(`help`,function(){return i.openHelp()}),fs(5,`mat-checkbox`,4),yy(`change`,function(d){return i.showDeleted.set(d.checked)}),wS(6),xl(),fs(7,`app-add-button`,5),yy(`add`,function(){return i.openAdd()}),xl()(),ly(8,`app-page-notices`,6),AT(9,We,1,0,`app-page-state`,7)(10,Ue,1,2,`app-page-state`,8)(11,wa,32,6,`div`,9)(12,Ca,1,0,`app-page-state`),xl(),Qm(13,Ia,2,1,`ng-template`,null,0,GS)(15,Ma,15,10,`ng-template`,null,1,GS)),t&2){let a=NS(i.text());QC(),NS(i.i18n.t().settings),QC(),NS(i.i18n.t().common),QC(2),uy(`title`,a.title)(`showHelp`,!0),QC(),uy(`checked`,i.showDeleted()),QC(),Vy(a.showDeleted),QC(),uy(`label`,a.addButton),QC(),uy(`notices`,i.notices()),QC(),RT(!i.hasAny()&&(i.banks.loadStatus()===`loading`||i.banks.loadStatus()===`idle`)?9:!i.hasAny()&&i.banks.loadStatus()===`error`?10:i.rows().length>0?11:12)}},dependencies:[C,y,$,J,K,se$1,vM,_,qt,ge,ae,Wt,It,De,Q,we$1,ha$1,ea$1,na$1,sa$1,ia$1,ta$1,ca$1,aa$1,la$1,ua$1,fa$1,R,Bl,m$2,DM,rt$1],styles:[`.table-card[_ngcontent-%COMP%], .table-scroll[_ngcontent-%COMP%]{overflow:visible}.setting-table[_ngcontent-%COMP%]{width:100%}.setting-table[_ngcontent-%COMP%]   tr.mat-mdc-header-row[_ngcontent-%COMP%]:first-of-type   th[_ngcontent-%COMP%]:first-child{border-top-left-radius:var(--%NS%radius-md)}.setting-table[_ngcontent-%COMP%]   tr.mat-mdc-header-row[_ngcontent-%COMP%]:first-of-type   th[_ngcontent-%COMP%]:last-child{border-top-right-radius:var(--%NS%radius-md)}.setting-table[_ngcontent-%COMP%]   tr.setting-row[_ngcontent-%COMP%]:nth-child(4n+3), .setting-table[_ngcontent-%COMP%]   tr.setting-row[_ngcontent-%COMP%]:nth-child(4n+3) + .detail-row[_ngcontent-%COMP%]{background:var(--%NS%bg-light)}@media(max-width:1023px){.setting-table[_ngcontent-%COMP%]   th.mat-mdc-header-cell[_ngcontent-%COMP%], .setting-table[_ngcontent-%COMP%]   td.mat-mdc-cell[_ngcontent-%COMP%]{padding:0 var(--%NS%cell-padding-x-mobile)}.setting-table[_ngcontent-%COMP%]   th.mat-mdc-header-cell[_ngcontent-%COMP%]:first-child, .setting-table[_ngcontent-%COMP%]   td.mat-mdc-cell[_ngcontent-%COMP%]:first-child{padding-left:16px}.setting-table[_ngcontent-%COMP%]   th.mat-mdc-header-cell[_ngcontent-%COMP%]:last-child, .setting-table[_ngcontent-%COMP%]   td.mat-mdc-cell[_ngcontent-%COMP%]:last-child{padding-right:16px}}.name-cell[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%space-sm);font-weight:500}.name-cell.is-deleted[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]:first-child{color:var(--%NS%text-muted)}.actions-column[_ngcontent-%COMP%]{width:190px}@media(max-width:1023px){.actions-column[_ngcontent-%COMP%]{width:auto}}.action-buttons[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%space-xs);flex-wrap:wrap}.mat-column-note[_ngcontent-%COMP%]{width:200px}.mat-column-symbols[_ngcontent-%COMP%]{width:220px}.symbol-tags[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%space-xs)}`],changeDetection:1})};export{Se as BankSettingsComponent};