import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,ai as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-CmsU_36H.js";import{t as d}from"./style-map-BWVUujyY.js";var f=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-flex;
  line-height: 0;
}

.sequence-loading-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--spinner-size);
  height: var(--spinner-size);
  line-height: 0;
  vertical-align: middle;
  flex: 0 0 auto;
  padding: 0;
  border: none;
  background: none;
  appearance: none;
}

.sequence-loading-spinner.type-indicator,.sequence-loading-spinner.type-tag {
    --spinner-size: var(--global-size-spacing-icon-icon-size-small);
    --spinner-stroke-width: calc(var(--ui-components-button-stroke-weight) * 2);
  }

.sequence-loading-spinner.type-indicator-point {
    --spinner-size: calc(var(--global-size-spacing-target-padding) * 2);
    --spinner-stroke-width: calc(var(--ui-components-button-stroke-weight) * 2);
  }

.sequence-loading-spinner.type-tag-point {
    --spinner-size: var(--global-size-spacing-icon-icon-size-large);
    --spinner-stroke-width: calc(var(--ui-components-button-stroke-weight) * 3);
  }

.sequence-loading-spinner.type-button,.sequence-loading-spinner.type-button-point {
    --spinner-stroke-width: calc(var(--ui-components-button-stroke-weight) * 4);
  }

.sequence-loading-spinner.type-button {
    --spinner-size: var(--global-size-spacing-icon-icon-size-regular);
  }

.sequence-loading-spinner.type-button-point {
    --spinner-size: var(--ui-components-button-touch-target-size);
  }

.sequence-loading-spinner .spinner {
    position: relative;
    display: inline-block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    --spinner-radius: calc(
      (var(--spinner-size) - var(--spinner-stroke-width)) / 2
    );
    --spinner-cap-size: var(--spinner-stroke-width);
  }

:is(.sequence-loading-spinner .spinner)::before,:is(.sequence-loading-spinner .spinner)::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-sizing: border-box;
    }

:is(.sequence-loading-spinner .spinner)::before {
      border: var(--spinner-stroke-width) solid var(--element-disabled-color);
      z-index: 0;
    }

:is(.sequence-loading-spinner .spinner)::after {
      z-index: 1;
      -webkit-mask: radial-gradient(
        farthest-side,
        transparent calc(100% - var(--spinner-stroke-width)),
        black calc(100% - var(--spinner-stroke-width))
      );
      mask: radial-gradient(
        farthest-side,
        transparent calc(100% - var(--spinner-stroke-width)),
        black calc(100% - var(--spinner-stroke-width))
      );
    }

:is(.sequence-loading-spinner .spinner) .cap {
      position: absolute;
      top: 50%;
      left: 50%;
      width: var(--spinner-cap-size);
      height: var(--spinner-cap-size);
      border-radius: 50%;
      pointer-events: none;
      z-index: 2;
    }

:is(.sequence-loading-spinner.progression-determinate .spinner)::after {
      background: conic-gradient(
        from 0deg,
        var(--element-neutral-enhanced-color) 0deg,
        var(--element-neutral-enhanced-color) var(--spinner-progress-deg, 0deg),
        transparent var(--spinner-progress-deg, 0deg),
        transparent 360deg
      );
    }

:is(.sequence-loading-spinner.progression-determinate .spinner) .cap-start,:is(.sequence-loading-spinner.progression-determinate .spinner) .cap-end {
      background: var(--element-neutral-enhanced-color);
    }

:is(.sequence-loading-spinner.progression-determinate .spinner) .cap-start {
      transform: translate(-50%, -50%) rotate(0deg)
        translateY(calc(-1 * var(--spinner-radius)));
    }

:is(.sequence-loading-spinner.progression-determinate .spinner) .cap-end {
      transform: translate(-50%, -50%) rotate(var(--spinner-progress-deg, 0deg))
        translateY(calc(-1 * var(--spinner-radius)));
    }

:is(.sequence-loading-spinner.progression-determinate:is(.progress-empty,.progress-full) .spinner) .cap-start,:is(.sequence-loading-spinner.progression-determinate:is(.progress-empty,.progress-full) .spinner) .cap-end {
      opacity: 0;
    }

.sequence-loading-spinner.progression-scanning .spinner {
    animation: loading-spin var(--spinner-rotation-duration, 1000ms) linear
      infinite;
  }

:is(.sequence-loading-spinner.progression-scanning .spinner)::after {
      background: conic-gradient(
        from 90deg,
        var(--element-disabled-color) 0deg,
        var(--element-disabled-color) 135deg,
        var(--element-disabled-color) 136deg,
        color-mix(
            in srgb,
            var(--base-blue-500) 20%,
            var(--element-disabled-color)
          )
          207deg,
        color-mix(
            in srgb,
            var(--base-blue-500) 45%,
            var(--element-disabled-color)
          )
          276deg,
        color-mix(
            in srgb,
            var(--base-blue-500) 96%,
            var(--element-disabled-color)
          )
          331deg,
        var(--base-blue-500) 360deg
      );
    }

