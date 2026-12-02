import{$r as e,Sr as t,Tr as n,Xr as r,Yr as i,ii as a,mr as o,ni as s,qr as c,ri as l,ti as u}from"./index-thUkKZhw.js";import{t as d}from"./style-map-k9v6hQcD.js";var f=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 48px;

  color: var(--element-neutral-color);
}

:host([hugcontainer]) {
  margin-left: -12px;
  margin-right: -12px;
}

.wrapper {
  flex: 1;
  height: 48px;
  position: relative;
  cursor: pointer;
  margin-left: -36px;
  margin-right: -36px;
}

.wrapper.disabled {
    cursor: not-allowed;
    pointer-events: none;
  }

.wrapper.disabled .track::after {
    background: var(--flat-disabled-background-color);
  }

.wrapper.disabled.enhanced .track {
    background: var(--indent-disabled-background-color);
    border-color: var(--indent-disabled-border-color);
  }

.wrapper.disabled.enhanced .track::after {
    background: var(--indent-disabled-background-color);
  }

.wrapper.disabled .interactive-track {
    background: var(--selected-disabled-background-color);
    border-color: var(--selected-disabled-border-color);
  }

.wrapper.disabled .thumb {
    cursor: not-allowed;
    background: var(--selected-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
  }

.wrapper.disabled.enhanced .thumb {
    cursor: not-allowed;
    border-color: var(--selected-disabled-border-color);
    background: var(--container-background-color);
  }

.wrapper.disabled input::-webkit-slider-thumb {
    cursor: not-allowed;
    pointer-events: none;
  }

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-align: right;
  padding-left: 8px;
  padding-right: 8px;
  white-space: nowrap;
  user-select: none;
  box-sizing: content-box;
}

.label.disabled {
    color: var(--on-normal-disabled-color);
  }

.dragging {
  cursor: grabbing;
}

.slider {
  position: absolute;
  -webkit-appearance: none;
  appearance: none;
  height: 48px;
  margin: 0;
  padding: 0;
  background: none;
}

.slider.min {
  left: 0;
  right: 48px;
}

.slider.max {
  right: 0;
  left: 48px;
}

.slider::-webkit-slider-container {
  position: absolute;
  margin: auto 0;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
}

.no-input :is(.slider::-webkit-slider-container) {
    cursor: default;
  }

.slider::-moz-range-track {
  position: absolute;
  margin: auto 0;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  border-radius: 6px;
  cursor: pointer;
  background: transparent;
  border: none;
}

.no-input :is(.slider::-moz-range-track) {
    cursor: default;
  }

.track {
  position: absolute;
  -webkit-appearance: none;
  appearance: none;
  margin: auto 0;
  padding: 0;
  top: 0;
  bottom: 0;
  left: 36px;
  right: 36px;
  height: 4px;
  border-radius: 6px;
  background: var(--border-outline-color);
}

.track::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    background: var(--flat-enabled-background-color);
    border-radius: 6px;
  }

.enhanced .track {
  height: 32px;
  background: var(--indent-enabled-background-color);
  border: 1px solid var(--indent-enabled-border-color);
}

.normal .track:has(~ input:hover)::after {
  background: var(--flat-hover-background-color);
}

.enhanced .track:has(~ input:hover)::after {
  background-color: var(--indent-hover-background-color);
  border-color: var(--indent-hover-border-color);
}

.normal .track:has(~ input:active)::after {
  background: var(--flat-pressed-background-color);
}

.enhanced .track:has(~ input:active)::after {
  background-color: var(--indent-pressed-background-color);
  border-color: var(--indent-pressed-border-color);
}

.interactive-track {
  position: absolute;
  left: calc(var(--_low-ratio, 0) * (100% - 96px) + 48px);
  top: 0;
  bottom: 0;
  height: 4px;
  border-radius: 6px;
  right: calc((1 - var(--_high-ratio, 0)) * (100% - 96px) + 48px);

  margin-top: auto;
  margin-bottom: auto;
  background: var(--selected-enabled-background-color);
  border-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  pointer-events: none;
}

