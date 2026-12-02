import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,gr as o,ii as s,ni as c,ri as l,ti as u}from"./index-thUkKZhw.js";import{n as d}from"./arrow-BoqRjzub.js";import{i as f,n as p,r as m}from"./poi-button-CZsJl3CD.js";import{n as h}from"./poi-graphic-line-w4oUJifa.js";import"./poi-line-eRrBm9xg.js";import{n as g,t as _}from"./poi-pointer-CmFpyLSz.js";import{t as v}from"./style-map-k9v6hQcD.js";var y=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: inline-block;
  position: absolute;
  left: 0;
  top: 0;
  transform: translateX(var(--obc-poi-x, 0px)) translateY(var(--obc-poi-y, 0px));
}

.wrapper {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  transform: translateX(var(--obc-poi-target-top-offset-x, 0px));
  transition: transform var(--obc-poi-position-transition-duration, 0.1s)
    ease-out;
}

.wrapper.no-motion {
  transition: none;
}

.poi-button,
::slotted([slot="button"]) {
  z-index: 1;
  transform: translateY(
    calc(var(--obc-poi-button-y, 0px) + var(--obc-poi-button-projection-y, 0px))
  );
  transition: transform var(--obc-poi-position-transition-duration, 0.1s)
    ease-out;
}

.wrapper.no-motion .poi-button,
.wrapper.no-motion ::slotted([slot="button"]) {
  transition: none;
}

.line {
  position: absolute;
  left: 50%;
  top: 100%;
  transform: translateX(-50%) translateY(var(--obc-poi-line-projection-y, 0px));
  z-index: 0;
  opacity: var(--obc-poi-moving-line-opacity, 1);
  transition:
    transform var(--obc-poi-position-transition-duration, 0.1s) ease-out,
    opacity 0.1s ease-out;
}

.pointer {
  position: absolute;
  left: 50%;
  top: 100%;
  pointer-events: none;
  transform: translate(
    calc(-50% + var(--obc-poi-pointer-x, 0px)),
    calc(var(--obc-poi-pointer-y, 0px) - 50%)
  );
  z-index: 0;
  opacity: var(--obc-poi-moving-pointer-opacity, 1);
  transition:
    transform
      var(
        --obc-poi-forced-target-transition-duration,
        var(--obc-poi-position-transition-duration, 0.1s)
      )
      ease-out,
    opacity 0.1s ease-out;
}

.wrapper.no-motion .pointer {
  transition: none;
}

.target-anchor {
  position: absolute;
  left: 50%;
  top: 100%;
  width: 0;
  height: 0;
  pointer-events: none;
  transform: translate(
    var(--obc-poi-pointer-x, 0px),
    var(--obc-poi-pointer-y, 0px)
  );
  transition: transform
    var(
      --obc-poi-forced-target-transition-duration,
      var(--obc-poi-position-transition-duration, 0.1s)
    )
    ease-out;
}

.wrapper.no-motion .target-anchor {
  transition: none;
}

.line-graphic {
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
  z-index: 0;
  opacity: var(--obc-poi-moving-line-opacity, 1);
  transition:
    transform
      var(
        --obc-poi-line-transform-transition-duration,
        var(--obc-poi-position-transition-duration, 0.1s)
      )
      ease-out,
    opacity 0.1s ease-out;
}

.wrapper.type-outside .line {
  display: none;
}

.wrapper.type-outside .target-anchor {
  display: none;
}

.wrapper.type-outside .line-graphic {
  display: none;
}

.outside-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translateX(calc(-50% + var(--obc-poi-outside-arrow-x, 0px)))
    translateY(calc(-50% + var(--obc-poi-outside-arrow-y, 0px)))
    rotate(var(--obc-poi-outside-arrow-angle, 0deg));
  z-index: 2;
  opacity: var(--obc-poi-moving-outside-arrow-opacity, 1);
  transition:
    transform var(--obc-poi-position-transition-duration, 0.1s) ease-out,
    opacity 0.1s ease-out;
}

