import{$r as e,Jr as t,Nr as n,Pr as r,V as i,Xn as a,Xr as o,Yn as s,Yr as c,Zr as l,ii as u,mr as d,ni as f,ri as p,ti as m,yr as h}from"./index-BEPnIv44.js";import"./icon-display-brilliance-iec-Dz_J4c0C.js";import"./icon-display-brilliance-low-aM9A8jtV.js";import"./icon-display-brilliance-proposal-CvOcdRNl.js";import"./icon-link-B_PcsiXz.js";import"./icon-palette-day-bright-C4L9mdqr.js";import"./icon-palette-day-DhfHBwpY.js";import"./icon-palette-dusk-A51UtK81.js";import"./icon-palette-night-9siu7YwI.js";import"./icon-screen-desk-BJaSW8eJ.js";import{n as g}from"./events-BBsqEchW.js";import"./user-button-kX9TSLTY.js";import"./app-button-kpp70oee.js";import{t as _}from"./slider-A_as1bwn.js";import"./toggle-switch-BjSixVQr.js";import"./progress-indicator-dots-BQDygYTB.js";import"./tab-row-C_DHG52e.js";var v=m`* {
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

* {
  box-sizing: border-box;
}

.card {
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 320px;
  user-select: none;
}

.card.tabbed {
  overflow: hidden;
}

.title-container {
  padding: var(--app-components-system-menu-margin-vertical)
    calc(
      var(--app-components-system-menu-margin-horizontal) +
        var(--app-components-system-menu-padding-horizontal)
    );
}

.title-container h3 {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-overline-font-weight);
    font-size: var(--global-typography-ui-overline-font-size);
    line-height: var(--global-typography-ui-overline-line-height);
    letter-spacing: var(--global-typography-ui-overline-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color, rgba(0, 0, 0, 0.59));
    margin: 0;
  }

.card.normal .palette .value-label-container {
  padding-top: 0 !important;
}

.content-container {
  padding: var(--app-components-system-menu-padding-vertical)
    var(--app-components-system-menu-margin-vertical);
}

.content-container.palette {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

.content-container.palette.without-link {
      padding-bottom: 24px;
    }

.content-container.palette .value-label-container {
      padding-bottom: 0 !important;
    }

.content-container .value-container {
    display: flex;
    padding: var(--app-components-system-menu-padding-vertical) 0;
    flex-direction: column;
    align-items: center;
    align-self: stretch;
  }

:is(.content-container .value-container) .value-label-container {
      display: flex;
      padding: var(--app-components-system-menu-padding-vertical) 0;
      justify-content: center;
      align-items: center;
      gap: var(--app-components-dimming-menu-label-spacing);
      align-self: stretch;
    }

:is(:is(.content-container .value-container) .value-label-container) .icon {
        width: var(--app-components-dimming-menu-icon-size);
        height: var(--app-components-dimming-menu-icon-size);
        color: var(--instrument-enhanced-secondary-color);
      }

:is(:is(.content-container .value-container) .value-label-container) .label-container {
        display: flex;
        align-items: baseline;
        font-family: var(--global-typography-font-family);
        font-weight: var(
    --global-typography-instrument-value-large-font-weight-active
  );
        font-size: var(--global-typography-instrument-value-large-font-size);
        line-height: var(--global-typography-instrument-value-large-line-height);
        letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        transition: width 0.1s ease-in-out;
      }

:is(:is(:is(.content-container .value-container) .value-label-container) .label-container) .value {
          color: var(--element-active-color);
        }

:is(:is(:is(.content-container .value-container) .value-label-container) .label-container) .unit {
          font-family: var(--global-typography-font-family);
          font-size: var(--global-typography-instrument-label-font-size);
          line-height: var(--global-typography-instrument-label-line-height);
          font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
          color: var(--element-neutral-color);
        }

:is(.content-container .value-container) .value-slider-container {
      width: 100%;
    }

.content-container .icon-button-container {
    display: flex;
    flex-direction: row;
    padding: 0 var(--app-components-system-menu-padding-horizontal);
  }

:is(.content-container .icon-button-container) > obc-button {
      width: 100%;
      display: block;
      z-index: 1;
    }

.disabled:is(:is(.content-container .icon-button-container) > obc-button) {
        z-index: 0;
      }

:is(.content-container .icon-button-container) .btn-icon {
      color: var(--on-normal-neutral-color);
    }

:is(.content-container .icon-button-container) .disabled .btn-icon {
      color: var(--on-normal-disabled-color);
    }

.palette obc-button::part(visible-wrapper) {
  height: 100%;
}

.divider {
  height: 1px;
  align-self: stretch;
  background: var(--border-divider-color);
}

.footer {
  padding: var(--app-components-dimming-menu-padding-vertical)
    var(--app-components-dimming-menu-margin-horizontal);

  padding-top: calc(var(--app-components-dimming-menu-padding-vertical) - 1px);

  border-top: 1px solid var(--border-divider-color);
}

.footer obc-user-button {
    height: auto;
    width: auto;
  }
`,y=function(e){return e.normal=`normal`,e.compact=`compact`,e.tabbed=`tabbed`,e}({}),b=function(e){return e.buttons=`buttons`,e.slider=`slider`,e}({}),x=`brilliance`,S=`palette`,C=class extends o{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new h(this),this.palette=i.day,this.brightness=50,this.showLinkBrightness=!1,this.showLinkPalette=!1,this.showBrightness=!0,this.showPalette=!0,this.showNightPalette=!0,this.showDuskPalette=!0,this.showDayPalette=!0,this.showBrightPalette=!0,this.variant=`normal`,this.brightnessUnit=`%`,this.brightnessMax=100,this.brightnessMinorStep=5,this.brightnessMajorStep=25,this.brightnessInputVariant=`buttons`,this.showScreenControlLink=!1,this.showAdditionalScreenControls=!1,this.selectedTabId=x}willUpdate(e){if(this.showPalette){let e=this.availablePalettes;e.length>0&&!e.includes(this.palette)&&(this.palette=e[0],this.dispatchEvent(new CustomEvent(`palette-changed`,{detail:{value:this.palette}})))}}onPaletteChanged(e){this.palette=e.detail.value,this.dispatchEvent(new CustomEvent(`palette-changed`,{detail:{value:e.detail.value}}))}handleBrightnessChanged(e){this.brightness=e.detail,this.dispatchEvent(new CustomEvent(`brightness-changed`,{detail:{value:e.detail}}))}increaseBrightness(e){this.brightness=d(this.brightness+e,0,Math.max(0,this.brightnessMax)),this.dispatchEvent(new CustomEvent(`brightness-changed`,{detail:{value:this.brightness}}))}get canIncreaseBrightness(){return this.brightness<this.brightnessMax}get canDecreaseBrightness(){return this.brightness>0}onLinkPaletteChanged(e){this.dispatchEvent(new CustomEvent(`link-palette-changed`,{detail:{value:e.target.checked}}))}onLinkBrightnessChanged(e){this.dispatchEvent(new CustomEvent(`link-brightness-changed`,{detail:{value:e.target.checked}}))}get availablePalettes(){let e=[];return this.showNightPalette&&e.push(i.night),this.showDuskPalette&&e.push(i.dusk),this.showDayPalette&&e.push(i.day),this.showBrightPalette&&e.push(i.bright),e}get canIncreasePalette(){let e=this.availablePalettes,t=e.indexOf(this.palette);return t>=0&&t<e.length-1}get canDecreasePalette(){return this.availablePalettes.indexOf(this.palette)>0}onTabSelected(e){e.stopPropagation(),this.selectedTabId=e.detail.id}get tabs(){return[{id:x,title:r(`Brilliance`),hasLeadingIcon:!0},{id:S,title:`${r(`Day`)}/${r(`Night`)}`,hasLeadingIcon:!0}]}nextPalette(){if(this.canIncreasePalette){let e=this.availablePalettes,t=e.indexOf(this.palette);this.palette=e[t+1],this.dispatchEvent(new CustomEvent(`palette-changed`,{detail:{value:this.palette}}))}}previousPalette(){if(this.canDecreasePalette){let e=this.availablePalettes,t=e.indexOf(this.palette);this.palette=e[t-1],this.dispatchEvent(new CustomEvent(`palette-changed`,{detail:{value:this.palette}}))}}renderBrightness(){let t=this.variant===`tabbed`?l:e`<div class="title-container">
            <h3>${r(`Brilliance`)}</h3>
          </div>`,n=this.brightness.toString().length+.5*this.brightnessUnit.length;return e`${t}
      <div class="content-container brilliance">
        ${this.variant===`compact`?e` <obc-slider
                value=${this.brightness}
                @value=${this.handleBrightnessChanged}
                min="0"
                max=${this.brightnessMax}
                variant=${_.Normal}
                haslefticon
                hasrighticon
              >
                <obi-display-brilliance-low
                  slot="icon-left"
                ></obi-display-brilliance-low>
                <obi-display-brilliance-proposal
                  slot="icon-right"
                ></obi-display-brilliance-proposal>
              </obc-slider>`:e`
                <div class="value-container">
                  <div class="value-label-container">
                    <obi-display-brilliance-proposal
                      class="icon"
                    ></obi-display-brilliance-proposal>
                    <div
                      class="label-container"
                      style="width: ${n}ch"
                    >
                      <div class="value">${this.brightness.toFixed(0)}</div>
                      <div class="unit">${this.brightnessUnit}</div>
                    </div>
                  </div>
                  <div class="value-slider-container">
                    ${this.brightnessInputVariant===`buttons`?e`
                            <obc-slider
                              value=${this.brightness}
                              variant=${_.NoInput}
                              min="0"
                              max=${this.brightnessMax}
                            ></obc-slider>
                          `:e`
                            <obc-slider
                              value=${this.brightness}
                              variant=${_.Enhanced}
                              @value=${this.handleBrightnessChanged}
                              min="0"
                              max=${this.brightnessMax}
                            ></obc-slider>
                          `}
                  </div>
                </div>
                ${this.brightnessInputVariant===`buttons`?e`
                        <div class="icon-button-container">
                          <obc-button
                            segmentPosition="start"
                            fullWidth
                            ?disabled=${!this.canDecreaseBrightness}
                            class=${this.canDecreaseBrightness?``:`disabled`}
                            @click=${()=>this.increaseBrightness(-this.brightnessMajorStep)}
                          >
                            <obi-chevron-double-left-google
                              class="btn-icon"
                            ></obi-chevron-double-left-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="middle"
                            fullWidth
                            ?disabled=${!this.canDecreaseBrightness}
                            class=${this.canDecreaseBrightness?``:`disabled`}
                            @click=${()=>this.increaseBrightness(-this.brightnessMinorStep)}
                          >
                            <obi-chevron-left-google
                              class="btn-icon"
                            ></obi-chevron-left-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="middle"
                            fullWidth
                            ?disabled=${!this.canIncreaseBrightness}
                            class=${this.canIncreaseBrightness?``:`disabled`}
                            @click=${()=>this.increaseBrightness(this.brightnessMinorStep)}
                          >
                            <obi-chevron-right-google
                              class="btn-icon"
                            ></obi-chevron-right-google>
                          </obc-button>
                          <obc-button
                            segmentPosition="end"
                            fullWidth
                            ?disabled=${!this.canIncreaseBrightness}
                            class=${this.canIncreaseBrightness?``:`disabled`}
                            @click=${()=>this.increaseBrightness(this.brightnessMajorStep)}
                          >
                            <obi-chevron-double-right-google
                              class="btn-icon"
                            ></obi-chevron-double-right-google>
                          </obc-button>
                        </div>
                      `:l}
              `}
        ${this.showLinkBrightness?e`<obc-toggle-switch
                .label="${r(`Link`)}"
                hasicon
                @input=${this.onLinkBrightnessChanged}
              >
                <obi-link slot="icon"></obi-link>
              </obc-toggle-switch>`:l}
      </div>`}get effectivePalette(){let e=this.availablePalettes;return e.includes(this.palette)?this.palette:e[0]}get paletteIcon(){return this.effectivePalette===i.night?e`<obi-palette-night class="icon"></obi-palette-night>`:this.effectivePalette===i.dusk?e`<obi-palette-dusk class="icon"></obi-palette-dusk>`:this.effectivePalette===i.day?e`<obi-palette-day class="icon"></obi-palette-day>`:this.effectivePalette===i.bright?e`<obi-palette-day-bright
        class="icon"
      ></obi-palette-day-bright>`:l}paletteOptions(){let t=[];return this.showNightPalette&&t.push(e`<obc-toggle-button-option value="night" type="icon">
          <obi-palette-night slot="icon"></obi-palette-night>
        </obc-toggle-button-option>`),this.showDuskPalette&&t.push(e`<obc-toggle-button-option value="dusk" type="icon">
          <obi-palette-dusk slot="icon"></obi-palette-dusk>
        </obc-toggle-button-option>`),this.showDayPalette&&t.push(e`<obc-toggle-button-option value="day" type="icon">
          <obi-palette-day slot="icon"></obi-palette-day>
        </obc-toggle-button-option>`),this.showBrightPalette&&t.push(e`<obc-toggle-button-option value="bright" type="icon">
          <obi-palette-day-bright slot="icon"></obi-palette-day-bright>
        </obc-toggle-button-option>`),t}renderPalette(){let t=this.availablePalettes;if(t.length===0)return l;let n={[i.night]:r(`Night`),[i.dusk]:r(`Dusk`),[i.day]:r(`Day`),[i.bright]:r(`Bright`)},o=n[this.effectivePalette],c=o.length,u=t.indexOf(this.effectivePalette),d=Math.min(u+1,t.length-1),f=Math.max(u-1,0),p=n[t[d]],m=n[t[f]];return e`
      ${this.variant===`tabbed`?l:e`
              <div class="title-container">
                <h3>${r(`Day`)}/${r(`Night`)}</h3>
              </div>
            `}
      <div
        class="content-container palette ${this.showLinkPalette?`with-link`:`without-link`}"
      >
        ${this.variant===`compact`?e` <obc-toggle-button-group
                aria-label=${`${r(`Day`)}/${r(`Night`)}`}
                value=${this.effectivePalette}
                @value=${this.onPaletteChanged}
                variant=${a.regular}
                type=${s.icon}
              >
                ${this.paletteOptions()}
              </obc-toggle-button-group>`:e`
                <div class="value-container">
                  <div class="value-label-container">
                    ${this.paletteIcon}
                    <div
                      class="label-container"
                      style="width: ${c}ch"
                    >
                      <div class="value">${o}</div>
                    </div>
                  </div>
                  <obc-progress-indicator-dots
                    .totalSteps=${t.length}
                    .currentStep=${u+1}
                  ></obc-progress-indicator-dots>
                </div>
                <div class="icon-button-container">
                  <obc-button
                    segmentPosition="start"
                    fullWidth
                    showLeadingIcon
                    ?disabled=${!this.canDecreasePalette}
                    class=${this.canDecreasePalette?``:`disabled`}
                    @click=${()=>this.previousPalette()}
                  >
                    ${m}
                    <obi-chevron-left-google
                      slot="leading-icon"
                    ></obi-chevron-left-google>
                  </obc-button>

                  <obc-button
                    segmentPosition="end"
                    fullWidth
                    showTrailingIcon
                    ?disabled=${!this.canIncreasePalette}
                    class=${this.canIncreasePalette?``:`disabled`}
                    @click=${()=>this.nextPalette()}
                  >
                    ${p}
                    <obi-chevron-right-google
                      slot="trailing-icon"
                    ></obi-chevron-right-google>
                  </obc-button>
                </div>
              `}
        ${this.showLinkPalette?e`<obc-toggle-switch
                .label="${r(`Link`)}"
                hasicon
                @input=${this.onLinkPaletteChanged}
              >
                <obi-link slot="icon"></obi-link>
              </obc-toggle-switch>`:l}
      </div>
    `}renderScreenControlLink(){return this.showScreenControlLink||this.showAdditionalScreenControls?e`
        <div class="footer">
          ${this.showScreenControlLink?e`
                  <obc-navigation-item
                    .label="${r(`Screen Control`)}"
                    @click=${()=>this.handleScreenControlLinkClicked()}
                    hasicon
                  >
                    <obc-user-button
                      slot="icon"
                      static
                      variant="icon"
                      styleType="normal"
                    >
                      <obi-screen-desk slot="icon"></obi-screen-desk>
                    </obc-user-button>
                  </obc-navigation-item>
                `:l}
          ${this.showAdditionalScreenControls?e`<slot name="additional-screen-controls"></slot>`:l}
        </div>
      `:l}render(){return this.variant===`tabbed`?e`
        <div class="card tabbed">
          <obc-tab-row
            .tabs=${this.tabs}
            .selectedTabId=${this.selectedTabId}
            .centerContent=${!0}
            .hasPanels=${!0}
            .label=${r(`Display`)}
            @tab-selected=${this.onTabSelected}
            @tab-closed=${g}
            @add-new-tab=${g}
          >
            <obi-display-brilliance-iec
              slot="tab-${x}-icon"
            ></obi-display-brilliance-iec>
            <obi-palette-day-night-iec
              slot="tab-${S}-icon"
            ></obi-palette-day-night-iec>
            <div slot="tab-${x}-panel">
              ${this.renderBrightness()}
            </div>
            <div slot="tab-${S}-panel">
              ${this.renderPalette()}
            </div>
          </obc-tab-row>
          ${this.renderScreenControlLink()}
        </div>
      `:e`
        <div class="card ${this.variant}">
          ${this.showBrightness?this.renderBrightness():l}
          ${this.showBrightness&&this.showPalette?e`<div class="divider"></div>`:l}
          ${this.showPalette?this.renderPalette():l}
          ${this.renderScreenControlLink()}
        </div>
      `}handleScreenControlLinkClicked(){this.dispatchEvent(new CustomEvent(`screen-control-link-clicked`))}static{this.styles=f(v)}};p([c({type:Boolean})],C.prototype,`softDismiss`,void 0),p([c({type:Boolean})],C.prototype,`open`,void 0),p([c({type:String})],C.prototype,`palette`,void 0),p([c({type:Number})],C.prototype,`brightness`,void 0),p([c({type:Boolean})],C.prototype,`showLinkBrightness`,void 0),p([c({type:Boolean})],C.prototype,`showLinkPalette`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showBrightness`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showPalette`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showNightPalette`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showDuskPalette`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showDayPalette`,void 0),p([c({type:Boolean,attribute:!1})],C.prototype,`showBrightPalette`,void 0),p([c({type:String})],C.prototype,`variant`,void 0),p([c({type:String})],C.prototype,`brightnessUnit`,void 0),p([c({type:Number})],C.prototype,`brightnessMax`,void 0),p([c({type:Number})],C.prototype,`brightnessMinorStep`,void 0),p([c({type:Number})],C.prototype,`brightnessMajorStep`,void 0),p([c({type:String})],C.prototype,`brightnessInputVariant`,void 0),p([c({type:Boolean})],C.prototype,`showScreenControlLink`,void 0),p([c({type:Boolean})],C.prototype,`showAdditionalScreenControls`,void 0),p([t()],C.prototype,`selectedTabId`,void 0),C=p([n(),u(`obc-brilliance-menu`)],C);export{b as ObcBrillianceInputVariant,C as ObcBrillianceMenu,y as ObcBrillianceMenuVariant,i as ObcPalette};