.enhanced .interactive-track {
  height: 32px;
  left: calc(var(--_low-ratio, 0) * (100% - 96px) + 36px);
  right: calc((1 - var(--_high-ratio, 0)) * (100% - 96px) + 36px);
}

input:hover ~ .interactive-track {
  background: var(--selected-hover-background-color);
  border-color: var(--selected-hover-background-color);
}

input:active ~ .interactive-track {
  background: var(--selected-pressed-background-color);
  border-color: var(--selected-pressed-background-color);
}

input {
  pointer-events: none;
}

input::-webkit-slider-thumb {
  pointer-events: auto;
}

input::-moz-range-thumb {
  pointer-events: auto;
}

/** slider thumb */
input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
  padding: 0;
  width: 48px;
  height: 48px;
  background: transparent;
  cursor: grab;
}

input::-moz-range-thumb {
  appearance: none;
  margin: 0;
  padding: 0;
  width: 48px;
  height: 48px;
  background: transparent;
  border: none;
  cursor: grab;
}

.no-input input::-webkit-slider-thumb {
  cursor: default;
}

.no-input input::-moz-range-thumb {
  cursor: default;
}

input:active::-webkit-slider-thumb {
  cursor: grabbing;
}

input:active::-moz-range-thumb {
  cursor: grabbing;
}

.mouseDown input::-webkit-slider-thumb {
  cursor: pointer;
}

.mouseDown input::-moz-range-thumb {
  cursor: pointer;
}

.dragging input::-webkit-slider-thumb {
  cursor: grabbing;
}

.dragging input::-moz-range-thumb {
  cursor: grabbing;
}

.no-input input:active::-webkit-slider-thumb {
  cursor: default;
}

.no-input input:active::-moz-range-thumb {
  cursor: default;
}

.thumb {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 6px;
  border-width: 2px;
  height: 28px;
  width: 12px;
  margin: auto 0;
  border-style: solid;
  border-color: var(--container-background-color);
  background: var(--selected-enabled-background-color);
  pointer-events: none;
}

.thumb.min {
  right: calc(100% - var(--_low-ratio, 0) * (100% - 96px) - 48px);
}

.thumb.max {
  left: calc(var(--_high-ratio, 0) * (100% - 96px) + 48px);
}

.no-input .thumb {
  height: 12px;
  width: 12px;
}

.enhanced .thumb {
  border-width: 4px;
  height: 32px;
  border-color: var(--selected-enabled-background-color);
  background: var(--container-background-color);
}

input:hover ~ .thumb {
  background: var(--selected-hover-background-color);
}

.enhanced input:hover ~ .thumb {
  border-color: var(--selected-hover-background-color);
  background: var(--container-background-color);
}

input:active ~ .thumb {
  background: var(--selected-pressed-background-color);
}