.sequence-loading-spinner.progression-scanning .spinner {

    --spinner-scanning-head-deg: 90deg;
  }

:is(.sequence-loading-spinner.progression-scanning .spinner) .cap-start {
      background: var(--base-blue-500);
      transform: translate(-50%, -50%) rotate(var(--spinner-scanning-head-deg))
        translateY(calc(-1 * var(--spinner-radius)));
    }

:is(.sequence-loading-spinner.progression-scanning .spinner) .cap-end {
      opacity: 0;
    }

@keyframes loading-spin {
  to {
    transform: rotate(360deg);
  }
}
`,p=a({ObcSequenceLoadingSpinner:()=>b,SequenceLoadingSpinnerProgressionType:()=>y,SequenceLoadingSpinnerType:()=>v}),m=50,h=1200,g=9e3,_=1e3,v=function(e){return e.indicator=`indicator`,e.indicatorPoint=`indicator-point`,e.tag=`tag`,e.tagPoint=`tag-point`,e.button=`button`,e.buttonPoint=`button-point`,e}({}),y=function(e){return e.determinate=`determinate`,e.scanning=`scanning`,e}({}),b=class extends r{constructor(...e){super(...e),this.type=`indicator`,this.progression=`determinate`,this.rotationDurationMs=1e3,this.progressPercent=0,this.determinateDisplayPercent=0,this.fillAnimGeneration=0}get isButtonType(){return this.type===`button`||this.type===`button-point`}get clampedRotationDurationMs(){let e=Number.isFinite(this.rotationDurationMs)?this.rotationDurationMs:1e3;return Math.max(100,e)}get clampedProgressPercent(){let e=Number.isFinite(this.progressPercent)?this.progressPercent:0;return s(e,0,100)}get determinateRenderPercent(){return this.hasUpdated?this.determinateDisplayPercent:this.clampedProgressPercent}get rootClasses(){let e=this.progression===`determinate`,t=this.determinateRenderPercent;return{"sequence-loading-spinner":!0,[`type-${this.type}`]:!0,[`progression-${this.progression}`]:!0,"progress-empty":e&&t<=0,"progress-full":e&&t>=100}}get spinnerStyle(){if(this.progression===`scanning`)return d({"--spinner-rotation-duration":`${this.clampedRotationDurationMs}ms`});let e=this.determinateRenderPercent;return d({"--spinner-progress-deg":`${e*3.6}deg`})}disconnectedCallback(){this.clearFillAnimation(),super.disconnectedCallback()}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.progression===`determinate`&&(this.clampedProgressPercent>=100||this.startDeterminateFillAnimation())}updated(e){super.updated(e),this.progression===`scanning`?this.clearFillAnimation():this.progression===`determinate`&&[`progressPercent`,`progression`].some(t=>e.has(t))&&this.startDeterminateFillAnimation()}clearFillAnimation(){this.determinateFillFrame!==void 0&&window.cancelAnimationFrame(this.determinateFillFrame),this.determinateFillFrame=void 0,window.clearTimeout(this.determinateStartDelayTimeout),this.determinateStartDelayTimeout=void 0,this.fillAnimGeneration++}startDeterminateFillAnimation(){this.clearFillAnimation();let e=this.fillAnimGeneration,t=this.clampedProgressPercent,n=Math.max(0,100-t),r=s(n*m,h,g);if(t>=100){this.determinateDisplayPercent=100;return}this.determinateDisplayPercent=t;let i,a=()=>{if(e!==this.fillAnimGeneration)return;let n=performance.now();i===void 0&&(i=n);let o=n-i,s=Math.min(1,o/Math.max(r,1));this.determinateDisplayPercent=t+(100-t)*s,s<1?this.determinateFillFrame=window.requestAnimationFrame(a):(this.determinateFillFrame=void 0,this.determinateDisplayPercent=100)};this.determinateStartDelayTimeout=window.setTimeout(()=>{e===this.fillAnimGeneration&&(this.determinateFillFrame=window.requestAnimationFrame(a))},_)}render(){let t=this.spinnerStyle,r=e`
      <span class="spinner" part="spinner" aria-hidden="true" style=${t}>
        <span class="cap cap-start" aria-hidden="true"></span>
        <span class="cap cap-end" aria-hidden="true"></span>
      </span>
    `;return this.isButtonType?e`
          <button
            type="button"
            class=${n(this.rootClasses)}
            part="wrapper"
            aria-label="Loading"
            disabled
          >
            ${r}
          </button>
        `:e`
          <span class=${n(this.rootClasses)} part="wrapper">
            ${r}
          </span>
        `}static{this.styles=c(f)}};l([i({type:String})],b.prototype,`type`,void 0),l([i({type:String})],b.prototype,`progression`,void 0),l([i({type:Number,attribute:`rotation-duration-ms`})],b.prototype,`rotationDurationMs`,void 0),l([i({type:Number,attribute:`progress-percent`})],b.prototype,`progressPercent`,void 0),l([t()],b.prototype,`determinateDisplayPercent`,void 0),b=l([o(`obc-sequence-loading-spinner`)],b);export{v as n,p as r,y as t};