.wrapper.no-motion .outside-arrow {
  transition: none;
}
`,b=a({DEFAULT_LINE_LENGTH_PX:()=>192,ObcPoi:()=>k,ObcPoiState:()=>E,ObcPoiType:()=>w,ObcPoiValue:()=>T,POI_ATTR:()=>S,PoiDataVisualRectPreference:()=>x,isPoi:()=>C}),x=function(e){return e.Largest=`largest`,e.Group=`group`,e.Anchor=`anchor`,e.Size=`size`,e}({}),S=`data-poi-target`;function C(e){return e.hasAttribute(S)}var w=function(e){return e.Line=`line`,e.Offset=`offset`,e.Point=`point`,e.Outside=`outside`,e}({}),T=function(e){return e.Unchecked=`unchecked`,e.Checked=`checked`,e.Activated=`activated`,e.Overlapped=`overlapped`,e}({}),E=function(e){return e.Enabled=`enabled`,e.Caution=`caution`,e.Warning=`warning`,e.Alarm=`alarm`,e}({}),D=32,O=12,k=class extends n{constructor(...e){super(...e),this.type=`line`,this.value=`unchecked`,this.state=`enabled`,this.selected=!1,this.buttonType=m.Button,this.overlapOpaque=!1,this.data=[],this.hasHeader=!1,this.headerContent=``,this.hasPointer=!1,this.pointerType=null,this.pointerState=null,this.relativeDirection=0,this.x=0,this.y=192,this.buttonY=0,this.fixedTarget=!1,this.buttonOffsetX=0,this.targetOffsetX=0,this.boxWidth=null,this.boxHeight=null,this.outsideAngle=315,this.animatePosition=!1,this.slottedButton=null}updatePosition(){this.style.removeProperty(`top`),this.fixedTarget?(this.style.removeProperty(`--obc-poi-button-y`),Number.isFinite(this.resolvedButtonY)?this.style.setProperty(`--obc-poi-y`,`${this.resolvedButtonY-this.resolvedTargetY}px`):this.style.removeProperty(`--obc-poi-y`)):Number.isFinite(this.resolvedButtonY)?(this.style.setProperty(`--obc-poi-y`,`${this.resolvedButtonY}px`),this.style.setProperty(`--obc-poi-button-y`,`0px`)):(this.style.removeProperty(`--obc-poi-y`),this.style.removeProperty(`--obc-poi-button-y`))}get isCheckedLike(){return this.value===`checked`||this.value===`activated`}get buttonVisualState(){switch(this.value){case`unchecked`:return f.Unchecked;case`checked`:return f.Checked;case`activated`:return f.Activated;case`overlapped`:return f.Overlapped;default:return f.Unchecked}}get buttonState(){switch(this.state){case`caution`:return p.Caution;case`warning`:return p.Warning;case`alarm`:return p.Alarm;default:return p.Enabled}}get lineStyle(){return this.state===`alarm`?h.Alarm:this.state===`warning`?h.Warning:this.state===`caution`?h.Caution:this.selected?h.Selected:h.Regular}get pointerSelected(){return this.isCheckedLike}get resolvedTargetY(){return Number.isFinite(this.y)?this.y:0}get resolvedButtonY(){return typeof this.buttonY==`number`&&Number.isFinite(this.buttonY)?this.buttonY:0}get buttonProjectionY(){let e=getComputedStyle(this).getPropertyValue(`--obc-poi-button-projection-y`),t=Number.parseFloat(e);return Number.isFinite(t)?t:0}get targetProjectionY(){let e=getComputedStyle(this).getPropertyValue(`--obc-poi-target-projection-y`),t=Number.parseFloat(e);return Number.isFinite(t)?t:0}get lineOffset(){if(this.type===`point`||this.type===`outside`)return 0;let e=(Number.isFinite(this.targetOffsetX)?this.targetOffsetX:0)-(Number.isFinite(this.buttonOffsetX)?this.buttonOffsetX:0);return Number.isFinite(e)?e:0}get hasInlinePointer(){return this.isCheckedLike&&this.type!==`outside`?!0:this.hasPointer?this.type===`line`||this.type===`offset`||this.type===`point`:!1}get resolvedPointerType(){return this.isCheckedLike||this.state===`enabled`?g.Point:this.pointerType??g.Point}get resolvedPointerState(){return this.isCheckedLike&&this.type!==`outside`?_.Selected:this.pointerState?this.pointerState:_.Regular}get pointerBoxWidthExtra(){if(this.boxWidth===null)return null;let e=Number(this.boxWidth);return Number.isFinite(e)?Math.max(0,e-D):null}get pointerBoxHeightExtra(){if(this.boxHeight===null)return null;let e=Number(this.boxHeight);return Number.isFinite(e)?Math.max(0,e-D):null}renderLine(){if(this.type===`outside`||this.type===`point`&&(this.isCheckedLike||this.state===`alarm`))return i;let t=this.type===`point`?0:Math.max(0,Math.abs(this.targetAnchorY+this.targetProjectionY-this.buttonProjectionY));return e`
      <obc-poi-line
        class="line"
        style="--obc-poi-line-projection-y: ${this.buttonProjectionY}px;"
        .poiStyle=${this.lineStyle}
        .height=${t}
        .offset=${this.lineOffset}
        .hasPointer=${!1}
        .animatePosition=${this.animatePosition}
      ></obc-poi-line>
    `}renderInlinePointer(){return this.hasInlinePointer?e`
      <obc-poi-pointer
        class="pointer"
        style="--obc-poi-pointer-x: ${this.lineOffset}px; --obc-poi-pointer-y: ${this.targetAnchorY+this.targetProjectionY}px;"
        .type=${this.resolvedPointerType}
        .state=${this.resolvedPointerState}
        .boxWidth=${this.pointerBoxWidthExtra}
        .boxHeight=${this.pointerBoxHeightExtra}
      ></obc-poi-pointer>
    `:i}renderOutsideArrow(){if(this.type!==`outside`||!this.hasPointer)return i;let t=this.buttonType===m.Enhanced?64:48,n=t/Math.SQRT2,r=-t/2,a=o(this.outsideAngle),s=Math.cos(a)*n,c=r+Math.sin(a)*n,l=this.pointerSelected?`checked`:`unchecked`;return e`<div
      class="outside-arrow"
      style="--obc-poi-outside-arrow-x: ${s}px; --obc-poi-outside-arrow-y: ${c}px; --obc-poi-outside-arrow-angle: ${this.outsideAngle}deg;"
    >
      ${d(l)}
    </div>`}get targetAnchorY(){let e=this.resolvedTargetY-this.resolvedButtonY;return this.type===`point`?Math.max(O,e):e}handleButtonSlotChange(e){if(e.target!==e.currentTarget)return;let t=e.currentTarget.assignedElements({flatten:!1});this.slottedButton=t.length>0?t[0]:null,this.syncSlottedButtonProps()}syncSlottedButtonProps(){let e=this.slottedButton;if(!e)return;let t=e;t.layout=`inline`,t.relativeDirection=this.relativeDirection,t.selected=this.selected,t.hasHeader=this.hasHeader,t.headerContent=this.headerContent,t.state=this.buttonState,t.value=this.buttonVisualState,t.overlapOpaque=this.overlapOpaque,t.type=this.buttonType,t.data=this.data}renderPoiButton(){return e`
      <slot name="button" @slotchange=${this.handleButtonSlotChange}>
        <obc-poi-button
          layout="inline"
          class="poi-button"
          .relativeDirection=${this.relativeDirection}
          .selected=${this.selected}
          .hasHeader=${this.hasHeader}
          .headerContent=${this.headerContent}
          .state=${this.buttonState}
          .value=${this.buttonVisualState}
          .overlapOpaque=${this.overlapOpaque}
          .type=${this.buttonType}
          .data=${this.data}
        >
          <slot></slot>
          <slot name="header" slot="header"></slot>
        </obc-poi-button>
      </slot>
    `}refreshProjectionLayout(e=0){this.requestUpdate()}render(){let n={wrapper:!0,[`type-${this.type}`]:!0,[`button-${this.buttonType}`]:!0,[`value-${this.value}`]:!0,[`state-${this.state}`]:!0,"has-data":this.data.length>0,"no-motion":!this.animatePosition},r=this.buttonOffsetX===0?{}:{"--obc-poi-target-top-offset-x":`${this.buttonOffsetX}px`};return e`
      <div class=${t(n)} style=${v(r)}>
        ${this.renderPoiButton()} ${this.renderLine()}
        ${this.renderInlinePointer()} ${this.renderOutsideArrow()}
      </div>
    `}updated(e){super.updated(e),e.has(`x`)&&(this.style.removeProperty(`left`),this.style.setProperty(`--obc-poi-x`,`${this.x}px`)),(e.has(`buttonY`)||e.has(`y`)||e.has(`fixedTarget`))&&this.updatePosition(),this.syncSlottedButtonProps()}static{this.styles=c(y)}};l([r({type:String})],k.prototype,`type`,void 0),l([r({type:String})],k.prototype,`value`,void 0),l([r({type:String})],k.prototype,`state`,void 0),l([r({type:Boolean})],k.prototype,`selected`,void 0),l([r({type:String})],k.prototype,`buttonType`,void 0),l([r({type:Boolean,attribute:`overlap-opaque`})],k.prototype,`overlapOpaque`,void 0),l([r({type:Array,attribute:!1})],k.prototype,`data`,void 0),l([r({type:Boolean,attribute:`has-header`})],k.prototype,`hasHeader`,void 0),l([r({type:String,attribute:`header-content`})],k.prototype,`headerContent`,void 0),l([r({type:Boolean})],k.prototype,`hasPointer`,void 0),l([r({type:String,attribute:`pointer-type`})],k.prototype,`pointerType`,void 0),l([r({type:String,attribute:`pointer-state`})],k.prototype,`pointerState`,void 0),l([r({type:Number})],k.prototype,`relativeDirection`,void 0),l([r({type:Number})],k.prototype,`x`,void 0),l([r({type:Number})],k.prototype,`y`,void 0),l([r({type:Number,attribute:`button-y`})],k.prototype,`buttonY`,void 0),l([r({type:Boolean,attribute:`fixed-target`})],k.prototype,`fixedTarget`,void 0),l([r({type:Number,attribute:`button-offset-x`})],k.prototype,`buttonOffsetX`,void 0),l([r({type:Number,attribute:`target-offset-x`})],k.prototype,`targetOffsetX`,void 0),l([r({type:Number,attribute:`box-width`})],k.prototype,`boxWidth`,void 0),l([r({type:Number,attribute:`box-height`})],k.prototype,`boxHeight`,void 0),l([r({type:Number,attribute:`outside-angle`})],k.prototype,`outsideAngle`,void 0),l([r({type:Boolean,attribute:`animate-position`})],k.prototype,`animatePosition`,void 0),k=l([s(`obc-poi`)],k);export{x as a,S as i,w as n,C as o,T as r,b as s,E as t};