.enhanced input:active ~ .thumb {
  border-color: var(--selected-pressed-background-color);
  background: var(--container-background-color);
}
`,p=function(e){return e.Normal=`normal`,e.Enhanced=`enhanced`,e.NoInput=`no-input`,e}({}),m=class extends r{constructor(...e){super(...e),this.low=0,this.high=100,this.min=0,this.max=100,this.stepClick=10,this.variant=`normal`,this.allowSeeking=!1,this.disabled=!1,this.seekingSpeed=1/3,this.labelUnit=``,this.labelDecimals=0,this.labelWidth=`60px`,this.showLeftReadout=!0,this.showRightReadout=!0,this.hugContainer=!1,this.animationFrame=null,this.isMouseDown=!1,this.targetValue=0,this.isDragging=!1,this.isTargetingLow=!1,this.animationStartTime=null,this.animationStartValue=0,this.THUMB_WIDTH=48,this.THUMB_VISIBLE_WIDTH=12,this.onWindowMouseMove=e=>{this.onMouseMove(e)},this.onWindowMouseUp=()=>{this.onMouseUp()}}get lowRatio(){return this.computeRatio(this.low)}get highRatio(){return this.computeRatio(this.high)}computeRatio(e){let t=this.max-this.min;if(!Number.isFinite(t)||t<=0)return 0;let n=(e-this.min)/t;return Number.isFinite(n)?o(n,0,1):0}onInput(){let e=parseFloat(this.minInput.value),t=parseFloat(this.maxInput.value);e>this.high&&(e=this.high,this.minInput.value=this.high.toString()),t<this.low&&(t=this.low,this.maxInput.value=this.low.toString()),this.low=e,this.high=t,this.dispatchEvent(new CustomEvent(`value`,{detail:{low:this.low,high:this.high}}))}fireChangeEvent(){this.dispatchEvent(new CustomEvent(`change`,{detail:{low:this.low,high:this.high}}))}lowClickValue(e){let t=this.minInput.getBoundingClientRect(),n=t.left+this.THUMB_WIDTH-this.THUMB_VISIBLE_WIDTH/2,r=t.width-this.THUMB_WIDTH,i=(e.clientX-n)/r;return this.min+(this.max-this.min)*i}highClickValue(e){let t=this.maxInput.getBoundingClientRect(),n=t.left+this.THUMB_VISIBLE_WIDTH/2,r=t.width-this.THUMB_WIDTH,i=(e.clientX-n)/r;return this.min+(this.max-this.min)*i}thumbRange(){let e=this.minInput.getBoundingClientRect();return(this.max-this.min)*(this.THUMB_WIDTH/e.width)}isClickingMinThumb(e){let t=this.lowClickValue(e);return t>this.low?!1:t>=this.low-this.thumbRange()}isClickingMaxThumb(e){let t=this.highClickValue(e);return t<this.high?!1:t<=this.high+this.thumbRange()}isClickingLowTrack(e){return this.lowClickValue(e)<=this.low-this.thumbRange()/2}isClickingHighTrack(e){return this.highClickValue(e)>=this.high+this.thumbRange()/2}isClosestToLowThumb(e){let t=this.lowClickValue(e),n=this.highClickValue(e);return Math.abs(t-this.low)<=Math.abs(n-this.high)}onMouseDown(e){this.variant===`no-input`||this.disabled||(this.isClickingMinThumb(e)?(this.isTargetingLow=!0,this.isDragging=!0):this.isClickingMaxThumb(e)?(this.isTargetingLow=!1,this.isDragging=!0):this.isClickingLowTrack(e)?(this.isTargetingLow=!0,this.isDragging=!1):this.isClickingHighTrack(e)?(this.isTargetingLow=!1,this.isDragging=!1):this.isClosestToLowThumb(e)?(this.isTargetingLow=!0,this.isDragging=!1):(this.isTargetingLow=!1,this.isDragging=!1),this.isMouseDown=!0,this.updateTargetValue(e),e.preventDefault(),window.addEventListener(`mousemove`,this.onWindowMouseMove),window.addEventListener(`mouseup`,this.onWindowMouseUp),this.startAnimation())}onMouseMove(e){this.isMouseDown&&this.updateTargetValue(e)}onMouseUp(){this.isMouseDown=!1,this.isDragging=!1,window.removeEventListener(`mousemove`,this.onWindowMouseMove),window.removeEventListener(`mouseup`,this.onWindowMouseUp),this.stopAnimation(),this.fireChangeEvent()}updateTargetValue(e){let t=this.isTargetingLow?this.lowClickValue(e):this.highClickValue(e);this.targetValue=this.step?Math.round(t/this.step)*this.step:t,this.targetValue=this.isTargetingLow?o(this.targetValue,this.min,Math.max(this.min,this.high)):o(this.targetValue,this.low,this.max)}startAnimation(){this.isDragging=this.allowSeeking,this.animationStartTime=performance.now(),this.animationStartValue=this.isTargetingLow?this.low:this.high;let e=this.min,t=this.max,n=this.step,r=1/this.seekingSpeed*1e3,i=this.targetValue>this.animationStartValue?1:-1,a=()=>{let o=this.targetValue;if(!this.isDragging){let a=performance.now(),s=a-(this.animationStartTime??a),c=Math.abs(t-e),l=Math.min(s/r,1),u=this.animationStartValue+i*c*l;i>0?(o=n===void 0?u:Math.ceil(u-e/n)*n+e,o=Math.min(this.targetValue,o)):(o=n===void 0?u:Math.floor((u-e)/n)*n+e,o=Math.max(this.targetValue,o))}(this.isTargetingLow?this.low!==o:this.high!==o)&&(this.isTargetingLow?this.low=o:this.high=o,this.dispatchEvent(new CustomEvent(`value`,{detail:{low:this.low,high:this.high}}))),i>0&&o<this.targetValue||i<0&&o>this.targetValue?this.animationFrame=requestAnimationFrame(a):this.isMouseDown&&(this.animationStartTime=performance.now(),this.animationStartValue=this.isTargetingLow?this.low:this.high,this.animationFrame=requestAnimationFrame(a),this.isDragging=!0)};this.animationFrame=requestAnimationFrame(a)}stopAnimation(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}formatLabel(e){return e.toFixed(this.labelDecimals)+this.labelUnit}render(){return e`
      ${this.showLeftReadout?e`
              <div
                class=${n({label:!0,min:!0,disabled:this.disabled})}
                style="width: ${this.labelWidth};"
              >
                <slot name="left-readout">${this.formatLabel(this.low)}</slot>
              </div>
            `:null}
      <div
        class=${n({wrapper:!0,[this.variant]:!0,mouseDown:this.isMouseDown,dragging:this.isDragging,disabled:this.disabled})}
        style=${d({"--_low-ratio":String(this.lowRatio),"--_high-ratio":String(this.highRatio)})}
        @mousedown=${this.onMouseDown}
        @mouseup=${this.onMouseUp}
        @mousemove=${this.onMouseMove}
      >
        <div class="track"></div>
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          class="slider min"
          step=${t(this.step)}
          .value=${this.low.toString()}
          ?disabled=${this.variant===`no-input`||this.disabled}
          @input=${this.onInput}
          @change=${()=>this.fireChangeEvent()}
        />
        <input
          type="range"
          class="slider max"
          min=${this.min}
          max=${this.max}
          step=${t(this.step)}
          .value=${this.high.toString()}
          ?disabled=${this.variant===`no-input`||this.disabled}
          @input=${this.onInput}
          @change=${()=>this.fireChangeEvent()}
        />
        <div class="interactive-track"></div>
        <div class="thumb min"></div>
        <div class="thumb max"></div>
      </div>
      ${this.showRightReadout?e`
              <div
                class=${n({label:!0,max:!0,disabled:this.disabled})}
                style="width: ${this.labelWidth};"
              >
                <slot name="right-readout">${this.formatLabel(this.high)}</slot>
              </div>
            `:null}
    `}static{this.styles=s(f)}};l([i({type:Number})],m.prototype,`low`,void 0),l([i({type:Number})],m.prototype,`high`,void 0),l([i({type:Number})],m.prototype,`min`,void 0),l([i({type:Number})],m.prototype,`max`,void 0),l([i({type:Number})],m.prototype,`step`,void 0),l([i({type:Number})],m.prototype,`stepClick`,void 0),l([i({type:String})],m.prototype,`variant`,void 0),l([i({type:Boolean})],m.prototype,`allowSeeking`,void 0),l([i({type:Boolean})],m.prototype,`disabled`,void 0),l([i({type:Number})],m.prototype,`seekingSpeed`,void 0),l([i({type:String})],m.prototype,`labelUnit`,void 0),l([i({type:Number})],m.prototype,`labelDecimals`,void 0),l([i({type:String})],m.prototype,`labelWidth`,void 0),l([i({type:Boolean,attribute:!1})],m.prototype,`showLeftReadout`,void 0),l([i({type:Boolean,attribute:!1})],m.prototype,`showRightReadout`,void 0),l([i({type:Boolean,reflect:!0,attribute:`hugcontainer`})],m.prototype,`hugContainer`,void 0),l([c(`input[type="range"].min`)],m.prototype,`minInput`,void 0),l([c(`input[type="range"].max`)],m.prototype,`maxInput`,void 0),m=l([a(`obc-slider-double`)],m);export{m as ObcSliderDouble,p as ObcSliderDoubleVariant};