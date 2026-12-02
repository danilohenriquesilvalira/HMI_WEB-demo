import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ni as a,qr as o,ri as s,ti as c,xr as l}from"./index-thUkKZhw.js";var u=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

[part="children"] {
  display: block;
}

[part="children"][hidden] {
  display: none;
}
`,d=class extends t{constructor(...e){super(...e),this.label=`Group`,this.branches=[],this.expanded=!1,this.checked=!1,this.disabled=!1,this.hasIcon=!0,this.terminalType=l.regular}onHeaderToggle(e){this.expanded=e.detail,this.dispatchEvent(new CustomEvent(`expand-toggle`,{detail:this.expanded}))}close(){this.expanded=!1,this.querySelectorAll(`obc-tree-navigation-group`).forEach(e=>e.close())}focus(e){this.headerItem?.focus(e)}render(){return e`
      <obc-tree-navigation-item
        part="header"
        .label=${this.label}
        .branches=${this.branches}
        expandable
        ?expanded=${this.expanded}
        ?checked=${this.checked}
        ?disabled=${this.disabled}
        .hasLeadingIcon=${this.hasIcon}
        .terminalType=${this.terminalType}
        .alerts=${this.expanded?void 0:this.alerts}
        .href=${this.href}
        @expand-toggle=${this.onHeaderToggle}
      >
        ${this.hasIcon?e`<slot name="icon" slot="icon"></slot>`:r}
      </obc-tree-navigation-item>
      <div part="children" role="group" ?hidden=${!this.expanded}>
        <slot></slot>
      </div>
    `}static{this.styles=a(u)}};s([n({type:String})],d.prototype,`label`,void 0),s([n({type:Array})],d.prototype,`branches`,void 0),s([n({type:Boolean,reflect:!0})],d.prototype,`expanded`,void 0),s([n({type:Boolean,reflect:!0})],d.prototype,`checked`,void 0),s([n({type:Boolean,reflect:!0})],d.prototype,`disabled`,void 0),s([n({type:Boolean,attribute:!1})],d.prototype,`hasIcon`,void 0),s([n({type:String})],d.prototype,`terminalType`,void 0),s([n({type:Object})],d.prototype,`alerts`,void 0),s([n({type:String})],d.prototype,`href`,void 0),s([o(`obc-tree-navigation-item`)],d.prototype,`headerItem`,void 0),d=s([i(`obc-tree-navigation-group`)],d);export{d as ObcTreeNavigationGroup};