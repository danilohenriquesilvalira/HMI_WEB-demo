import{$r as e,Ft as t,Tr as n,Xr as r,Yr as i,ii as a,ni as o,ri as s,ti as c}from"./index-BEPnIv44.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  min-height: 48px;
  appearance: none;
  background: none;
  border: none;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper.position-bottom {
    top: calc(1px + var(--offset));
    transform: translateX(-50%);
  }

.wrapper.position-top {
    transform: translate(-50%, calc(-100% - 1px - var(--offset)));
  }

.wrapper::before {
    content: "";
    display: block;
    position: absolute;
    border: var(--normal-enabled-border-color) solid 1px;
  }

.wrapper.position-bottom::before,.wrapper.position-top::before {
    width: 0;
    height: 8px;
  }

.wrapper.position-bottom::before {
    top: -1px;
  }

.wrapper.position-top::before {
    bottom: -1px;
  }

.wrapper.position-left {
    transform: translate(calc(-100% - 4px - var(--offset)), -50%);
  }

.wrapper.position-right {
    transform: translateY(-50%);
    right: calc(-4px - var(--offset));
  }

.wrapper.position-left::before,.wrapper.position-right::before {
    height: 0;
    width: 8px;
  }

.wrapper.position-left::before {
    right: -4px;
  }

.wrapper.position-right::before {
    left: -4px;
  }

.wrapper .visible-wrapper {
    display: flex;
    align-items: baseline;
    justify-content: center;
    width: fit-content;
    padding: 3px 7px;
    border-radius: 6px;

    font-family: var(--global-typography-font-family);

    font-size: var(--global-typography-instrument-value-regular-font-size);

    line-height: var(--global-typography-instrument-value-regular-line-height);

    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

:is(.wrapper .visible-wrapper) .value {
      color: var(--instrument-enhanced-secondary-color);
      text-align: right;
    }

:is(.wrapper .visible-wrapper) .unit {
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-unit-font-size);
      line-height: var(--global-typography-instrument-unit-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      margin-left: 2px;
      color: var(--on-normal-neutral-color);
    }
`,u=function(e){return e.Left=`left`,e.Right=`right`,e.Top=`top`,e.Bottom=`bottom`,e}({}),d=class extends r{constructor(...e){super(...e),this.value=0,this.unit=``,this.numberOfDigits=3,this.position=`bottom`,this.lineType=void 0}render(){let t=this.getLineWidth()/2;return e`
      <button
        class=${n({wrapper:!0,[`position-${this.position}`]:!0})}
        style="--offset: ${t}px;"
      >
        <div class="visible-wrapper">
          <div
            class="value"
            style="min-width: ${this.numberOfDigits.toFixed(0)}ch"
          >
            ${this.value.toFixed(0)}
          </div>
          <div class="unit">${this.unit}</div>
        </div>
      </button>
    `}getLineWidth(){return this.lineType===void 0?0:t(this.lineType)}static{this.styles=o(l)}};s([i({type:Number})],d.prototype,`value`,void 0),s([i({type:String})],d.prototype,`unit`,void 0),s([i({type:Number})],d.prototype,`numberOfDigits`,void 0),s([i({type:String})],d.prototype,`position`,void 0),s([i({type:String})],d.prototype,`lineType`,void 0),d=s([a(`obc-automation-readout`)],d);export{u as AutomationReadoutPosition,d as ObcAutomationReadout};