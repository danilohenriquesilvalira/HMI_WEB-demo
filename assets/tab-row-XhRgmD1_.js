import{$r as e,Cr as t,Tr as n,Xr as r,Yr as i,Zr as a,er as o,ii as s,ni as c,pr as l,ri as u,ti as d,wr as f}from"./index-thUkKZhw.js";import"./icon-placeholder-BLSyH49W.js";import"./icon-up-iec-D5kgdBMO.js";import"./tab-item-C91UzZub.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  flex: 1;
  width: 100%;
}

.wrapper {
  display: flex;
  align-items: center;
  flex-direction: row;
  width: 100%;
}

.tabs {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  min-width: 0; /* the tabs shrink below their 240px basis, as they did as direct children of .wrapper */
}

.tabs.hug {
  flex: 0 1 auto; /* hugging tabs keep the add button right after the last tab */
}

.add-new-tab {
  flex-shrink: 0;
  box-shadow:
    -1px 0 0 0 var(--border-outline-color),
    0 1px 0 0 var(--border-outline-color);
}

.wrapper obc-tab-item:not([checked]) {
  box-shadow: 0 1px 0 0 var(--border-divider-color);
  background-color: var(--container-section-color);
}

.wrapper obc-icon-button {
  background-color: var(--container-section-color);
}
`,m=class extends r{constructor(...e){super(...e),this.tabs=[],this.selectedTabId=``,this.hasClose=!1,this.centerContent=!1,this.hug=!1,this.showSubtitle=!1,this.hasAddNewTab=!1,this.hasPanels=!1,this.label=`Tabs`,this.navigator=new l({items:()=>this.tabItems(),isDisabled:e=>e.disabled,preferred:()=>this.tabItems().find(e=>e.checked),setFocusable:(e,t)=>{e.focusable=t}},{orientation:`horizontal`})}tabItems(){return Array.from(this.shadowRoot?.querySelectorAll(`obc-tab-item`)??[])}handleKeydown(e){this.navigator.handleKeydown(e)&&e.preventDefault()}updated(){this.navigator.refresh();let e=Array.from(this.shadowRoot?.querySelectorAll(`.panel`)??[]);this.tabItems().forEach((t,n)=>{t.panel=e[n]??null})}handleTabClick(e,t){e.stopPropagation();let n=this.tabs.findIndex(e=>e.id===t);n!==-1&&(this.selectedTabId=this.tabs[n].id,this.dispatchEvent(new CustomEvent(`tab-selected`,{detail:{tab:this.tabs[n],id:t,index:n},bubbles:!0,composed:!0})))}handleTabClose(e,t){e.stopPropagation();let n=this.tabs.findIndex(e=>e.id===t);if(n===-1)return;let r=this.tabs[n],i=this.tabItems()[n]?.matches(`:focus-within`);if(this.tabs=[...this.tabs.slice(0,n),...this.tabs.slice(n+1)],r.id===this.selectedTabId&&this.tabs.length){let e=Math.min(n,this.tabs.length-1);this.selectedTabId=this.tabs[e].id}this.dispatchEvent(new CustomEvent(`tab-closed`,{detail:{tab:r,id:r.id,index:n},bubbles:!0,composed:!0})),i&&this.focusAfterClose(n)}async focusAfterClose(e){await this.updateComplete;let t=this.tabItems(),n=t.slice(e).find(e=>!e.disabled)??t.slice(0,e).reverse().find(e=>!e.disabled);n&&this.navigator.setActive(n,!0)}handleAddNewTab(){this.dispatchEvent(new CustomEvent(`add-new-tab`,{bubbles:!0,composed:!0}))}renderTab(n,r){let i=r===0,a=this.selectedTabId===this.tabs[r-1]?.id,o=n.id===this.selectedTabId,s=n.showSubtitle??this.showSubtitle,c=[...new Set((n.badges??[]).map(e=>e.iconSlotName).filter(e=>e!==void 0))];return(n.showLeadingBadgeIcon??!1)&&!c.includes(`badge-icon`)&&c.push(`badge-icon`),e`
      <obc-tab-item
        .title=${n.title}
        .subtitle=${n.subtitle??``}
        .showSubtitle=${s}
        .checked=${o}
        .hasClose=${this.hasClose}
        .hasLeadingIcon=${n.hasLeadingIcon??!0}
        .hasTitle=${!0}
        .hasDivider=${!i&&!a}
        .hug=${this.hug}
        .centerContent=${this.centerContent}
        .disabled=${n.disabled||!1}
        .badges=${n.badges??[]}
        .hasBadge=${n.hasBadge||!1}
        .badgeCount=${n.badgeCount||0}
        .badgeType=${n.badgeType??f.regular}
        .badgeSize=${n.badgeSize??t.regular}
        .badgeShowNumber=${n.badgeShowNumber??!0}
        .showLeadingBadgeIcon=${n.showLeadingBadgeIcon||!1}
        @tab-click=${e=>this.handleTabClick(e,n.id)}
        @tab-close=${e=>this.handleTabClose(e,n.id)}
      >
        ${n.hasLeadingIcon===!1?``:e`
                <slot name="tab-${n.id}-icon" slot="leading-icon">
                  <obi-placeholder></obi-placeholder>
                </slot>
              `}
        <span slot="title">${n.title}</span>
        ${c.map(t=>e`
            <slot name="tab-${n.id}-${t}" slot=${t}>
              <obi-placeholder></obi-placeholder>
            </slot>
          `)}
      </obc-tab-item>
    `}render(){return e`
      <div class="wrapper">
        <div
          class=${n({tabs:!0,hug:this.hug})}
          role="tablist"
          aria-label=${this.label}
          @keydown=${this.handleKeydown}
          @focusin=${e=>this.navigator.handleFocusin(e)}
        >
          ${o(this.tabs,e=>e.id,(e,t)=>this.renderTab(e,t))}
        </div>
        ${this.hasAddNewTab?e`
                <obc-icon-button
                  class="add-new-tab"
                  variant="flat"
                  @click=${this.handleAddNewTab}
                  aria-label="Add new tab"
                >
                  <obi-up-iec></obi-up-iec>
                </obc-icon-button>
              `:``}
      </div>
      ${this.hasPanels?this.renderPanels():a}
    `}renderPanels(){return o(this.tabs,e=>e.id,t=>e`
        <div
          class="panel"
          role="tabpanel"
          aria-label=${t.title}
          tabindex="0"
          ?hidden=${t.id!==this.selectedTabId}
        >
          <slot name="tab-${t.id}-panel"></slot>
        </div>
      `)}static{this.styles=c(p)}};u([i({type:Array})],m.prototype,`tabs`,void 0),u([i({type:String,attribute:`selected-tab-id`})],m.prototype,`selectedTabId`,void 0),u([i({type:Boolean,attribute:`has-close`})],m.prototype,`hasClose`,void 0),u([i({type:Boolean})],m.prototype,`centerContent`,void 0),u([i({type:Boolean})],m.prototype,`hug`,void 0),u([i({type:Boolean,attribute:`show-subtitle`})],m.prototype,`showSubtitle`,void 0),u([i({type:Boolean,attribute:`has-add-new-tab`})],m.prototype,`hasAddNewTab`,void 0),u([i({type:Boolean,attribute:`has-panels`})],m.prototype,`hasPanels`,void 0),u([i({type:String})],m.prototype,`label`,void 0),m=u([s(`obc-tab-row`)],m);export{m as ObcTabRow};