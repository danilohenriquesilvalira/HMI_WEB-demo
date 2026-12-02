import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,ai as o,dr as s,ii as c,ni as l,qr as u,ri as d,ti as f,xr as p}from"./index-BM83JqvP.js";var m=f`* {
  -webkit-tap-highlight-color: transparent;
}

#group-item {
  anchor-name: --group-item;
}

* {
  box-sizing: border-box;
}

#flyout-wrapper {
  display: none;
  position: fixed;
  position-anchor: --group-item;
  left: calc(
    anchor(right) +
      var(--app-components-navigation-menu-footer-margin-horizontal)
  );
  min-width: 320px;
  top: var(--obc-navigation-item-flyout-top, 0px);
  bottom: 0;
  height: auto;
  margin: 0;
  border: none;
  outline: none;
}

#flyout-wrapper .content {
    display: flex;
    flex-direction: column;
    background: var(--container-global-color);
    padding: var(--app-components-navigation-menu-margin-vertical)
      var(--app-components-navigation-menu-margin-horizontal);
    height: 100%;
  }

#flyout-wrapper.open {
    display: block;
  }

#flyout-wrapper:not(.hug) {
    border-left: 1px solid var(--border-outline-color);
  }

#flyout-wrapper.hug {
    position: absolute;
    top: calc(anchor(top) - var(--ui-components-context-menu-margin-vertical));
    bottom: auto;
    height: auto;
    left: calc(
      anchor(right) +
        var(--app-components-navigation-menu-footer-margin-horizontal) + 1px
    );
  }

#flyout-wrapper.hug .content {
      padding: var(--ui-components-context-menu-margin-vertical)
        var(--ui-components-context-menu-margin-horizontal);
      border-radius: var(--ui-components-context-menu-border-radius);
    }

#flyout-wrapper.hug.compact {
      left: calc(anchor(right) + 1px);
    }

#flyout-wrapper.hug.compact {
    top: calc(
      anchor(top) - var(--ui-components-context-menu-margin-vertical) +
        var(
          --menu-navigation-components-navigation-item-margin-vertical-icon-button
        )
    );
  }

#flyout-wrapper:not(.hug)::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 1px;
    box-shadow: var(--shadow-flat);
    z-index: -1;
  }

#flyout-wrapper {

  anchor-name: --flyout-wrapper;
}

.shadow.open.hug {
  position-anchor: --flyout-wrapper;
  content: "";
  position: absolute;
  top: anchor(top);
  left: anchor(left);
  right: anchor(right);
  bottom: anchor(bottom);
  box-shadow: var(--shadow-floating);
  border-radius: var(--ui-components-context-menu-border-radius);
  z-index: -1;
}

.content {
  display: flex;
  flex-direction: column;
}

[part="children"] {
  display: block;
}

[part="children"][hidden] {
  display: none;
}
`,h=o({ObcNavigationItemGroup:()=>g}),g=class extends r{constructor(...e){super(...e),this.label=`Label`,this.checked=!1,this.variant=s.Full,this.hug=!1,this.hasIcon=!1,this.treeMode=!1,this.treeBranches=[],this.terminalType=p.regular,this.defaultOpen=!1,this.focusable=!0,this.openContainer=!1}firstUpdated(){this.defaultOpen&&(this.openContainer=!0)}get expanded(){return this.openContainer}onClickGroup(){this.openContainer?this.close():this.open()}open(){this.openContainer=!0,this.dispatchEvent(new CustomEvent(`open`))}close(){this.openContainer=!1,this.querySelectorAll(`obc-navigation-item-group`).forEach(e=>{e.close()})}focus(e){this.groupItem?.focus(e)}render(){return this.treeMode?e`
        <obc-tree-navigation-item
          part="header"
          .label=${this.label}
          .branches=${this.treeBranches}
          expandable
          ?expanded=${this.openContainer}
          ?checked=${this.checked}
          .hasLeadingIcon=${this.hasIcon}
          .terminalType=${this.terminalType}
          .alerts=${this.expanded?void 0:this.alerts}
          @expand-toggle=${this.onClickGroup}
        >
          ${this.hasIcon?e`<slot name="icon" slot="icon"></slot>`:a}
        </obc-tree-navigation-item>
        <div part="children" role="group" ?hidden=${!this.openContainer}>
          <slot></slot>
        </div>
      `:e`
      <obc-navigation-item
        @click=${this.onClickGroup}
        .focusable=${this.focusable}
        .checked=${this.checked}
        .groupSelected=${this.openContainer}
        .href=${this.href}
        .label=${this.label}
        .variant=${this.variant}
        group
        id="group-item"
        ?hasIcon=${this.hasIcon}
      >
        ${this.hasIcon?e`<slot name="icon" slot="icon"></slot>`:a}
      </obc-navigation-item>
      <div
        part="flyout"
        id="flyout-wrapper"
        class=${n({hug:this.hug,[this.variant]:!0,open:this.openContainer})}
      >
        <div class="content">
          <slot></slot>
        </div>
      </div>
      <div
        class=${n({shadow:!0,open:this.openContainer,hug:this.hug})}
      ></div>
    `}static{this.styles=l(m)}};d([i({type:String})],g.prototype,`label`,void 0),d([i({type:String})],g.prototype,`href`,void 0),d([i({type:Boolean})],g.prototype,`checked`,void 0),d([i({type:String})],g.prototype,`variant`,void 0),d([i({type:Boolean})],g.prototype,`hug`,void 0),d([i({type:Boolean})],g.prototype,`hasIcon`,void 0),d([i({type:Boolean})],g.prototype,`treeMode`,void 0),d([i({type:Array})],g.prototype,`treeBranches`,void 0),d([i({type:String})],g.prototype,`terminalType`,void 0),d([i({type:Object})],g.prototype,`alerts`,void 0),d([i({type:Boolean})],g.prototype,`defaultOpen`,void 0),d([i({type:Boolean,attribute:!1})],g.prototype,`focusable`,void 0),d([t()],g.prototype,`openContainer`,void 0),d([u(`obc-navigation-item, obc-tree-navigation-item`)],g.prototype,`groupItem`,void 0),g=d([c(`obc-navigation-item-group`)],g);export{h as t};