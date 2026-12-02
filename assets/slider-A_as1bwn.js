import{$r as e,Sr as t,Tr as n,Xr as r,Yr as i,ai as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-BEPnIv44.js";import{t as d}from"./style-map-gEDlvn2w.js";var f=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  --_thumb-size: 48px;
  --_thumb-half: 24px;

  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--_thumb-size);

  color: var(--element-neutral-color, #1a1a1a);
}

:host([hugcontainer]) {
  margin-left: -12px;
  margin-right: -12px;
}

.wrapper {
  flex: 1;
  height: var(--_thumb-size);
  position: relative;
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
  }

.wrapper.disabled.enhanced .track::after {
    background: var(--indent-disabled-background-color);
  }

.wrapper.disabled .interactive-track {
    background: var(--selected-disabled-background-color);
    border-color: var(--selected-disabled-background-color);
  }

.wrapper.disabled .thumb {
    background: var(--selected-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
  }

.wrapper.disabled.enhanced .thumb {
    border-color: var(--selected-disabled-border-color);
    background: var(--container-background-color);
  }

.slider {
  position: absolute;
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: var(--_thumb-size);
  margin: 0;
  padding: 0;
  background: none;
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

.container-hover {
  position: absolute;
  left: calc(
    var(--_ratio, 0) * (100% - var(--_thumb-size)) + var(--_thumb-size)
  );
  top: 0;
  bottom: 0;
  right: 0;
  cursor: pointer;
}

.no-input .container-hover {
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
  left: 18px;
  right: 18px;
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

.normal .track:has(~ .container-hover:hover)::after,
.normal .track:has(~ input:hover)::after {
  background: var(--flat-hover-background-color);
}

.enhanced .track:has(~ .container-hover:hover)::after,
.enhanced .track:has(~ input:hover)::after {
  background-color: var(--indent-hover-background-color);
  border-color: var(--indent-hover-border-color);
}

.normal .track:has(~ .container-hover:active)::after,
.normal .track:has(~ input:active)::after {
  background: var(--flat-pressed-background-color);
}

.enhanced .track:has(~ .container-hover:active)::after,
.enhanced .track:has(~ input:active)::after {
  background-color: var(--indent-pressed-background-color);
  border-color: var(--indent-pressed-border-color);
}

.interactive-track-hover {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  right: calc(
    (1 - var(--_ratio, 0)) * (100% - var(--_thumb-size)) + var(--_thumb-size)
  );
  cursor: pointer;
}

.no-input .interactive-track-hover {
    cursor: default;
  }

.interactive-track {
  position: absolute;
  left: 18px;
  top: 0;
  bottom: 0;
  height: 4px;
  border-radius: 6px;
  right: calc(
    100% - var(--_ratio, 0) * (100% - var(--_thumb-size)) - var(--_thumb-half)
  );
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
  right: calc(100% - var(--_ratio, 0) * (100% - var(--_thumb-size)) - 30px);
}

.interactive-track-hover:hover ~ .interactive-track,
input:hover ~ .interactive-track {
  background: var(--selected-hover-background-color);
  border-color: var(--selected-hover-background-color);
}

.interactive-track-hover:active ~ .interactive-track,
input:active ~ .interactive-track {
  background: var(--selected-pressed-background-color);
  border-color: var(--selected-pressed-background-color);
}

/** slider thumb */
input::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
  padding: 0;
  width: var(--_thumb-size);
  height: var(--_thumb-size);
  background: transparent;
  cursor: grab;
}

input::-moz-range-thumb {
  appearance: none;
  margin: 0;
  padding: 0;
  width: var(--_thumb-size);
  height: var(--_thumb-size);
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

.no-input input:active::-webkit-slider-thumb {
  cursor: default;
}

.no-input input:active::-moz-range-thumb {
  cursor: default;
}

.thumb {
  position: absolute;
  top: 0;
  left: calc(var(--_ratio, 0) * (100% - var(--_thumb-size)));
  right: calc((1 - var(--_ratio, 0)) * (100% - var(--_thumb-size)));
  bottom: 0;
  border-radius: 6px;
  border-width: 2px;
  height: 28px;
  width: 12px;
  margin: auto;
  border-style: solid;
  border-color: var(--container-background-color);
  background: var(--selected-enabled-background-color);
  pointer-events: none;
}

:host:has(.no-input) {
  height: 24px;
  margin-left: -8px;
  margin-right: -8px;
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
`,p=a({ObcSlider:()=>h,ObcSliderVariant:()=>m}),m=function(e){return e.Normal=`normal`,e.Enhanced=`enhanced`,e.NoInput=`no-input`,e}({}),h=class extends r{constructor(...e){super(...e),this.value=50,this.min=0,this.max=100,this.stepClick=10,this.variant=`normal`,this.hasLeftIcon=!1,this.hasRightIcon=!1,this.decrementLabel=`Decrease`,this.incrementLabel=`Increase`,this.allowSeeking=!1,this.seekingSpeed=1/3,this.disabled=!1,this.animationFrame=null,this.isMouseDown=!1,this.isTouchActive=!1,this.targetValue=0,this.isDragging=!1,this.animationStartTime=null,this.animationStartValue=0,this.onWindowMouseMove=e=>{this.onMouseMove(e)},this.onWindowMouseUp=()=>{this.onMouseUp()},this.onWindowTouchMove=e=>{this.onTouchMove(e)},this.onWindowTouchEnd=()=>{this.onTouchEnd()}}get ratio(){let e=this.max-this.min;if(!Number.isFinite(e)||e<=0)return 0;let t=(this.value-this.min)/e;return Number.isFinite(t)?s(t,0,1):0}onInput(e){this.value=e,this.dispatchEvent(new CustomEvent(`value`,{detail:this.value}))}fireChangeEvent(){this.dispatchEvent(new CustomEvent(`change`,{detail:this.value}))}onReduceClick(){this.disabled||(this.onInput(Math.max(this.value-this.stepClick,this.min)),this.fireChangeEvent())}onIncreaseClick(){this.disabled||(this.onInput(Math.min(this.value+this.stepClick,this.max)),this.fireChangeEvent())}get slider(){return this.renderRoot.querySelector(`input[type="range"]`)}isClickingThumb(e){let t=this.slider.getBoundingClientRect(),n=t.left+24+(t.width-48)*this.ratio,r;return r=`touches`in e?e.touches[0].clientX:e.clientX,Math.abs(r-n)<=24}onMouseDown(e){this.variant===`no-input`||this.disabled||this.isClickingThumb(e)||(this.isMouseDown=!0,this.updateTargetValue(e),e.preventDefault(),window.addEventListener(`mousemove`,this.onWindowMouseMove),window.addEventListener(`mouseup`,this.onWindowMouseUp),this.startAnimation())}onTouchStart(e){this.variant===`no-input`||this.disabled||this.isClickingThumb(e)||(this.isTouchActive=!0,this.updateTargetValue(e),e.preventDefault(),window.addEventListener(`touchmove`,this.onWindowTouchMove,{passive:!1}),window.addEventListener(`touchend`,this.onWindowTouchEnd),this.startAnimation())}onMouseMove(e){this.isMouseDown&&this.updateTargetValue(e)}onTouchMove(e){this.isTouchActive&&this.updateTargetValue(e)}onMouseUp(){this.isMouseDown=!1,window.removeEventListener(`mousemove`,this.onWindowMouseMove),window.removeEventListener(`mouseup`,this.onWindowMouseUp),this.stopAnimation(),this.fireChangeEvent()}onTouchEnd(){this.isTouchActive=!1,window.removeEventListener(`touchmove`,this.onWindowTouchMove),window.removeEventListener(`touchend`,this.onWindowTouchEnd),this.stopAnimation(),this.fireChangeEvent()}updateTargetValue(e){let t=this.slider.getBoundingClientRect(),n=t.left+24,r=t.width-48,i=((e instanceof MouseEvent?e.clientX:e.touches[0].clientX)-n)/r,a=parseFloat(this.slider.min),o=a+(parseFloat(this.slider.max)-a)*i;this.targetValue=this.step?Math.round(o/this.step)*this.step:o}startAnimation(){this.isDragging=this.allowSeeking,this.animationStartTime=performance.now(),this.animationStartValue=parseFloat(this.slider.value);let e=parseFloat(this.slider.min),t=parseFloat(this.slider.max),n=this.step,r=1/this.seekingSpeed*1e3,i=this.targetValue>this.animationStartValue?1:-1,a=()=>{let o=this.targetValue;if(!this.isDragging){let a=performance.now(),s=a-(this.animationStartTime??a),c=Math.abs(t-e),l=Math.min(s/r,1),u=this.animationStartValue+i*c*l;i>0?(o=n===void 0?u:Math.ceil((u-e)/n)*n+e,o=Math.min(this.targetValue,o)):(o=n===void 0?u:Math.floor((u-e)/n)*n+e,o=Math.max(this.targetValue,o))}parseFloat(this.slider.value)!==o&&(this.slider.value=String(o),this.slider.dispatchEvent(new Event(`input`))),i>0&&o<this.targetValue||i<0&&o>this.targetValue?this.animationFrame=requestAnimationFrame(a):(this.isMouseDown||this.isTouchActive)&&(this.animationStartTime=performance.now(),this.animationStartValue=parseFloat(this.slider.value),this.animationFrame=requestAnimationFrame(a),this.isDragging=!0)};this.animationFrame=requestAnimationFrame(a)}stopAnimation(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}render(){return e`
      ${this.hasLeftIcon?e` <obc-icon-button
              ?disabled=${this.disabled}
              aria-label=${this.decrementLabel}
              @click=${this.onReduceClick}
              variant="normal"
            >
              <slot name="icon-left"></slot>
            </obc-icon-button>`:null}
      <div
        class=${n({wrapper:!0,[this.variant]:!0,disabled:this.disabled})}
        style=${d({"--_ratio":String(this.ratio)})}
      >
        <div class="track"></div>
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${t(this.step)}
          .value=${this.value.toString()}
          ?disabled=${this.variant===`no-input`||this.disabled}
          class="slider"
          @input=${e=>{this.value=Number(e.target.value),this.dispatchEvent(new CustomEvent(`value`,{detail:this.value}))}}
          @change=${()=>{this.fireChangeEvent()}}
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        />
        <div
          class="interactive-track-hover"
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        ></div>
        <div
          class="container-hover"
          @mousedown=${this.onMouseDown}
          @touchstart=${this.onTouchStart}
          @mousemove=${this.onMouseMove}
          @touchmove=${this.onTouchMove}
          @mouseup=${this.onMouseUp}
          @touchend=${this.onTouchEnd}
        ></div>
        <div class="interactive-track"></div>
        <div class="thumb"></div>
      </div>
      ${this.hasRightIcon?e`<obc-icon-button
              ?disabled=${this.disabled}
              aria-label=${this.incrementLabel}
              @click=${this.onIncreaseClick}
              variant="normal"
            >
              <slot name="icon-right"></slot>
            </obc-icon-button>`:null}
    `}static{this.styles=c(f)}};l([i({type:Number})],h.prototype,`value`,void 0),l([i({type:Number})],h.prototype,`min`,void 0),l([i({type:Number})],h.prototype,`max`,void 0),l([i({type:Number})],h.prototype,`step`,void 0),l([i({type:Number})],h.prototype,`stepClick`,void 0),l([i({type:String})],h.prototype,`variant`,void 0),l([i({type:Boolean})],h.prototype,`hasLeftIcon`,void 0),l([i({type:Boolean})],h.prototype,`hasRightIcon`,void 0),l([i({type:String})],h.prototype,`decrementLabel`,void 0),l([i({type:String})],h.prototype,`incrementLabel`,void 0),l([i({type:Boolean})],h.prototype,`allowSeeking`,void 0),l([i({type:Number})],h.prototype,`seekingSpeed`,void 0),l([i({type:Boolean})],h.prototype,`disabled`,void 0),h=l([o(`obc-slider`)],h);export{p as n,m as t};