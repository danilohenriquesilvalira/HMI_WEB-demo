import{$r as e,Xr as t,Yr as n,Zr as r,ai as i,ii as a,ni as o,ri as s,ti as c}from"./index-thUkKZhw.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-flex;
  width: 31px;
  height: 31px;
  flex-shrink: 0;
  line-height: 0;
  pointer-events: none;
  --obc-poi-selection-frame-corner-size: 8px;
  --obc-poi-selection-frame-corner-stroke: 1.5px;
  --obc-poi-selection-frame-corner-radius: 3.5px;
  --obc-poi-selection-frame-stroke-color: var(--overlay-element-active-color);
}

.frame.type-indicator.state-regular,
.frame.type-indicator.state-flat {
  width: 31px;
  height: 31px;
}

.frame.type-button {
  width: 39px;
  height: 39px;
}

.frame.type-enhanced {
  width: 55px;
  height: 55px;
  --obc-poi-selection-frame-corner-size: 9px;
}

.frame.type-indicator.state-alert {
  width: 35px;
  height: 35px;
}

.frame.type-indicator,
.frame.type-button.state-flat {
  --obc-poi-selection-frame-corner-size: 7px;
}

.frame.type-button.state-flat {
  width: 31px;
  height: 31px;
}

.frame.type-button.state-alert {
  width: 43px;
  height: 43px;
}

.frame.type-enhanced.state-flat {
  width: 43px;
  height: 43px;
  --obc-poi-selection-frame-corner-size: 8px;
}

.frame.type-enhanced.state-alert {
  width: 59px;
  height: 59px;
  --obc-poi-selection-frame-corner-size: 10px;
}

.frame.state-none .corner-frame {
  display: none;
}

