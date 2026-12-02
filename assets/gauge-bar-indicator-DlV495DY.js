import{$r as e,Xr as t,Yr as n,ii as r,mr as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";import{t as c}from"./style-map-gEDlvn2w.js";var l=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
  min-width: var(--global-size-spacing-touch-target-min);
  min-height: var(--global-size-spacing-touch-target-min);
}

.gauge-bar {
  display: flex;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.gauge-bar .gauge-bar__frame {
    position: relative;
    box-sizing: border-box;
    overflow: hidden;
    background: var(--instrument-frame-primary-color);
    border-radius: 2px;
  }

.gauge-bar__frame--vertical:is(.gauge-bar .gauge-bar__frame) {
      width: 12px;
      height: 36px;
    }

.gauge-bar__frame--horizontal:is(.gauge-bar .gauge-bar__frame) {
      width: 36px;
      height: 12px;
    }

.gauge-bar .gauge-bar__track {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 1px;
  }

.gauge-bar .gauge-bar__unfilled {
    position: absolute;
    background: var(--instrument-frame-primary-color);
    box-sizing: border-box;
    z-index: 0;
  }

.gauge-bar__unfilled--vertical:is(.gauge-bar .gauge-bar__unfilled) {
      top: 0;
      left: 0;
      width: 100%;
      border-top: 1px solid var(--instrument-frame-tertiary-color);
      border-left: 1px solid var(--instrument-frame-tertiary-color);
      border-right: 1px solid var(--instrument-frame-tertiary-color);
      border-radius: 2px 2px 0 0;
    }

.gauge-bar__unfilled--horizontal:is(.gauge-bar .gauge-bar__unfilled) {
      top: 0;
      right: 0;
      height: 100%;
      border-top: 1px solid var(--instrument-frame-tertiary-color);
      border-right: 1px solid var(--instrument-frame-tertiary-color);
      border-bottom: 1px solid var(--instrument-frame-tertiary-color);
      border-radius: 0 2px 2px 0;
    }

.gauge-bar .gauge-bar__fill {
    position: absolute;
    overflow: hidden;
    z-index: 1;
  }

.gauge-bar__fill--fill:is(.gauge-bar .gauge-bar__fill) {
      background: var(--instrument-enhanced-secondary-color);
    }

.gauge-bar__fill--tinted:is(.gauge-bar .gauge-bar__fill) {
      background: var(--instrument-enhanced-tertiary-color);
    }

.gauge-bar__fill--vertical:is(.gauge-bar .gauge-bar__fill) {
      left: 0;
      bottom: 0;
      width: 100%;
      border-radius: 0 0 1px 1px;
    }

.gauge-bar__fill--tinted-vertical:is(.gauge-bar .gauge-bar__fill) {
      min-height: 2px;
    }

.gauge-bar__fill--horizontal:is(.gauge-bar .gauge-bar__fill) {
      top: 0;
      left: 0;
      height: 100%;
      border-radius: 1px 0 0 1px;
    }

.gauge-bar__fill--tinted-horizontal:is(.gauge-bar .gauge-bar__fill) {
      min-width: 2px;
    }

.gauge-bar__fill--full:is(.gauge-bar .gauge-bar__fill) {
      border-radius: 1px;
    }

.gauge-bar .gauge-bar__pointer {
    position: absolute;
    background: var(--instrument-enhanced-secondary-color);
  }

.gauge-bar__pointer--vertical:is(.gauge-bar .gauge-bar__pointer) {
      left: 0;
      top: 0;
      width: 100%;
      height: 2px;
    }

.gauge-bar__pointer--horizontal:is(.gauge-bar .gauge-bar__pointer) {
      top: 0;
      right: 0;
      width: 2px;
      height: 100%;
    }
`,u=36,d=2,f=[`vertical`,`horizontal`],p=[`fill`,`tinted`],m=class extends t{constructor(...e){super(...e),this.value=50,this.direction=`vertical`,this.type=`fill`}static{this.styles=a(l)}get clampedValue(){return i(Number.isFinite(this.value)?this.value:0,0,100)}get normalizedDirection(){return this.direction===`horizontal`?`horizontal`:`vertical`}get normalizedType(){return this.type===`tinted`?`tinted`:`fill`}get actualFillSize(){return u*this.clampedValue/100}get fillSize(){return this.clampedValue<=0?0:i(this.actualFillSize,d,u)}get unfilledSize(){return u-this.fillSize}render(){let t=this.normalizedDirection,n=this.normalizedType,r=t===`vertical`,i=c(r?{height:`${this.fillSize}px`}:{width:`${this.fillSize}px`}),a=c(r?{height:`${this.unfilledSize}px`}:{width:`${this.unfilledSize}px`}),o=[`gauge-bar__frame`,`gauge-bar__frame--${t}`].join(` `),s=[`gauge-bar__unfilled`,`gauge-bar__unfilled--${t}`].join(` `),l=[`gauge-bar__fill`,`gauge-bar__fill--${n}`,`gauge-bar__fill--${t}`,n===`tinted`?`gauge-bar__fill--tinted-${t}`:``,this.clampedValue>=100?`gauge-bar__fill--full`:``].filter(Boolean).join(` `),u=[`gauge-bar__pointer`,`gauge-bar__pointer--${t}`].join(` `),d=[`gauge-bar`,`is-${t}`,`is-${n}`,this.clampedValue<=0?`is-empty`:``,this.clampedValue>=100?`is-full`:``].filter(Boolean).join(` `);return e`
      <div class="${d}" part="base">
        <div class=${o} part="frame">
          <div class="gauge-bar__track" part="track">
            <div
              class=${s}
              part="unfilled"
              style=${a}
            ></div>
            <div class=${l} part="fill" style=${i}>
              ${n===`tinted`?e`<div class=${u} part="pointer"></div>`:null}
            </div>
          </div>
        </div>
      </div>
    `}};o([n({type:Number})],m.prototype,`value`,void 0),o([n({type:String})],m.prototype,`direction`,void 0),o([n({type:String})],m.prototype,`type`,void 0),m=o([r(`obc-gauge-bar-indicator`)],m);export{m as ObcGaugeBarIndicator,f as gaugeBarIndicatorDirections,p as gaugeBarIndicatorTypes};