import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,ii as o,ni as s,qr as c,ri as l,ti as u}from"./index-BEPnIv44.js";import{t as d}from"./context-menu-input-BPcTOFIr.js";var f=u`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  user-select: none;
  padding: 0;
  background: transparent;
  width: fit-content;
  height: var(--ui-components-button-touch-target-size);
  min-width: var(--ui-components-button-touch-target-size);
  appearance: none;
  text-align: start;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  overflow: visible;
  z-index: 1;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper {

  /* Anchor name for positioning the context menu */
  anchor-name: --context-menu-trigger;
}

.wrapper.full-width {
    width: 100%;
  }

.wrapper.full-width .visible-wrapper {
      justify-content: space-between;
    }

.wrapper .visible-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    width: auto;
    display: flex;
    height: var(--ui-components-button-visual-size);
    box-sizing: border-box;
    padding: 0px var(--ui-components-button-padding-horizontal);
    justify-content: space-between;
    align-items: center;
    flex: 1 0 0;
    border-radius: var(--ui-components-button-border-radius-top-left)
      var(--ui-components-button-border-radius-top-right)
      var(--ui-components-button-border-radius-bottom-right)
      var(--ui-components-button-border-radius-bottom-left);
    border-top: var(--ui-components-button-stroke-weight-top) solid
      var(--normal-enabled-border-color);
    border-right: var(--ui-components-button-stroke-weight-right) solid
      var(--normal-enabled-border-color);
    border-bottom: var(--ui-components-button-stroke-weight-bottom) solid
      var(--normal-enabled-border-color);
    border-left: var(--ui-components-button-stroke-weight-left) solid
      var(--normal-enabled-border-color);
    background: var(--normal-enabled-background-color);
    cursor: pointer;
  }

.wrapper .content-container {
    display: flex;
    padding: 0px var(--ui-components-button-padding-horizontal);
    align-items: center;
  }

.wrapper .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--ui-components-button-icon-size);
    height: var(--ui-components-button-icon-size);
    color: var(--on-normal-neutral-color);
  }

.wrapper .label-container {
    padding: 0px var(--ui-components-button-label-spacing);
    text-overflow: ellipsis;
    white-space: nowrap;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-button-font-weight);
    font-size: var(--global-typography-ui-button-font-size);
    line-height: var(--global-typography-ui-button-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-normal-active-color);
  }

.wrapper .arrow-flyout-container {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--on-normal-neutral-color);
  }

.wrapper:disabled .icon-container {
    color: var(--on-normal-disabled-color);
  }

.wrapper:disabled .label-container {
    color: var(--on-normal-disabled-color);
  }

.wrapper:disabled .arrow-flyout-container {
    color: var(--on-normal-disabled-color);
  }

.wrapper.open-top + .positioned-menu {
      bottom: anchor(bottom);
      top: unset;
    }

/* Positioned context menu styles */
.positioned-menu {
  position: fixed;
  position-anchor: --context-menu-trigger;
  left: calc(anchor(right) + 8px);
  top: anchor(top);
  margin: unset;
  padding: 0;
  border: none;
  background: none;
  overflow: visible;
}

.wrapper.disabled .label-container,
.wrapper.disabled .arrow-flyout-container {
  color: var(--on-normal-disabled-color);
}
`,p=class extends r{constructor(...e){super(...e),this.label=``,this.options=[],this.selectedValues=[],this.fullWidth=!1,this.hasIcon=!1,this.menuType=d.Regular,this.hasTitleBar=!1,this.menuTitle=``,this.columnGroups=[],this.itemsPerColumn=5,this.openTop=!1,this.disabled=!1,this.isOpen=!1,this.restoreFocusOnClose=!1,this.menuFocusStrategy=`selected`,this.handlePopoverToggle=e=>{this.isOpen=e.newState===`open`,e.newState===`open`&&(this.focusMenuAfterOpen(),this.dispatchEvent(new CustomEvent(`open`))),e.newState===`closed`&&(this.restoreFocusOnClose&&(this.restoreFocusOnClose=!1,this.triggerButton?.focus()),this.dispatchEvent(new CustomEvent(`close`)))}}get effectiveMultiSelect(){return this.multiSelect===void 0?[d.Checkboxes,d.NestedCheckboxes,d.Multi,d.MultiWithSubtitles].includes(this.menuType):this.multiSelect}get effectiveMenuType(){return this.effectiveMultiSelect&&this.menuType===d.Regular?d.Checkboxes:this.menuType}async focusMenuAfterOpen(){await this.updateComplete,this.menuFocusStrategy===`last`?this.menu?.focusLastItem():this.menuFocusStrategy===`first`?this.menu?.focusFirstItem():this.menu?.focusSelectedItem(),this.menuFocusStrategy=`selected`}openMenu(e=`selected`){this.disabled||(this.menuFocusStrategy=e,this.menu?.showPopover())}handleTriggerKeydown(e){if(!this.disabled)switch(e.key){case`ArrowDown`:e.preventDefault(),this.openMenu(`first`);break;case`ArrowUp`:e.preventDefault(),this.openMenu(`last`);break;case`Home`:e.preventDefault(),this.openMenu(`first`);break;case`End`:e.preventDefault(),this.openMenu(`last`)}}handleMenuChange(e){this.selectedValues=e.detail.selectedValues,this.dispatchEvent(new CustomEvent(`change`,{detail:e.detail})),this.effectiveMultiSelect||this.handleMenuClose()}handleItemClick(e){this.dispatchEvent(new CustomEvent(`item-click`,{detail:e.detail})),e.detail.option.children?.length||this.menuType!==d.Flyout&&this.menuType!==d.NestedCheckboxes||this.effectiveMultiSelect||this.handleMenuClose()}handleMenuClose(){this.menu!==void 0&&(this.restoreFocusOnClose=!0,this.menu.hidePopover())}get isMultiSelect(){return this.multiSelect===void 0?[d.Checkboxes,d.NestedCheckboxes,d.Multi,d.MultiWithSubtitles].includes(this.menuType):this.multiSelect}get effectiveSelectPerGroup(){return!this.isMultiSelect&&!!this.selectPerGroup}render(){return e`
      <button
        class=${n({wrapper:!0,"full-width":this.fullWidth,"is-open":this.isOpen,"open-top":this.openTop,disabled:this.disabled})}
        ?disabled=${this.disabled}
        popovertarget="menu-popover"
        aria-expanded=${this.isOpen}
        aria-haspopup="menu"
        @keydown=${this.handleTriggerKeydown}
      >
        <div class="visible-wrapper">
          <div class="content-container">
            ${this.hasIcon?e`
                    <div class="icon-container"><slot name="icon"></slot></div>
                  `:a}
            ${this.label?e` <div class="label-container">${this.label}</div> `:a}
          </div>
          <div class="arrow-flyout-container">
            <obi-arrow-flyout-google></obi-arrow-flyout-google>
          </div>
        </div>

        
      </button>
      <obc-context-menu-input
          popover="auto"
          id="menu-popover"
          class="positioned-menu"
          .type=${this.effectiveMenuType}
          .options=${this.options}
          .selectedValues=${this.selectedValues}
          .multiSelect=${this.isMultiSelect}
          .selectPerGroup=${this.effectiveSelectPerGroup}
          .hasTitleBar=${this.hasTitleBar}
          .title=${this.menuTitle}
          .columnGroups=${this.columnGroups}
          .itemsPerColumn=${this.itemsPerColumn}
          @change=${this.handleMenuChange}
          @item-click=${this.handleItemClick}
          @close=${this.handleMenuClose}
          @toggle=${this.handlePopoverToggle}
        /></obc-context-menu-input>
    `}static{this.styles=s(f)}};l([i({type:String})],p.prototype,`label`,void 0),l([i({type:Array})],p.prototype,`options`,void 0),l([i({type:Array})],p.prototype,`selectedValues`,void 0),l([i({type:Boolean})],p.prototype,`fullWidth`,void 0),l([i({type:Boolean})],p.prototype,`hasIcon`,void 0),l([i({type:String})],p.prototype,`menuType`,void 0),l([i({type:Boolean})],p.prototype,`multiSelect`,void 0),l([i({type:Boolean})],p.prototype,`selectPerGroup`,void 0),l([i({type:Boolean})],p.prototype,`hasTitleBar`,void 0),l([i({type:String})],p.prototype,`menuTitle`,void 0),l([i({type:Array})],p.prototype,`columnGroups`,void 0),l([i({type:Number})],p.prototype,`itemsPerColumn`,void 0),l([i({type:Boolean})],p.prototype,`openTop`,void 0),l([i({type:Boolean})],p.prototype,`disabled`,void 0),l([t()],p.prototype,`isOpen`,void 0),l([c(`.positioned-menu`)],p.prototype,`menu`,void 0),l([c(`button.wrapper`)],p.prototype,`triggerButton`,void 0),p=l([o(`obc-menu-button`)],p);export{p as ObcMenuButton};