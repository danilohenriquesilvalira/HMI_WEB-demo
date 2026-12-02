import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-thUkKZhw.js";import{n as d,t as f}from"./poi-selection-frame-DDsMtKxh.js";var p=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  position: relative;

  --obc-poi-pointer-active: var(--overlay-element-active-color);
  --obc-poi-pointer-neutral: var(--overlay-element-neutral-color);
  --obc-poi-pointer-camera-selection-width: 64px;
  --obc-poi-pointer-camera-selection-height: 56px;
  width: 32px;
  height: 32px;
}

.wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.anchor-point {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0;
  height: 0;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.wrapper.point.state-regular {
  width: 32px;
  height: 32px;
  padding: 2px;
  gap: 8px;
}

.square-frame {
  position: absolute;
  pointer-events: none;
  z-index: 0;
  width: calc(
    var(--maneuvering-components-poi-button-touch-target, 48px) +
      var(--obc-poi-pointer-box-width-extra, 0px)
  );
  height: calc(
    var(--maneuvering-components-poi-button-touch-target, 48px) +
      var(--obc-poi-pointer-box-height-extra, 0px)
  );
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.square-frame .selection-frame {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.camera-selection-frame {
  display: flex;
  width: calc(
    var(--obc-poi-pointer-camera-selection-width) +
      var(--obc-poi-pointer-box-width-extra, 0px)
  );
  height: calc(
    var(--obc-poi-pointer-camera-selection-height) +
      var(--obc-poi-pointer-box-height-extra, 0px)
  );
  padding: 8px 0;
  justify-content: space-between;
  align-items: center;
}

.wrapper > .point,
.wrapper > .button,
.wrapper > .camera {
  z-index: 1;
  box-sizing: border-box;
}

.wrapper > .point.regular {
  border-radius: 100px;
  width: 4px;
  height: 4px;
  background: var(--obc-poi-pointer-neutral);
  box-shadow: 0 1px 2px 0 #000;
}

.wrapper > .point.active {
  width: calc(8px + var(--obc-poi-pointer-box-width-extra, 0px));
  height: calc(8px + var(--obc-poi-pointer-box-height-extra, 0px));
  border: 1px solid var(--obc-poi-pointer-active);
  border-radius: 11px;
}

.wrapper > .point.uncertain {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 100px;
  border: 1.5px dashed var(--obc-poi-pointer-neutral);
  filter: drop-shadow(0 1px 2px #000);
}

.wrapper > .button {
  width: calc(32px + var(--obc-poi-pointer-box-width-extra, 0px));
  height: calc(32px + var(--obc-poi-pointer-box-height-extra, 0px));
  border-radius: 6px;
}

.wrapper > .button.regular,
.wrapper > .button.active,
.wrapper > .button.selected {
  border: 1px solid var(--obc-poi-pointer-active);
  box-shadow: 0 1px 3px 0 #000;
}

.wrapper > .button.uncertain {
  border: 1px dashed var(--obc-poi-pointer-neutral);
  filter: drop-shadow(0 1px 2px #000);
}

.wrapper > .camera {
  width: calc(52px + var(--obc-poi-pointer-box-width-extra, 0px));
  height: calc(44px + var(--obc-poi-pointer-box-height-extra, 0px));
  border-radius: 2px;
  box-shadow: 0 1px 3px 0 #000;
}

.wrapper > .camera.regular {
  border: 1px solid
    color-mix(in srgb, var(--overlay-element-active-color) 50%, transparent);
}

.wrapper > .camera.active,
.wrapper > .camera.selected {
  border: 1px solid var(--obc-poi-pointer-active);
}

.wrapper > .camera.selected {
  border-radius: 2px;
  border: 1px solid var(--overlay-element-active-color);
}

.wrapper > .camera.uncertain {
  position: relative;
  border: none;
  box-shadow: none;
  filter: none;
}

.wrapper > .camera.uncertain::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px dashed var(--obc-poi-pointer-neutral);
  border-radius: 2px;
  pointer-events: none;
  filter: drop-shadow(0 1px 3px #000);
}
`,m=a({ObcPoiPointer:()=>k,ObcPoiPointerState:()=>g,ObcPoiPointerType:()=>h}),h=function(e){return e.Point=`point`,e.Button=`button`,e.Camera=`camera`,e}({}),g=function(e){return e.Regular=`regular`,e.Selected=`selected`,e.Active=`active`,e.Uncertain=`uncertain`,e}({}),_=64,v=56,y=_-28,b=v-28,x=11,S=32,C=S-28,w=48,T=52,E=44,D=14,O=.25,k=class extends n{constructor(...e){super(...e),this.type=`point`,this.state=`regular`,this.boxWidth=null,this.boxHeight=null,this.filteredBoxWidth=0,this.filteredBoxHeight=0,this.boxFilterTargetWidth=0,this.boxFilterTargetHeight=0,this.boxFilterInitialized=!1,this.lastFilterTimestampMs=0,this.boxFilterRaf=0,this.stepBoxFilter=e=>{if(this.boxFilterRaf=0,!this.isConnected||!this.boxFilterInitialized){this.lastFilterTimestampMs=0;return}let t=this.lastFilterTimestampMs>0?s((e-this.lastFilterTimestampMs)/1e3,1/120,.25):1/60;this.lastFilterTimestampMs=e;let n=1-Math.exp(-2*Math.PI*D*t),r=this.filteredBoxWidth,i=this.filteredBoxHeight;this.filteredBoxWidth=this.filterBoxValue(this.filteredBoxWidth,this.boxFilterTargetWidth,n),this.filteredBoxHeight=this.filterBoxValue(this.filteredBoxHeight,this.boxFilterTargetHeight,n);let a=Math.abs(this.boxFilterTargetWidth-this.filteredBoxWidth)<=O,o=Math.abs(this.boxFilterTargetHeight-this.filteredBoxHeight)<=O,c=a&&o;c&&(this.filteredBoxWidth=this.boxFilterTargetWidth,this.filteredBoxHeight=this.boxFilterTargetHeight);let l=Math.abs(this.filteredBoxWidth-r)>1e-6||Math.abs(this.filteredBoxHeight-i)>1e-6;this.applyPointerSize(),(l||c)&&this.requestUpdate(),c?this.lastFilterTimestampMs=0:this.boxFilterRaf=requestAnimationFrame(this.stepBoxFilter)}}get shouldUseBoxDimensions(){return this.type===`point`?this.state===`selected`:this.type===`button`||this.type===`camera`}get resolvedBoxWidth(){return!this.shouldUseBoxDimensions||this.boxWidth===null||this.boxWidth<0?null:this.boxWidth}get resolvedBoxHeight(){return!this.shouldUseBoxDimensions||this.boxHeight===null||this.boxHeight<0?null:this.boxHeight}get targetBoxWidth(){return this.resolvedBoxWidth??0}get targetBoxHeight(){return this.resolvedBoxHeight??0}filterBoxValue(e,t,n){let r=t-e;return Math.abs(r)<=O?e:e+r*n}applyPointerSize(){let e=S,t=S;this.type===`button`?(e=w+this.filteredBoxWidth,t=w+this.filteredBoxHeight):this.type===`camera`?(e=T+this.filteredBoxWidth,t=E+this.filteredBoxHeight):this.type===`point`&&this.state===`selected`&&(e=S,t=S),this.style.width=`${e}px`,this.style.height=`${t}px`}syncBoxFilterTargets(){if(this.boxFilterTargetWidth=this.targetBoxWidth,this.boxFilterTargetHeight=this.targetBoxHeight,!this.boxFilterInitialized)this.boxFilterInitialized=!0,this.filteredBoxWidth=this.boxFilterTargetWidth,this.filteredBoxHeight=this.boxFilterTargetHeight,this.applyPointerSize(),this.requestUpdate();else if(Math.abs(this.boxFilterTargetWidth-this.filteredBoxWidth)<=O&&Math.abs(this.boxFilterTargetHeight-this.filteredBoxHeight)<=O){let e=Math.abs(this.boxFilterTargetWidth-this.filteredBoxWidth)>1e-6||Math.abs(this.boxFilterTargetHeight-this.filteredBoxHeight)>1e-6;this.filteredBoxWidth=this.boxFilterTargetWidth,this.filteredBoxHeight=this.boxFilterTargetHeight,this.applyPointerSize(),this.boxFilterRaf&&=(cancelAnimationFrame(this.boxFilterRaf),0),this.lastFilterTimestampMs=0,e&&this.requestUpdate()}else this.boxFilterRaf||=(this.lastFilterTimestampMs=0,requestAnimationFrame(this.stepBoxFilter))}disconnectedCallback(){super.disconnectedCallback(),this.boxFilterRaf&&=(cancelAnimationFrame(this.boxFilterRaf),0),this.lastFilterTimestampMs=0}get wrapperStyle(){if(this.type===`point`&&this.state===`selected`)return null;let e=this.filteredBoxWidth>0?this.filteredBoxWidth:null,t=this.filteredBoxHeight>0?this.filteredBoxHeight:null,n=[];return e!==null&&n.push(`--obc-poi-pointer-box-width-extra: ${e}px;`),t!==null&&n.push(`--obc-poi-pointer-box-height-extra: ${t}px;`),n.length===0?null:n.join(` `)}renderSquareSelectionFrame(){if(this.state!==`selected`||this.type!==`point`&&this.type!==`button`)return i;let t=this.type===`point`,n=this.type===`button`,r=this.filteredBoxWidth>0||this.filteredBoxHeight>0,a=t||n&&r,o=t?d.Indicator:d.Button,s=t?C+this.filteredBoxWidth:x+this.filteredBoxWidth,c=t?C+this.filteredBoxHeight:x+this.filteredBoxHeight;return e`
      <div class="square-frame" aria-hidden="true">
        <obc-poi-selection-frame
          class="selection-frame"
          .type=${o}
          .state=${f.Regular}
          .customMode=${a}
          .boxWidth=${a?s:null}
          .boxHeight=${a?c:null}
        ></obc-poi-selection-frame>
      </div>
    `}renderCameraSelectionFrame(){return this.type!==`camera`||this.state!==`selected`?i:e`
      <div class="square-frame camera-selection-frame" aria-hidden="true">
        <obc-poi-selection-frame
          class="selection-frame"
          .type=${d.Button}
          .state=${f.Regular}
          .customMode=${!0}
          .boxWidth=${y+this.filteredBoxWidth}
          .boxHeight=${b+this.filteredBoxHeight}
        ></obc-poi-selection-frame>
      </div>
    `}renderPoint(){return this.type!==`point`||this.state===`selected`?i:e`
      <div
        class=${t({point:!0,regular:this.state===`regular`,active:this.state===`active`,uncertain:this.state===`uncertain`})}
      ></div>
    `}renderButton(){return this.type===`button`?e`
      <div
        class=${t({button:!0,regular:this.state===`regular`,active:this.state===`active`,selected:this.state===`selected`,uncertain:this.state===`uncertain`})}
      ></div>
    `:i}renderCamera(){return this.type===`camera`?e`
      <div
        class=${t({camera:!0,regular:this.state===`regular`,active:this.state===`active`,selected:this.state===`selected`,uncertain:this.state===`uncertain`})}
      ></div>
    `:i}render(){return e`
      <div
        class=${t({wrapper:!0,point:this.type===`point`,button:this.type===`button`,camera:this.type===`camera`,[`state-${this.state}`]:!0})}
        style=${this.wrapperStyle??i}
      >
        ${this.renderSquareSelectionFrame()}
        ${this.renderCameraSelectionFrame()} ${this.renderPoint()}
        ${this.renderButton()} ${this.renderCamera()}
        <div class="anchor-point" aria-hidden="true"></div>
      </div>
    `}updated(e){this.syncBoxFilterTargets()}static{this.styles=c(p)}};l([r({type:String})],k.prototype,`type`,void 0),l([r({type:String})],k.prototype,`state`,void 0),l([r({type:Number,attribute:`box-width`})],k.prototype,`boxWidth`,void 0),l([r({type:Number,attribute:`box-height`})],k.prototype,`boxHeight`,void 0),k=l([o(`obc-poi-pointer`)],k);export{h as n,m as r,g as t};