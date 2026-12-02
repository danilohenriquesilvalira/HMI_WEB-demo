import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o}from"./index-thUkKZhw.js";var s=o`* {
  -webkit-tap-highlight-color: transparent;
}
.wrapper {
  width: 100%;
  user-select: none;
}
.wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}
.wrapper:focus {
  outline: none;
}
.wrapper.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}
@media (hover:hover) {
  .wrapper:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}
.wrapper:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
.wrapper.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
.wrapper:focus-visible {
    outline-offset: -2px;
  }
.wrapper img {
    width: 100%;
    height: 100%;
  }
`,c=class extends t{constructor(...e){super(...e),this.imageSrc=``,this.alt=`logo`}render(){return e`
      <button class="wrapper">
        <img src=${this.imageSrc} alt=${this.alt} />
      </button>
    `}static{this.styles=i(s)}};a([n({type:String})],c.prototype,`imageSrc`,void 0),a([n({type:String})],c.prototype,`alt`,void 0),c=a([r(`obc-vendor-button`)],c);export{c as ObcVendorButton};