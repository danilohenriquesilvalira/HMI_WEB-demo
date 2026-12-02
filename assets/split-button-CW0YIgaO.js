import{$n as e,$r as t,Jr as n,Tr as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,qr as l,ri as u,ti as d}from"./index-BEPnIv44.js";import{t as f}from"./context-menu-input-BPcTOFIr.js";import"./menu-button-Cg2PReg6.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  position: relative;
  display: flex;
  align-items: stretch;
  width: fit-content;

  anchor-name: --split-button-anchor;
}

.wrapper.full-width {
    width: 100%;
  }

.primary-button {
  flex: 1;
}

.primary-button::part(visible-wrapper) {
  border-right: none;
  flex: 1;
}

.primary-button::part(wrapper) {
  padding-left: var(--split-button-padding-left, 8px);
  display: flex;
  flex-grow: 1;
}

/* Context menu positioning */
.positioned-menu {
  position: fixed;
  position-anchor: --split-button-anchor;
  left: calc(anchor(right) - var(--ui-components-button-touch-target-size));
  top: anchor(bottom);
}

.wrapper.open-top .positioned-menu {
    bottom: anchor(top);
    top: unset;
  }

.dropdown-button::part(visible-wrapper) {
  box-sizing: border-box;
}
`,m=class extends i{constructor(...e){super(...e),this.label=`Split Button`,this.hasIcon=!1,this.options=[],this.selectedValues=[],this.menuType=f.Regular,this.itemsPerColumn=5,this.hasTitleBar=!1,this.menuTitle=``,this.dropdownLabel=`More options`,this.fullWidth=!1,this.disabled=!1,this.openTop=!1,this.columnGroups=[],this.isDropdownOpen=!1,this.restoreFocusOnClose=!1,this.menuFocusStrategy=`selected`,this.handlePrimaryClick=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`click`,{detail:{action:`primary`}}))},this.handleDropdownClick=e=>{e.stopPropagation(),this.isDropdownOpen=!this.isDropdownOpen,this.dispatchEvent(new CustomEvent(`click`,{detail:{action:`dropdown`}})),this.isDropdownOpen?(window.addEventListener(`pointerdown`,this.closeOnOutside),this.focusMenuAfterOpen()):window.removeEventListener(`pointerdown`,this.closeOnOutside)},this.handleDropdownKeydown=e=>{if(!this.disabled)switch(e.key){case`ArrowDown`:e.preventDefault(),this.menuFocusStrategy=`first`,this.isDropdownOpen?this.menu?.focusFirstItem():(this.isDropdownOpen=!0,window.addEventListener(`pointerdown`,this.closeOnOutside),this.focusMenuAfterOpen());break;case`ArrowUp`:e.preventDefault(),this.menuFocusStrategy=`last`,this.isDropdownOpen?this.menu?.focusLastItem():(this.isDropdownOpen=!0,window.addEventListener(`pointerdown`,this.closeOnOutside),this.focusMenuAfterOpen());break;case`Home`:e.preventDefault(),this.menuFocusStrategy=`first`,this.isDropdownOpen?this.menu?.focusFirstItem():(this.isDropdownOpen=!0,window.addEventListener(`pointerdown`,this.closeOnOutside),this.focusMenuAfterOpen());break;case`End`:e.preventDefault(),this.menuFocusStrategy=`last`,this.isDropdownOpen?this.menu?.focusLastItem():(this.isDropdownOpen=!0,window.addEventListener(`pointerdown`,this.closeOnOutside),this.focusMenuAfterOpen())}},this.closeOnOutside=e=>{this.contains(e.target)||(this.isDropdownOpen=!1,window.removeEventListener(`pointerdown`,this.closeOnOutside))},this.handleMenuItemClick=e=>{let{option:t}=e.detail;this.menuType===f.Flyout&&t.children&&t.children.length||this.handleMenuClose()},this.handleMenuClose=()=>{this.restoreFocusOnClose=!0,this.isDropdownOpen=!1,window.removeEventListener(`pointerdown`,this.closeOnOutside),queueMicrotask(()=>{this.restoreFocusOnClose&&(this.restoreFocusOnClose=!1,this.dropdownButton?.focus())})}}async focusMenuAfterOpen(){await this.updateComplete,this.isDropdownOpen&&(this.menuFocusStrategy===`last`?this.menu?.focusLastItem():this.menuFocusStrategy===`first`?this.menu?.focusFirstItem():this.menu?.focusSelectedItem(),this.menuFocusStrategy=`selected`)}get isMultiSelect(){return this.multiSelect===void 0?[f.Checkboxes,f.NestedCheckboxes,f.Multi,f.MultiWithSubtitles].includes(this.menuType):this.multiSelect}handleMenuChange(e){this.selectedValues=e.detail.selectedValues,this.dispatchEvent(new CustomEvent(`change`,{detail:e.detail})),this.handleMenuClose()}disconnectedCallback(){window.removeEventListener(`pointerdown`,this.closeOnOutside),super.disconnectedCallback()}render(){return t`
      <div
        class=${r({wrapper:!0,"full-width":this.fullWidth,"is-open":this.isDropdownOpen,"open-top":this.openTop})}
      >
        <obc-button
          class="primary-button"
          .variant=${`normal`}
          .segmentPosition=${e.start}
          .showLeadingIcon=${this.hasIcon}
          .disabled=${this.disabled}
          @click=${this.handlePrimaryClick}
          .fullWidth=${this.fullWidth}
        >
          ${this.hasIcon?t`<slot name="icon" slot="leading-icon"></slot>`:o}
          ${this.label}
        </obc-button>

        <obc-icon-button
          class="dropdown-button"
          .variant=${`normal`}
          .cornerRight=${!0}
          .disabled=${this.disabled}
          .activated=${this.isDropdownOpen}
          aria-label=${this.dropdownLabel}
          @click=${this.handleDropdownClick}
          @keydown=${this.handleDropdownKeydown}
          aria-expanded=${this.isDropdownOpen}
          aria-haspopup="menu"
        >
          <obi-arrow-flyout-google></obi-arrow-flyout-google>
        </obc-icon-button>

        <!-- Context Menu -->
        ${this.isDropdownOpen&&this.options.length>0?t`
            <obc-context-menu-input
              class="positioned-menu"
              .options=${this.options}
              .selectedValues=${this.selectedValues}
              .type=${this.menuType}
              .multiSelect=${this.isMultiSelect}
              .selectPerGroup=${!0}
              .hasTitleBar=${this.hasTitleBar}
              .title=${this.menuTitle}
              .columnGroups=${this.columnGroups}
              .itemsPerColumn=${this.itemsPerColumn}
              @change=${this.handleMenuChange}
              @close=${this.handleMenuClose}
              @item-click=${this.handleMenuItemClick}
            /></obc-context-menu-input>
            `:o}
      </div>
    `}static{this.styles=c(p)}};u([a({type:String})],m.prototype,`label`,void 0),u([a({type:Boolean})],m.prototype,`hasIcon`,void 0),u([a({type:Array})],m.prototype,`options`,void 0),u([a({type:Array})],m.prototype,`selectedValues`,void 0),u([a({type:String})],m.prototype,`menuType`,void 0),u([a({type:Boolean})],m.prototype,`multiSelect`,void 0),u([a({type:Boolean})],m.prototype,`selectPerGroup`,void 0),u([a({type:Number})],m.prototype,`itemsPerColumn`,void 0),u([a({type:Boolean})],m.prototype,`hasTitleBar`,void 0),u([a({type:String})],m.prototype,`menuTitle`,void 0),u([a({type:String})],m.prototype,`dropdownLabel`,void 0),u([a({type:Boolean})],m.prototype,`fullWidth`,void 0),u([a({type:Boolean})],m.prototype,`disabled`,void 0),u([a({type:Boolean})],m.prototype,`openTop`,void 0),u([a({type:Array})],m.prototype,`columnGroups`,void 0),u([n()],m.prototype,`isDropdownOpen`,void 0),u([l(`obc-context-menu-input`)],m.prototype,`menu`,void 0),u([l(`.dropdown-button`)],m.prototype,`dropdownButton`,void 0),m=u([s(`obc-split-button`)],m);export{m as ObcSplitButton};