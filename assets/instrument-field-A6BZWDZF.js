import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-thUkKZhw.js";import"./icon-drop-down-google-BNaVbNrL.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: fit-content;
}

.wrapper {
  display: flex;
  flex-direction: column;
  width: fit-content;
  padding: var(--instrument-components-readout-padding-vertical)
    var(--instrument-components-readout-padding-horizontal);
}

.wrapper.horizontal {
    flex-direction: row;
    align-items: center;
  }

.wrapper .setpoint,.wrapper .value,.wrapper .label,.wrapper .src {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0px var(--instrument-components-readout-padding-horizontal);
  }

.wrapper .setpoint {
    color: var(--instrument-enhanced-secondary-color);
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-regular-font-size);
    line-height: var(--global-typography-instrument-value-regular-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    transition: opacity 10ms ease-in-out;
  }

.wrapper.hide-setpoint .setpoint {
      opacity: 0;
      transition: opacity 0.2s ease-in-out;
    }

.wrapper.horizontal.enhanced .setpoint {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-large-font-size);
    line-height: var(--global-typography-instrument-value-large-line-height);
    letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper .value {
    font-family: var(--global-typography-font-family);
    font-weight: var(
    --global-typography-instrument-value-regular-font-weight-active
  );
    font-size: var(--global-typography-instrument-value-regular-font-size);
    line-height: var(--global-typography-instrument-value-regular-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    padding: 0px var(--instrument-components-readout-padding-horizontal);
    justify-content: end;
  }

:is(.wrapper .value) .value-hint-zero {
      opacity: 0;
      color: var(--border-outline-color);
    }

:is(.wrapper .value) .value-blue {
      color: var(--instrument-enhanced-secondary-color);
    }

.wrapper.show-zero-padding .value-hint-zero {
      opacity: 1;
    }

.wrapper .label {
    justify-content: end;
    gap: var(--instrument-components-readout-icon-spacing);
    color: var(--element-neutral-color);
    text-wrap: nowrap;
  }

:is(.wrapper .label) .tag {
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-label-font-size);
      line-height: var(--global-typography-instrument-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      width: var(--obc-instrument-field-tag-width, auto);
    }

:is(.wrapper .label) .unit {
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-unit-font-size);
      line-height: var(--global-typography-instrument-unit-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.off .label {
    color: var(--element-inactive-color);
  }

.wrapper.horizontal.enhanced {
    height: 48px;
  }

.wrapper.horizontal.enhanced .label {
      flex-direction: column;
      align-items: start;
      justify-content: center;
      gap: 0;
    }

.wrapper.horizontal .label {
      align-items: start;
    }

.wrapper .src {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-unit-font-size);
    line-height: var(--global-typography-instrument-unit-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color);
    justify-content: end;
    width: var(--obc-instrument-field-source-width, auto);
    box-sizing: content-box;
  }

.wrapper.off .src {
    color: var(--element-inactive-color);
  }

.wrapper.horizontal .src {
    justify-content: start;
  }

.wrapper.horizontal.enhanced .src {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.neutral-color .value-blue {
      color: var(--element-neutral-color);
    }

.wrapper.off .value-blue {
      color: var(--element-inactive-color);
    }

.wrapper.enhanced .value {
      font-family: var(--global-typography-font-family);
      font-weight: var(
    --global-typography-instrument-value-large-font-weight-active
  );
      font-size: var(--global-typography-instrument-value-large-font-size);
      line-height: var(--global-typography-instrument-value-large-line-height);
      letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper .divider {
    height: var(--instrument-components-readout-divider-height-regular);
    width: 1px;
    background-color: var(--border-outline-color);
    border-radius: 1px;
    margin: 0
      calc(var(--instrument-components-readout-padding-horizontal) - 0.5px);
  }

.wrapper.regular .divider {
    height: var(--instrument-components-readout-divider-height-small);
  }

.wrapper:has(.src-picker) .src-divider {
    margin-right: 0;
  }

.wrapper .src:has(.src-picker) {
    padding-left: 0;
  }

.wrapper .src-picker {
    anchor-name: --src-picker;
  }

.wrapper .src-picker::part(visible-wrapper) {
    padding: 0;
    padding-left: calc(
      var(--instrument-components-readout-padding-horizontal) - 0.5px +
        var(--instrument-components-readout-icon-spacing)
    );
    border: 0;
  }

.wrapper .src-picker::part(label) {
    padding: 0;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color);
  }

.wrapper.center .label {
  justify-content: center;
}

.src-picker-content {
  position: absolute;
  position-anchor: --src-picker;
  top: calc(anchor(bottom) - 8px);
  left: anchor(left);
}
`,u=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e}({}),d=class extends n{constructor(...e){super(...e),this.size=`regular`,this.hasSetpoint=!1,this.hasSrc=!1,this.maxDigits=1,this.showZeroPadding=!1,this.fractionDigits=0,this.tag=``,this.unit=``,this.src=``,this.neutralColor=!1,this.horizontal=!1,this.center=!1,this.labelOnly=!1,this.off=!1,this.autoHideSetpoint=!1,this.autoHideDeadband=0}dashedGenerator(){let e=this.showZeroPadding?Math.max(this.maxDigits,1):1;if(this.fractionDigits<1)return`‒`.repeat(e);{let t=e-this.fractionDigits;return`‒`.repeat(Math.max(t,1))+`.`+`‒`.repeat(this.fractionDigits)}}render(){let n=this.hasSetpoint&&this.autoHideSetpoint&&this.setpoint!==void 0&&this.value!==void 0&&Math.abs(this.setpoint-this.value)<=this.autoHideDeadband;return e`
      <div
        class=${t({wrapper:!0,[this.size]:!0,"neutral-color":this.neutralColor,off:this.off,horizontal:this.horizontal,center:this.center,"left-aligned":this.labelOnly||this.horizontal&&!this.hasSetpoint,"hide-setpoint":n,"show-zero-padding":this.showZeroPadding})}
      >
        ${this.horizontal&&this.size===`regular`?e`<div class="label">
                <div class="tag" part="tag">${this.tag}</div>
              </div>`:i}
        ${this.hasSetpoint?e`<div class="setpoint">
                <svg
                  class="setpoint-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="var(--instrument-enhanced-secondary-color)"
                    d="M4.66797 4.80263C4.66797 4.14363 5.45194 3.76746 6.0013 4.16286L10.4456 7.17243C11.0312 7.56899 11.0314 8.43154 10.4459 8.82828L6.0013 11.8401C5.45194 12.2355 4.66797 11.8593 4.66797 11.2003L4.66797 4.80263Z"
                    fill="var(--instrument-enhanced-primary-color)"
                  />
                </svg>
                <div class="setpoint-value">
                  ${this.setpointValueBlueNumbers}
                </div>
              </div>`:i}
        ${this.horizontal&&!this.labelOnly&&this.hasSetpoint?e`<div class="divider"></div>`:i}
        ${this.labelOnly?i:e` <div class="value">
                ${this.off?e`<div class="value-blue">
                        <slot name="off-value">OFF</slot>
                      </div>`:e` <div class="value-hint-zero">${this.hintZeros}</div>
                        <div class="value-blue">${this.valueBlueNumbers}</div>`}
              </div>`}
        <div class="label" part="label">
          ${this.horizontal&&this.size===`regular`?i:e`<div class="tag" part="tag">${this.tag}</div>`}
          <div class="unit">${this.unit}</div>
        </div>
        ${this.hasSrc&&this.horizontal?e`<div class="divider src-divider"></div>`:i}
        ${this.hasSrc?e`<div class="src">${this.src}</div>`:i}
      </div>
    `}get setpointValueBlueNumbers(){return this.setpoint===void 0?this.dashedGenerator():this.setpoint.toFixed(this.fractionDigits)}get valueBlueNumbers(){return this.value===void 0?this.dashedGenerator():this.value.toFixed(this.fractionDigits)}get hintZeros(){if(this.value===void 0||this.value<0)return``;let e=this.valueBlueNumbers.length,t=this.maxDigits-e;return t>0?`0`.repeat(t):``}static{this.styles=o(l)}};s([r({type:String})],d.prototype,`size`,void 0),s([r({type:Number})],d.prototype,`setpoint`,void 0),s([r({type:Boolean})],d.prototype,`hasSetpoint`,void 0),s([r({type:Boolean})],d.prototype,`hasSrc`,void 0),s([r({type:Number})],d.prototype,`value`,void 0),s([r({type:Number})],d.prototype,`maxDigits`,void 0),s([r({type:Boolean})],d.prototype,`showZeroPadding`,void 0),s([r({type:Number})],d.prototype,`fractionDigits`,void 0),s([r({type:String})],d.prototype,`tag`,void 0),s([r({type:String})],d.prototype,`unit`,void 0),s([r({type:String})],d.prototype,`src`,void 0),s([r({type:Boolean})],d.prototype,`neutralColor`,void 0),s([r({type:Boolean})],d.prototype,`horizontal`,void 0),s([r({type:Boolean})],d.prototype,`center`,void 0),s([r({type:Boolean})],d.prototype,`labelOnly`,void 0),s([r({type:Boolean})],d.prototype,`off`,void 0),s([r({type:Boolean})],d.prototype,`autoHideSetpoint`,void 0),s([r({type:Number})],d.prototype,`autoHideDeadband`,void 0),d=s([a(`obc-instrument-field`)],d);export{u as InstrumentFieldSize,d as ObcInstrumentField};