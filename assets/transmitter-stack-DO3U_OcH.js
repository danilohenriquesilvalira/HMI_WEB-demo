import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,h as a,ii as o,m as s,n as c,ni as l,ri as u,ti as d}from"./index-BM83JqvP.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
}

.transmitter {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
}

.transmitter.orientation-bottom {
    padding-top: 8px;
    top: calc(1px + var(--offset));
    transform: translateX(-50%);
  }

.transmitter.orientation-top {
    padding-bottom: 8px;
    transform: translate(-50%, calc(-100% - 1px - var(--offset)));
  }

.transmitter.orientation-left {
    padding-right: 8px;
    transform: translate(calc(-100% - 4px - var(--offset)), -50%);
  }

.transmitter.orientation-right {
    padding-left: 8px;
    transform: translateY(-50%);
    right: calc(-4px - var(--offset));
  }

.transmitter::before {
    content: "";
    display: block;
    position: absolute;
    border: var(--normal-enabled-border-color) solid 1px;
  }

.transmitter.orientation-bottom::before,.transmitter.orientation-top::before {
    width: 0;
    height: 8px;
  }

.transmitter.orientation-bottom::before {
    top: -1px;
  }

.transmitter.orientation-top::before {
    bottom: -1px;
  }

.transmitter.orientation-left::before,.transmitter.orientation-right::before {
    height: 0;
    width: 8px;
  }

.transmitter.orientation-left::before {
    right: -4px;
  }

.transmitter.orientation-right::before {
    left: -4px;
  }

/* Left/right anchor on the chip row's middle (Figma 25656:45233), so the id
     tag hangs below out of flow; its parent must be the containing block. */

.transmitter:is(.orientation-left,.orientation-right):not(.has-alert) .id-tag {
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
  }

.values {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr; /* equal segments, sized by the widest reading (Figma 25656:45218) */
}

.cell {
  position: relative; /* containing block for the left/right id tag (transmitter-leader) */
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.orientation-top .cell {
  flex-direction: column-reverse;
}

.segment {
  width: 100%;
}

.segment::part(button) {
  flex: 1;
  justify-content: center;
}

/* Neighbours share one border line; only the chip's outer corners round. */
.cell:not(:last-child) .segment::part(button) {
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.cell:not(:first-child) .segment::part(button) {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

.id-tag {
  color: var(--element-neutral-color);
  font-variant-numeric: lining-nums tabular-nums;
  font-feature-settings: "ss04" on;
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-label-font-size);
  font-style: normal;
  font-weight: 570;
  line-height: var(--global-typography-instrument-label-line-height);
  /* an empty tag keeps the chip row aligned */
  min-height: var(--global-typography-instrument-label-line-height);
}
`,p=class extends n{constructor(...e){super(...e),this.orientation=s.bottom,this.lineType=void 0,this.values=[]}handleValueClick(e,t){this.dispatchEvent(new CustomEvent(`value-click`,{detail:{index:e,value:t},bubbles:!0,composed:!0}))}renderValue(t,n,r){return e`
      <div class="cell" part="cell">
        <obc-transmitter-button
          class="segment"
          .variant=${c.value}
          .value=${t.value}
          .unit=${t.unit??``}
          .fractionDigits=${`fractionDigits`in t?t.fractionDigits??NaN:1}
          .maxDigits=${`maxDigits`in t?t.maxDigits??NaN:0}
          .hintedZeros=${t.hintedZeros??!1}
          .hasSignSpacer=${t.hasSignSpacer??!1}
          .hasDegree=${t.hasDegree??!1}
          .hasIcon=${!!t.iconSlotName}
          .idTag=${t.idTag??``}
          @click=${()=>this.handleValueClick(n,t)}
        >
          ${t.iconSlotName?e`<slot name=${t.iconSlotName} slot="icon"></slot>`:i}
        </obc-transmitter-button>
        ${r?e`<div class="id-tag" aria-hidden="true">
                ${t.idTag??``}
              </div>`:i}
      </div>
    `}render(){if(this.values.length===0)return i;let n=this.values.some(e=>!!e.idTag);return e`
      <div
        class=${t({transmitter:!0,[`orientation-${this.orientation}`]:!0})}
        style="--offset: ${a(this.lineType)}px;"
      >
        <div class="values" part="values">
          ${this.values.map((e,t)=>this.renderValue(e,t,n))}
        </div>
      </div>
    `}static{this.styles=l(f)}};u([r({type:String})],p.prototype,`orientation`,void 0),u([r({type:String})],p.prototype,`lineType`,void 0),u([r({type:Array})],p.prototype,`values`,void 0),p=u([o(`obc-transmitter-stack`)],p);export{p as ObcTransmitterStack};