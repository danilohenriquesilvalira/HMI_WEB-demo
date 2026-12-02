import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  padding: 0px 8px;
  gap: var(--ui-components-audio-output-spacing);
}

.item {
  width: var(--ui-components-audio-output-width);
  height: var(--ui-components-audio-output-height);
  border-radius: 16px;
  background: var(--indent-enabled-background-color);
  box-sizing: border-box;
}

.item.active {
    background: var(--selected-enabled-background-color);
  }

.wrapper:not(.disabled) .item:not(.active) {
      border: 1px solid var(--indent-enabled-border-color);
    }

.disabled .item {
  background: var(--element-disabled-color);
}
`,l=class extends n{constructor(...e){super(...e),this.volume=0,this.disabled=!1}render(){let n=[];for(let t=0;t<8;t++)n.push(e`<div class="item ${t<this.volume?`active`:``}"></div>`);return e`
      <div
        class=${t({wrapper:!0,disabled:this.disabled})}
      >
        ${n}
      </div>
    `}static{this.styles=a(c)}};o([r({type:Number})],l.prototype,`volume`,void 0),o([r({type:Boolean})],l.prototype,`disabled`,void 0),l=o([i(`obc-audio-output`)],l);export{l as ObcAudioOutput};