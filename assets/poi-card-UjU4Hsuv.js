import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-BEPnIv44.js";import{ObcPoiCardHeaderVariant as l}from"./poi-card-header-IFM5E9QS.js";var u=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-flex;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  filter: drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.5));
}

.wrapper.fixed-size {
  width: 256px;
  height: 256px;
}

.center {
  display: flex;
  align-items: stretch;
}

.wrapper.fixed-size .center {
  flex: 1 0 0;
  min-height: 0;
  min-width: 0;
  width: 100%;
}

.content-box {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background-color: var(--overlay-container-background-color);
  border: 1px solid var(--overlay-border-outline-color);
  border-radius: 6px;
  position: relative;
}

.wrapper.interactive .content-box {
  cursor: pointer;
}

.wrapper.fixed-size .content-box {
  flex: 1 0 0;
  min-height: 0;
  min-width: 0;
}

obc-poi-card-header::part(wrapper) {
  border-radius: 5px 5px 0 0;
}

.content {
  display: flex;
  flex-direction: column;
  overflow: clip;
  border-radius: 0 0 5px 5px;
}

.wrapper.fixed-size .content {
  flex: 1 0 0;
  min-height: 0;
  min-width: 0;
}

.pointer-container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pointer-container.top,
.pointer-container.bottom {
  width: 100%;
}

.pointer-container.top svg,
.pointer-container.bottom svg {
  display: block;
}

.pointer-container.left,
.pointer-container.right {
  align-self: center;
}

.pointer-container.left svg,
.pointer-container.right svg {
  display: block;
}

.wrapper.interactive .content-box:focus-visible {
  outline: none;
}

.wrapper.interactive .content-box:focus-visible::before {
  content: "";
  position: absolute;
  inset: -1px;
  border: 1px solid var(--overlay-border-outline-color);
  border-radius: 7px;
  pointer-events: none;
}

.wrapper.interactive .content-box:focus-visible::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--border-focus-color);
  border-radius: 6px;
  pointer-events: none;
}

.alert-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: 6px;
}

.ring-outer {
  position: absolute;
  inset: -1px;
  border: 1px solid var(--overlay-border-outline-color);
  border-radius: 7px;
}

.ring-middle.alert {
  position: absolute;
  inset: 0;
  border: 1px solid var(--alert-caution-color);
  border-radius: 6px;
}

.ring-inner {
  position: absolute;
  inset: 1px;
  border: 1px solid var(--alert-caution-outline-color);
  border-radius: 5px;
}
`,d=function(e){return e.None=`none`,e.Top=`top`,e.Bottom=`bottom`,e.Left=`left`,e.Right=`right`,e}({}),f=class extends n{constructor(...e){super(...e),this.pointerDirection=`none`,this.fixedSize=!1,this.showHeader=!0,this.headerVariant=l.Condensed,this.index=`1`,this.cardTitle=``,this.description=``,this.source=``,this.timestamp=``,this.hasLeadingIcon=!1,this.hasCloseButton=!1,this.interactive=!1,this.hasAlert=!1}handleCardClick(){this.interactive&&this.dispatchEvent(new CustomEvent(`card-click`,{detail:{index:this.index},bubbles:!0,composed:!0}))}handleKeyDown(e){this.interactive&&e.target===e.currentTarget&&(e.key===` `?e.preventDefault():e.key===`Enter`&&!e.repeat&&(e.preventDefault(),this.handleCardClick()))}handleKeyUp(e){this.interactive&&e.target===e.currentTarget&&e.key===` `&&(e.preventDefault(),this.handleCardClick())}renderPointerSvg(t){let n={top:`M6 0L12 6H0L6 0Z`,bottom:`M6 6L0 0H12L6 6Z`,left:`M0 6L6 0V12L0 6Z`,right:`M6 6L0 0V12L6 6Z`},r=t===`top`||t===`bottom`,i=r?12:6,a=r?6:12;return e`
      <svg
        width="${i}"
        height="${a}"
        viewBox="0 0 ${i} ${a}"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="${n[t]}"
          fill="var(--overlay-border-outline-color)"
        />
      </svg>
    `}renderTopPointer(){return this.pointerDirection===`top`?e`
      <div class="pointer-container top">${this.renderPointerSvg(`top`)}</div>
    `:i}renderBottomPointer(){return this.pointerDirection===`bottom`?e`
      <div class="pointer-container bottom">
        ${this.renderPointerSvg(`bottom`)}
      </div>
    `:i}renderLeftPointer(){return this.pointerDirection===`left`?e`
      <div class="pointer-container left">${this.renderPointerSvg(`left`)}</div>
    `:i}renderRightPointer(){return this.pointerDirection===`right`?e`
      <div class="pointer-container right">
        ${this.renderPointerSvg(`right`)}
      </div>
    `:i}renderHeader(){return this.showHeader?e`
      <obc-poi-card-header
        part="header"
        variant=${this.headerVariant}
        index=${this.index}
        cardTitle=${this.cardTitle}
        description=${this.description}
        source=${this.source}
        timestamp=${this.timestamp}
        ?hasLeadingIcon=${this.hasLeadingIcon}
        ?hasCloseButton=${this.hasCloseButton}
      >
        <slot name="leading-icon" slot="leading-icon"></slot>
        <slot name="poi-icon" slot="poi-icon"></slot>
      </obc-poi-card-header>
    `:i}renderAlertLayer(){return!this.interactive||!this.hasAlert?i:e`
      <div class="alert-layer">
        <div class="ring-outer"></div>
        <div class="ring-middle alert"></div>
        <div class="ring-inner"></div>
      </div>
    `}render(){return e`
      <div
        part="wrapper"
        class=${t({wrapper:!0,"hug-content":!this.fixedSize,"fixed-size":this.fixedSize,interactive:this.interactive})}
      >
        ${this.renderTopPointer()}
        <div class="center">
          ${this.renderLeftPointer()}
          <div
            part="content-box"
            class="content-box"
            role=${this.interactive?`button`:i}
            tabindex=${this.interactive?`0`:i}
            aria-disabled=${this.interactive?`false`:i}
            @click=${this.handleCardClick}
            @keydown=${this.handleKeyDown}
            @keyup=${this.handleKeyUp}
          >
            ${this.renderHeader()}
            <div part="content" class="content">
              <slot></slot>
            </div>
            ${this.renderAlertLayer()}
          </div>
          ${this.renderRightPointer()}
        </div>
        ${this.renderBottomPointer()}
      </div>
    `}static{this.styles=o(u)}};s([r({type:String})],f.prototype,`pointerDirection`,void 0),s([r({type:Boolean})],f.prototype,`fixedSize`,void 0),s([r({type:Boolean,attribute:!1})],f.prototype,`showHeader`,void 0),s([r({type:String})],f.prototype,`headerVariant`,void 0),s([r({type:String})],f.prototype,`index`,void 0),s([r({type:String})],f.prototype,`cardTitle`,void 0),s([r({type:String})],f.prototype,`description`,void 0),s([r({type:String})],f.prototype,`source`,void 0),s([r({type:String})],f.prototype,`timestamp`,void 0),s([r({type:Boolean})],f.prototype,`hasLeadingIcon`,void 0),s([r({type:Boolean})],f.prototype,`hasCloseButton`,void 0),s([r({type:Boolean})],f.prototype,`interactive`,void 0),s([r({type:Boolean})],f.prototype,`hasAlert`,void 0),f=s([a(`obc-poi-card`)],f);export{f as ObcPoiCard,l as ObcPoiCardHeaderVariant,d as PointerDirection};