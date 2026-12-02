import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,dr as o,ii as s,mr as c,ni as l,pr as u,ri as d,ti as f,ur as p,yr as m}from"./index-ChT0uVmO.js";import{n as h}from"./events-CaTsrOg-.js";import"./checkbox-item-BttxVwjs.js";import"./navigation-item-group-BqYdi6rD.js";var g=f`* {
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

/* Context Menu Base Styles */
.context-menu {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: var(--container-global-color);
  border-radius: var(--ui-components-context-menu-border-radius);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
  padding: var(--ui-components-context-menu-margin-vertical)
    var(--ui-components-context-menu-margin-horizontal);
  overflow-y: auto;
  min-width: 160px;
  width: fit-content;
  box-sizing: border-box;
}

.title-container {
  display: flex;
  align-items: center;
  align-self: stretch;
  border-bottom: 1px solid var(--border-divider-color);
}

.title-container obc-icon-button::part(icon) {
  color: var(--element-neutral-color);
}

.title-content {
  display: flex;
  padding: 0px var(--ui-components-context-menu-title-label-spacing);
  justify-content: center;
  align-items: center;
  gap: 10px;
  flex: 1 0 0;
}

.title-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  flex: 1 0 0;
}

/* Menu Content Container */
.menu-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.context-menu.type-multi,
.context-menu.type-multi-with-subtitles {
  padding: 0;
  width: max-content;
}

/* Base Menu Item Wrapper Styles */
.menu-item {
  width: 100%;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Nested Checkbox Styles */
.checkbox-item-wrapper.nested {
  padding-left: var(--ui-components-checkbox-nested-item-padding-left);
}

/* Multi-Column Styles */
.multi-content {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.multi-columns {
  display: flex;
  flex-direction: row;
  width: 100%;
}

.columns-container {
  display: flex;
  align-items: flex-start;
  width: max-content;
  flex: 1;
}

/* Standard multi-column layout */
.type-multi .column {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: var(--ui-components-context-menu-margin-vertical)
    var(--ui-components-context-menu-margin-horizontal);
  min-width: 240px;
  width: fit-content;
}

.type-multi .column.column-divider {
  border-left: 1px solid var(--border-divider-color);
}

.type-multi-with-subtitles .columns-container {
  display: flex;
  align-items: stretch;
  width: max-content;
  flex: 1;
}

.type-multi-with-subtitles .column-with-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: none;
  min-width: 240px;
  padding: 0;
  height: 100%; /* Ensure full height */
}

.type-multi-with-subtitles .column-header {
  display: flex;
  height: var(--ui-components-context-menu-touch-target-size);
  align-items: center;
  align-self: stretch;
  width: 100%;
  box-shadow: inset 1px 0 0 0 var(--border-divider-color);
}

.type-multi-with-subtitles .column-header .subtitle-container {
  display: flex;
  padding: 0px var(--ui-components-context-menu-title-label-spacing);
  justify-content: flex-start;
  align-items: center;
  gap: 10px;
  flex: 1 0 0;
}

.type-multi-with-subtitles .column-header-spacer {
  height: var(--ui-components-context-menu-touch-target-size);
  width: 100%;
  user-select: none;
}

/* Remove border from the first column header and spacer */
.type-multi-with-subtitles .column-with-header:first-child .column-header,
.type-multi-with-subtitles
  .column-with-header:first-child
  .column-header-spacer {
  border-left: none;
}

.type-multi-with-subtitles .column-content {
  flex: 1; /* This makes the content area fill remaining space */
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: fit-content;
  min-width: 240px;
  padding: var(--ui-components-context-menu-margin-vertical)
    var(--ui-components-context-menu-margin-horizontal);
  box-shadow: inset 1px 0 0 0 var(--border-divider-color);
}

/* Remove border from the first column */
.type-multi-with-subtitles .column-with-header:first-child .column-content {
  border-left: none;
}

/* Ensure navigation items don't truncate text */
.type-multi-with-subtitles .menu-item {
  width: 100%;
  min-width: 0; /* Allow shrinking */
}

.type-multi-with-subtitles .column-header .subtitle-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  white-space: nowrap;
}

/* You might need to add styles for navigation groups */
obc-navigation-item-group {
  width: 100%;
}

obc-navigation-item-group::part(flyout) {
  /* Style the flyout part if needed */
  width: fit-content;
  min-width: 160px;
}
`,_=a({ContextMenuType:()=>v,ObcContextMenuInput:()=>y}),v=function(e){return e.Regular=`regular`,e.Checkboxes=`checkboxes`,e.NestedCheckboxes=`nested-checkboxes`,e.Flyout=`flyout`,e.Multi=`multi`,e.MultiWithSubtitles=`multi-with-subtitles`,e}({}),y=class extends n{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new m(this),this.type=`regular`,this.options=[],this.selectedValues=[],this.hasTitleBar=!1,this.title=``,this.columnGroups=[],this.itemsPerColumn=5,this.navigator=new u({items:()=>this.getMenuItems(),preferred:()=>this.selectedMenuItem(),setFocusable:(e,t)=>{e.focusable=t}},{orientation:`vertical`,wrap:!1})}updated(){this.navigator.refresh()}getMenuItems(){return Array.from(this.renderRoot.querySelectorAll(`[data-menu-item="true"]`)).filter(e=>e.getClientRects().length>0)}selectedMenuItem(){let e=this.getMenuItems();return this.selectedValues.map(t=>e.find(e=>e.getAttribute(`data-menu-value`)===t)).find(e=>e!==void 0)}focusMenuItem(e){let t=this.getMenuItems();if(t.length===0)return;let n=t[c(e,0,t.length-1)];this.navigator.setActive(n,!0),n.scrollIntoView({block:`nearest`})}focusFirstItem(){this.focusMenuItem(0)}focusLastItem(){let e=this.getMenuItems();e.length!==0&&this.focusMenuItem(e.length-1)}focusSelectedItem(){if(this.getMenuItems().length===0)return;let e=this.selectedMenuItem();e===void 0?this.focusFirstItem():(this.navigator.setActive(e,!0),e.scrollIntoView({block:`nearest`}))}handleKeydown(e){if(this.navigator.handleKeydown(e))e.preventDefault(),this.navigator.activeItem?.scrollIntoView({block:`nearest`});else if(this.getMenuItems().length!==0)switch(e.key){case`ArrowDown`:e.preventDefault(),this.focusFirstItem();break;case`ArrowUp`:e.preventDefault(),this.focusLastItem();break;case`Home`:e.preventDefault(),this.focusFirstItem();break;case`End`:e.preventDefault(),this.focusLastItem();break;case`Escape`:if(this.softDismiss)break;e.preventDefault(),this.dispatchEvent(new CustomEvent(`close`))}}get isMultiSelect(){return this.multiSelect===void 0?[`checkboxes`,`nested-checkboxes`,`multi`,`multi-with-subtitles`].includes(this.type):this.multiSelect}get isPerGroupSingleSelect(){return this.isMultiSelect?!1:this.selectPerGroup===void 0?this.type===`flyout`:this.selectPerGroup}getGroupForValue(e){if(this.type===`multi-with-subtitles`&&this.columnGroups.length)for(let t of this.columnGroups){let n=Math.max(t.columns,Math.ceil(t.options.length/this.itemsPerColumn)),r=this.chunkArray(t.options,this.itemsPerColumn,n);for(let n=0;n<r.length;++n)if(r[n].some(t=>t.value===e))return`${t.title}___${n}`}else if(this.type===`multi`&&this.itemsPerColumn>0){let t=this.chunkArray(this.options,this.itemsPerColumn);for(let n=0;n<t.length;++n)if(t[n].some(t=>t.value===e))return`column-${n}`}else if(this.type===`flyout`&&this.options.length){for(let t of this.options)if(t.children?.some(t=>t.value===e)||t.value===e)return t.value}}handleCheckboxChange(e,t){let{status:n}=t.detail,r;if(this.selectPerGroup&&(this.type===`multi`||this.type===`multi-with-subtitles`)){let t=this.getGroupForValue(e.value);r=[...this.selectedValues.filter(e=>this.getGroupForValue(e)!==t),...n===`checked`?[e.value]:[]]}else r=n===`checked`?[...this.selectedValues,e.value]:this.selectedValues.filter(t=>t!==e.value);b(this.selectedValues,r)||this.updateSelection(r)}handleMenuItemClick(e,t){if(t.preventDefault(),this.dispatchEvent(new CustomEvent(`item-click`,{detail:{value:e.value,option:e}})),e.children?.length)return;let n;if(this.isPerGroupSingleSelect){let t=this.getGroupForValue?this.getGroupForValue(e.value):void 0;n=this.selectedValues.find(e=>this.getGroupForValue(e)===t)===e.value?this.selectedValues.filter(t=>t!==e.value):[...this.selectedValues.filter(e=>this.getGroupForValue(e)!==t),e.value]}else n=this.selectedValues.includes(e.value)?[]:[e.value];b(this.selectedValues,n)||this.updateSelection(n)}updateSelection(e){this.selectedValues=e;let t=[],n=r=>r.forEach(r=>{e.includes(r.value)&&t.push(r),r.children&&n(r.children)});n(this.options),this.dispatchEvent(new CustomEvent(`change`,{detail:{selectedValues:e,selectedOptions:t}}))}handleCloseClick(e){e.preventDefault(),this.dispatchEvent(new CustomEvent(`close`))}isOptionSelected(e){return this.selectedValues.includes(e)}renderTitleBar(){return this.hasTitleBar?e`
      <div class="title-container">
        <div class="title-content">
          <div class="title-text">${this.title}</div>
        </div>
        <obc-icon-button
          variant="flat"
          @click=${this.handleCloseClick}
          aria-label="Close menu"
          .focusable=${!1}
        >
          <obi-close-google></obi-close-google>
        </obc-icon-button>
      </div>
    `:i}renderRegularItems(){return this.options.map(e=>this.renderNavItem(e))}renderCheckboxItems(){return this.options.map(t=>{let n=this.isOptionSelected(t.value),r=this.type===`nested-checkboxes`&&t.level&&t.level>1?(t.level-1)*16:0;return e`<div
        class="menu-item checkbox-item-wrapper"
        style=${r?`padding-left:${r}px`:``}
      >
        <obc-checkbox-item
          data-menu-item="true"
          data-menu-value=${t.value}
          .label=${t.label}
          .status=${n?`checked`:`unchecked`}
          @expand-toggle=${h}
          @change=${e=>this.handleCheckboxChange(t,e)}
        ></obc-checkbox-item>
      </div>`})}renderNavItem(t){let n=this.isOptionSelected(t.value),r=t.level?(t.level-1)*16:0;return e`<div
      class="menu-item navigation-item-wrapper"
      style=${r?`padding-left:${r}px`:``}
    >
      <obc-navigation-item
        data-menu-item="true"
        data-menu-value=${t.value}
        .label=${t.label}
        .checked=${n}
        .variant=${o.Full}
        @click=${e=>this.handleMenuItemClick(t,e)}
        .itemRole=${p.MenuItemRadio}
        ?hasIcon=${!!t.icon}
      >
        ${t.icon?e`<div slot="icon">${t.icon}</div>`:i}
      </obc-navigation-item>
    </div>`}renderFlyoutChildren(t){return this.isMultiSelect?t.map(t=>{let n=this.isOptionSelected(t.value);return e`<div class="menu-item checkbox-item-wrapper">
          <obc-checkbox-item
            data-menu-item="true"
            data-menu-value=${t.value}
            .label=${t.label}
            .status=${n?`checked`:`unchecked`}
            @expand-toggle=${h}
            @change=${e=>this.handleCheckboxChange(t,e)}
          ></obc-checkbox-item>
        </div>`}):t.map(t=>{let n=this.isOptionSelected(t.value);return e`<obc-navigation-item
        data-menu-item="true"
        data-menu-value=${t.value}
        .label=${t.label}
        .checked=${n}
        .variant=${o.Full}
        @click=${e=>this.handleMenuItemClick(t,e)}
        .itemRole=${p.MenuItemRadio}
        ?hasIcon=${!!t.icon}
      >
        ${t.icon?e`<div slot="icon">${t.icon}</div>`:i}
      </obc-navigation-item>`})}async refreshAfterDisclosure(e){await e.updateComplete,await this.updateComplete,this.navigator.refresh()}handleFlyoutGroupClick(e,t){t.preventDefault(),this.refreshAfterDisclosure(t.currentTarget),this.dispatchEvent(new CustomEvent(`item-click`,{detail:{value:e.value,option:e}}))}renderFlyoutItems(){return this.options.map(t=>{let n=this.isOptionSelected(t.value);return t.children?.length?e`<obc-navigation-item-group
          data-menu-item="true"
          data-menu-value=${t.value}
          .label=${t.label}
          .checked=${n}
          .variant=${o.Full}
          .hug=${!0}
          .hasIcon=${!!t.icon}
          @click=${e=>this.handleFlyoutGroupClick(t,e)}
          @open=${e=>{this.shadowRoot?.querySelectorAll(`obc-navigation-item-group`).forEach(e=>{let n=e;n.label!==t.label&&n.close()}),this.refreshAfterDisclosure(e.currentTarget)}}
        >
          ${t.icon?e`<div slot="icon">${t.icon}</div>`:i}
          ${this.renderFlyoutChildren(t.children)}
        </obc-navigation-item-group>`:this.renderNavItem(t)})}renderMultiColumnItems(){let t=t=>t.length?this.isMultiSelect&&!this.selectPerGroup?t.map(t=>{let n=this.isOptionSelected(t.value);return e`<div class="menu-item checkbox-item-wrapper">
            <obc-checkbox-item
              data-menu-item="true"
              data-menu-value=${t.value}
              .label=${t.label}
              .status=${n?`checked`:`unchecked`}
              @expand-toggle=${h}
              @change=${e=>this.handleCheckboxChange(t,e)}
            ></obc-checkbox-item>
          </div>`}):t.map(e=>this.renderNavItem(e)):i;if(this.type===`multi-with-subtitles`){if(!this.columnGroups.length){let n=this.chunkArray(this.options,this.itemsPerColumn);return e`<div class="multi-content">
          <div class="multi-columns">
            <div class="columns-container">
              ${n.map((n,r)=>e`<div
                    class="column-with-header ${r?`column-divider`:``}"
                  >
                    <div class="column-header">
                      <div class="subtitle-container">
                        <div class="subtitle-text">Group ${r+1}</div>
                      </div>
                    </div>
                    <div class="column-content">${t(n)}</div>
                  </div>`)}
            </div>
          </div>
        </div>`}let n=[];return this.columnGroups.forEach((e,t)=>{let r=Math.ceil(e.options.length/this.itemsPerColumn),i=Math.max(e.columns,r);this.chunkArray(e.options,this.itemsPerColumn,i).forEach((r,i)=>{n.push({options:r,groupTitle:e.title,isFirstInGroup:i===0,isFirstGroup:t===0,colIdx:i})})}),e`<div class="multi-content">
        <div class="multi-columns">
          <div class="columns-container">
            ${n.map(n=>e`<div
                  class="column-with-header ${!n.isFirstGroup&&n.isFirstInGroup?`column-divider`:``}"
                >
                  ${n.isFirstInGroup?e`<div class="column-header">
                          <div class="subtitle-container">
                            <div class="subtitle-text">${n.groupTitle}</div>
                          </div>
                        </div>`:e`<div class="column-header-spacer"></div>`}
                  <div class="column-content">${t(n.options)}</div>
                </div>`)}
          </div>
        </div>
      </div>`}let n=this.chunkArray(this.options,this.itemsPerColumn);return e`<div class="multi-content">
      <div class="multi-columns">
        ${n.map((n,r)=>e`<div class="column ${r?`column-divider`:``}">
              ${t(n)}
            </div>`)}
      </div>
    </div>`}chunkArray(e,t,n){if(n){let r=Array.from({length:n},()=>[]);return e.forEach((e,n)=>r[Math.floor(n/t)].push(e)),r}let r=[];for(let n=0;n<e.length;n+=t)r.push(e.slice(n+0,n+t));return r}renderMenuContent(){switch(this.type){case`checkboxes`:case`nested-checkboxes`:return this.renderCheckboxItems();case`flyout`:return this.renderFlyoutItems();case`multi`:case`multi-with-subtitles`:return this.renderMultiColumnItems();default:return this.renderRegularItems()}}render(){return e`<div
      class=${t({"context-menu":!0,[`type-${this.type}`]:!0,"has-title":this.hasTitleBar})}
      tabindex="-1"
      role="menu"
      aria-label=${this.hasTitleBar?this.title:`Context menu`}
      @keydown=${this.handleKeydown}
      @focusin=${e=>this.navigator.handleFocusin(e)}
    >
      ${this.renderTitleBar()}
      <div class="menu-content">${this.renderMenuContent()}</div>
    </div>`}static{this.styles=l(g)}};d([r({type:Boolean})],y.prototype,`softDismiss`,void 0),d([r({type:Boolean})],y.prototype,`open`,void 0),d([r({type:String})],y.prototype,`type`,void 0),d([r({type:Array})],y.prototype,`options`,void 0),d([r({type:Array})],y.prototype,`selectedValues`,void 0),d([r({type:Boolean})],y.prototype,`hasTitleBar`,void 0),d([r({type:String})],y.prototype,`title`,void 0),d([r({type:Array})],y.prototype,`columnGroups`,void 0),d([r({type:Number})],y.prototype,`itemsPerColumn`,void 0),d([r({type:Boolean})],y.prototype,`multiSelect`,void 0),d([r({type:Boolean,reflect:!0})],y.prototype,`selectPerGroup`,void 0),y=d([s(`obc-context-menu-input`)],y);function b(e,t){if(e.length!==t.length)return!1;let n=new Set(e);return t.every(e=>n.has(e))}export{_ as n,v as t};