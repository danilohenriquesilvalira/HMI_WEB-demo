import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o,yr as s}from"./index-BM83JqvP.js";import"./icon-search-mE1xeNml.js";import{n as c}from"./events-CWaU2IYv.js";import"./app-button-CcVTF2X6.js";import"./text-input-field-CmjU2oHg.js";var l=o`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

.card {
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  display: flex;
  flex-direction: column;
  padding: var(--app-components-app-menu-padding-vertical)
    var(--app-components-app-menu-margin-horizontal);
  box-sizing: border-box;
  width: fit-content;
}

.card .main-apps {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0 var(--app-components-app-menu-app-button-spacing);
    padding: var(--app-components-app-menu-padding-vertical)
      var(--app-components-app-menu-padding-horizontal);
    justify-items: center;
  }
`,u=class extends t{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new s(this)}onSearchInput(e){this.dispatchEvent(new CustomEvent(`search`,{detail:e.target.value}))}render(){return e`
      <div class="card">
        <obc-text-input-field
          placeholder="Search"
          @input=${this.onSearchInput}
          @change=${c}
          @clear=${c}
          hasLeadingIcon
        >
          <obi-search slot="leading-icon"></obi-search>
        </obc-text-input-field>
        <div class="main-apps">
          <slot></slot>
        </div>
      </div>
    `}static{this.styles=i(l)}};a([n({type:Boolean})],u.prototype,`softDismiss`,void 0),a([n({type:Boolean})],u.prototype,`open`,void 0),u=a([r(`obc-app-menu`)],u);export{u as ObcAppMenu};