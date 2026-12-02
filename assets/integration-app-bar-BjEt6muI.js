import{$r as e,Xr as t,ii as n,ni as r,ri as i,ti as a}from"./index-ChT0uVmO.js";var o=a`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: var(--app-components-topbar-touch-target-size);
  padding: 0 var(--app-components-topbar-margin-global);
  background: var(--integration-container-global-color);
  box-shadow: var(--shadow-flat);
}

.wrapper .left-side {
    display: flex;
    gap: var(--app-components-app-menu-app-button-spacing);
    justify-self: start;
  }

.wrapper .right-side {
    display: flex;
    gap: var(--app-components-app-menu-app-button-spacing);
    justify-self: end;
  }

.wrapper .center {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(
      var(--obc-integration-app-bar-app-width, max-content),
      1fr
    );
    gap: var(--app-components-app-menu-app-button-spacing);
    justify-content: center;
  }

/* Svelte wrappers add a slot container that must not become a grid item. */
slot[name="apps"]::slotted(:not(obc-app-button)) {
  display: contents;
}
`,s=class extends t{render(){return e`
      <div class="wrapper">
        <div class="left-side"></div>
        <div class="center">
          <slot name="apps"></slot>
        </div>
        <div class="right-side"></div>
      </div>
    `}static{this.styles=r(o)}};s=i([n(`obc-integration-app-bar`)],s);export{s as ObcIntegrationAppBar};