import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  position: relative;
  --obc-ruler-pointer-active: var(--overlay-element-active-color);
  --obc-ruler-pointer-neutral-inverted: var(
    --overlay-element-neutral-inverted-color,
    rgb(0 0 0 / 0.66)
  );
}

.wrapper {
  position: relative;
  width: 4px;
  height: 4px;
}

.wrapper.regular,
.wrapper.selected {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 10px;
  height: 10px;
}

.dot {
  box-sizing: border-box;
  border-radius: 11px;
  flex-shrink: 0;
}

.dot.default {
  position: absolute;
  left: 0;
  top: 0;
  width: 4px;
  height: 4px;
  background: var(--obc-ruler-pointer-active);
  box-shadow: 0 1px 3px 0 #000;
}

.dot.outer {
  width: 10px;
  height: 10px;
  background: var(--obc-ruler-pointer-active);
  box-shadow: 0 1px 3px 0 #000;
}

.dot.inner {
  position: absolute;
  inset: 0;
  margin: auto;
}

.dot.inner.regular {
  width: 6px;
  height: 6px;
  background: var(--obc-ruler-pointer-neutral-inverted);
}
`,l=function(e){return e.Default=`default`,e.Regular=`regular`,e.Selected=`selected`,e}({}),u=class extends n{constructor(...e){super(...e),this.type=`default`}render(){let n=this.type===`regular`||this.type===`selected`?this.type:`default`,r=n==="default",i=n===`regular`;return e`
      <div
        class=${t({wrapper:!0,regular:i,selected:n===`selected`})}
      >
        ${r?e`<div class="dot default"></div>`:e`
                <div class="dot outer"></div>
                ${i?e`<div class="dot inner regular"></div>`:null}
              `}
      </div>
    `}static{this.styles=a(c)}};o([r({type:String})],u.prototype,`type`,void 0),u=o([i(`obc-ruler-pointer`)],u);export{u as ObcRulerPointer,l as ObcRulerPointerType};