.frame {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.frame.custom-mode {
  display: flex;
  align-items: center;
  justify-content: center;
}

.frame.custom-mode .corner-frame {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
}

.corner-frame {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
}

.corner {
  position: absolute;
  width: var(--obc-poi-selection-frame-corner-size, 8px);
  height: var(--obc-poi-selection-frame-corner-size, 8px);
  box-sizing: border-box;
  border: 0 solid var(--obc-poi-selection-frame-stroke-color);
  border-width: 0;
  filter: drop-shadow(0 1px 2px var(--shadow-flat-color));
}

.frame.custom-mode .corner {
  top: 0;
  right: auto;
  bottom: auto;
  left: 0;
  will-change: transform;
  transition: transform
    var(--obc-poi-selection-frame-corner-motion-duration, 72ms) linear;
}

@media (prefers-reduced-motion: reduce) {
  .frame.custom-mode .corner {
    transition: none;
  }
}

.corner.tl {
  top: 0;
  left: 0;
  border-top-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-left-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-top-left-radius: var(--obc-poi-selection-frame-corner-radius, 3.5px);
}

.corner.tr {
  top: 0;
  right: 0;
  border-top-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-right-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-top-right-radius: var(--obc-poi-selection-frame-corner-radius, 3.5px);
}

.corner.bl {
  bottom: 0;
  left: 0;
  border-bottom-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-left-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-bottom-left-radius: var(
    --obc-poi-selection-frame-corner-radius,
    3.5px
  );
}

.corner.br {
  right: 0;
  bottom: 0;
  border-right-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-bottom-width: var(--obc-poi-selection-frame-corner-stroke, 1.5px);
  border-bottom-right-radius: var(
    --obc-poi-selection-frame-corner-radius,
    3.5px
  );
}

.frame.custom-mode .corner.tl {
  transform: translate3d(
    calc(var(--obc-poi-selection-frame-custom-width, 31px) / -2),
    calc(var(--obc-poi-selection-frame-custom-height, 31px) / -2),
    0
  );
}

.frame.custom-mode .corner.tr {
  transform: translate3d(
    calc(
      var(--obc-poi-selection-frame-custom-width, 31px) / 2 -
        var(--obc-poi-selection-frame-corner-size, 8px)
    ),
    calc(var(--obc-poi-selection-frame-custom-height, 31px) / -2),
    0
  );
}

.frame.custom-mode .corner.bl {
  transform: translate3d(
    calc(var(--obc-poi-selection-frame-custom-width, 31px) / -2),
    calc(
      var(--obc-poi-selection-frame-custom-height, 31px) / 2 -
        var(--obc-poi-selection-frame-corner-size, 8px)
    ),
    0
  );
}

.frame.custom-mode .corner.br {
  transform: translate3d(
    calc(
      var(--obc-poi-selection-frame-custom-width, 31px) / 2 -
        var(--obc-poi-selection-frame-corner-size, 8px)
    ),
    calc(
      var(--obc-poi-selection-frame-custom-height, 31px) / 2 -
        var(--obc-poi-selection-frame-corner-size, 8px)
    ),
    0
  );
}
`,u=i({OBC_POI_SELECTION_FRAME_MIN_CUSTOM_SIZE_PX:()=>28,ObcPoiSelectionFrame:()=>p,ObcPoiSelectionFrameState:()=>f,ObcPoiSelectionFrameType:()=>d}),d=function(e){return e.Indicator=`indicator`,e.Button=`button`,e.Enhanced=`enhanced`,e}({}),f=function(e){return e.Regular=`regular`,e.Alert=`alert`,e.None=`none`,e.Flat=`flat`,e}({}),p=class extends t{constructor(...e){super(...e),this.type=`indicator`,this.state=`regular`,this.customMode=!1,this.boxWidth=null,this.boxHeight=null}applyHostSize(){let e;e=this.type===`button`?this.state===`flat`?31:this.state===`alert`?43:39:this.type===`enhanced`?this.state===`flat`?43:this.state===`alert`?59:55:this.state===`alert`?35:31,this.style.width=`${e}px`,this.style.height=`${e}px`}updated(e){(e.has(`type`)||e.has(`state`))&&this.applyHostSize()}connectedCallback(){super.connectedCallback(),this.applyHostSize()}get resolvedCustomBoxWidthPx(){let e=Number(this.boxWidth);return 28+(Number.isFinite(e)&&e>=0?e:0)}get resolvedCustomBoxHeightPx(){let e=Number(this.boxHeight);return 28+(Number.isFinite(e)&&e>=0?e:0)}get resolvedCustomVisualWidthPx(){return this.resolvedCustomBoxWidthPx}get resolvedCustomVisualHeightPx(){return this.resolvedCustomBoxHeightPx}renderCorner(t){return e` <span class="corner ${t}"></span> `}renderFrame(){if(this.state===`none`)return r;let t=this.customMode?`--obc-poi-selection-frame-custom-width: ${this.resolvedCustomVisualWidthPx}px; --obc-poi-selection-frame-custom-height: ${this.resolvedCustomVisualHeightPx}px;`:``,n=this.customMode?`corner-frame custom-frame`:`corner-frame`;return e`
      <span class="corner-frame" part=${n} style=${t}>
        ${this.renderCorner(`tl`)}
        ${this.renderCorner(`tr`)}
        ${this.renderCorner(`bl`)}
        ${this.renderCorner(`br`)}
      </span>
    `}render(){return e`<span
      class="frame type-${this.type} state-${this.state}${this.customMode?` custom-mode`:``}"
      part="frame"
      aria-hidden="true"
      >${this.renderFrame()}</span
    >`}static{this.styles=o(l)}};s([n({type:String})],p.prototype,`type`,void 0),s([n({type:String})],p.prototype,`state`,void 0),s([n({type:Boolean})],p.prototype,`customMode`,void 0),s([n({type:Number,attribute:`box-width`})],p.prototype,`boxWidth`,void 0),s([n({type:Number,attribute:`box-height`})],p.prototype,`boxHeight`,void 0),p=s([a(`obc-poi-selection-frame`)],p);export{d as n,u as r,f as t};