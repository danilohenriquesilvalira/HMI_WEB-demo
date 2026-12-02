import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,er as o,ii as s,ni as c,ri as l,ti as u}from"./index-CmsU_36H.js";import{t as d}from"./event-item-CREX2zlt.js";var f=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: flex;
  justify-content: center;
  height: 100%;
}

.wrapper {
  position: relative;
  border: none;
  background: transparent;
  display: flex;
  justify-content: center;
  align-self: center;
  padding: 0;
  margin: 0;
  font-family: inherit;
  cursor: pointer;
  user-select: none;
}

.wrapper:focus-visible {
    outline: 2px solid var(--instrument-frame-tertiary-color, #0066cc);
    outline-offset: 2px;
  }

.wrapper.size-small {
  cursor: pointer;
}

.wrapper.size-small:focus {
  outline: none;
}

.wrapper.size-small .date-container {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.size-small.activated .date-container {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.size-small:hover .date-container {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.size-small:active .date-container {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.size-small:focus-visible .date-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.size-small:disabled .date-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.size-small.disabled .date-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.size-small:disabled {
  cursor: not-allowed;
}

.wrapper.size-small.disabled {
  cursor: not-allowed;
}

.wrapper.size-small {
    width: 100%;
    max-width: var(--menu-navigation-components-date-item-touch-target);
    height: var(--menu-navigation-components-date-item-touch-target);

    /* Keyboard press visual feedback */
}

.wrapper.size-small.pressing .date-container {
      background-color: var(--flat-pressed-background-color);
      border-color: var(--flat-pressed-border-color);
    }

.wrapper.size-small .date-container {
      display: flex;
      box-sizing: border-box;
      width: var(--menu-navigation-components-date-item-visual-size);
      height: var(--menu-navigation-components-date-item-visual-size);
      flex-direction: column;
      justify-content: center;
      align-items: center;
      flex-shrink: 0;
      border-radius: var(
        --menu-navigation-components-date-item-border-radius,
        6px
      );
      border: 1px solid var(--flat-enabled-border-color);
      background: var(--flat-enabled-background-color);
    }

.wrapper.size-small .date {
      color: var(--on-flat-neutral-color);
    }

/* isToday without checked: amplified styling */

.wrapper.size-small.isToday:not(.checked) {
  cursor: pointer;
}

.wrapper.size-small.isToday:not(.checked):focus {
  outline: none;
}

.wrapper.size-small.isToday:not(.checked) .date-container {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.wrapper.size-small.isToday.activated:not(.checked) .date-container {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.wrapper.size-small.isToday:not(.checked):hover .date-container {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.size-small.isToday:not(.checked):active .date-container {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.wrapper.size-small.isToday:not(.checked):focus-visible .date-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.size-small.isToday:not(.checked):disabled .date-container {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.size-small.isToday.disabled:not(.checked) .date-container {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.wrapper.size-small.isToday:not(.checked):disabled {
  cursor: not-allowed;
}

.wrapper.size-small.isToday.disabled:not(.checked) {
  cursor: not-allowed;
}

.wrapper.size-small.isToday:not(.checked) .date {
        color: var(--on-amplified-active-color);
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wrapper.size-small.isToday:not(.checked) .event-dot {
        background-color: var(--on-amplified-neutral-color);
      }

.wrapper.size-small.isToday.pressing:not(.checked) .date-container {
        background-color: var(--amplified-pressed-background-color);
        border-color: var(--amplified-pressed-border-color);
      }

/* checked: selected styling */

.wrapper.size-small.checked {
  cursor: pointer;
}

.wrapper.size-small.checked:focus {
  outline: none;
}

.wrapper.size-small.checked .date-container {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

.wrapper.size-small.checked.activated .date-container {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

.wrapper.size-small.checked:hover .date-container {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.size-small.checked:active .date-container {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

.wrapper.size-small.checked:focus-visible .date-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.size-small.checked:disabled .date-container {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.size-small.checked.disabled .date-container {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.wrapper.size-small.checked:disabled {
  cursor: not-allowed;
}

.wrapper.size-small.checked.disabled {
  cursor: not-allowed;
}

.wrapper.size-small.checked .date {
        color: var(--on-selected-active-color);
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wrapper.size-small.checked .event-dot {
        background-color: var(--on-selected-active-color);
      }

.wrapper.size-small.checked.pressing .date-container {
        background-color: var(--selected-pressed-background-color);
        border-color: var(--selected-pressed-border-color);
      }

.wrapper.size-large {
    display: flex;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    flex-shrink: 0;
    padding: 0;
    border-radius: var(--_obc-date-item-border-top-left-radius, 0)
      var(--_obc-date-item-border-top-right-radius, 0)
      var(--_obc-date-item-border-bottom-right-radius, 0)
      var(--_obc-date-item-border-bottom-left-radius, 0);
  }

.wrapper.size-large {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.size-large:focus {
  outline: none;
}

.wrapper.size-large.activated {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper.size-large:hover {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.size-large:active {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper.size-large:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.size-large:disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.size-large.disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

/* Keyboard press visual feedback */

.wrapper.size-large.pressing {
      background-color: var(--normal-pressed-background-color);
      border-color: var(--normal-pressed-border-color);
    }

.wrapper.size-large .header-container {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      width: 100%;
    }

.wrapper.size-large .today-label {
      flex: 1 0 0;
      padding: 0 12px;
      text-align: left;
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--on-amplified-active-color);
    }

.wrapper.size-large .date-item-small {
      box-sizing: border-box;
      margin-left: auto;
    }

.wrapper.size-large .date-container {
      border: 1px solid var(--flat-enabled-border-color);
      background: var(--flat-enabled-background-color);
    }

:is(.wrapper.size-large .date-container) .date {
        color: var(--on-flat-neutral-color);
      }

.wrapper.size-large .content-container {
      text-align: left;
    }

.wrapper.size-large.isToday:not(.checked) .date-container {
      border: 1px solid var(--amplified-enabled-border-color);
      background: var(--amplified-enabled-background-color);
    }

:is(.wrapper.size-large.isToday:not(.checked) .date-container) .date {
        color: var(--on-amplified-active-color);
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.wrapper.size-large.checked .date-container {
      border: 1px solid var(--selected-enabled-border-color);
      background: var(--selected-enabled-background-color);
    }

:is(.wrapper.size-large.checked .date-container) .date {
        color: var(--on-selected-active-color);
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-body-active-font-weight);
        font-size: var(--global-typography-ui-body-active-font-size);
        line-height: var(--global-typography-ui-body-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

.date-item-small {
  display: flex;
  width: var(--menu-navigation-components-date-item-touch-target, 48px);
  height: var(--menu-navigation-components-date-item-touch-target, 48px);
  /* TODO(designer): Figma pads this frame with Date item/padding-bottom, 12 and 16px in
     large and xl, less room than the date container needs; 8px fits every size (#929) */
  padding: 8px
    var(--menu-navigation-components-date-item-padding-horizontal, 8px);
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.date-container {
  position: relative;
  width: var(--menu-navigation-components-date-item-visual-size, 32px);
  height: var(--menu-navigation-components-date-item-visual-size, 32px);
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  flex-shrink: 0;
  border-radius: var(--menu-navigation-components-date-item-border-radius, 6px);
  border: 1px solid var(--normal-enabled-border-color);
  background: var(--normal-enabled-background-color);
}

.date {
  user-select: none;
  color: var(--on-normal-active-color);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.event-dot {
  position: absolute;
  top: var(--menu-navigation-components-date-item-indicator-padding, 3px);
  right: var(--menu-navigation-components-date-item-indicator-padding, 3px);
  width: var(--menu-navigation-components-date-item-indicator-size, 6px);
  height: var(--menu-navigation-components-date-item-indicator-size, 6px);
  flex-shrink: 0;
  border-radius: 50%;
  background-color: var(--selected-enabled-background-color);
}

.content-container {
  display: flex;
  user-select: none;
  padding: 0
    var(
      --menu-navigation-components-date-item-appointment-container-padding,
      4px
    );
  flex-direction: column;
  align-items: stretch;
  align-self: stretch;
}

.wrapper.size-large:has(obc-event-item:hover),
.wrapper.size-large:has(obc-event-item:active) {
  background-color: var(--normal-enabled-background-color);
}

.wrapper.disabled,
.wrapper:disabled {
  cursor: not-allowed;
}

:is(.wrapper.disabled,.wrapper:disabled) .date-container {
    border: 1px solid var(--normal-disabled-border-color);
    background: var(--normal-disabled-background-color);
  }

:is(:is(.wrapper.disabled,.wrapper:disabled) .date-container) .date {
      color: var(--on-normal-disabled-color);
    }

.size-large:is(.wrapper.disabled,.wrapper:disabled) .date-container {
    border: 1px solid var(--flat-enabled-border-color);
    background: var(--flat-enabled-background-color);
  }

.isToday:is(.wrapper.disabled,.wrapper:disabled):not(.checked) .date-container {
    border: 1px solid var(--amplified-disabled-border-color);
    background: var(--amplified-disabled-background-color);
  }

:is(.isToday:is(.wrapper.disabled,.wrapper:disabled):not(.checked) .date-container) .date {
      color: var(--on-amplified-disabled-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.isToday:is(.wrapper.disabled,.wrapper:disabled):not(.checked) .date-container) .event-dot {
      background-color: var(--on-amplified-disabled-color);
    }

.checked:is(.wrapper.disabled,.wrapper:disabled) .date-container {
    border: 1px solid var(--selected-disabled-border-color);
    background: var(--selected-disabled-background-color);
  }

:is(.checked:is(.wrapper.disabled,.wrapper:disabled) .date-container) .date {
      color: var(--on-selected-disabled-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.wrapper.disabled,.wrapper:disabled) .today-label {
    color: var(--element-disabled-color);
  }
`,p,m=function(e){return e.Small=`small`,e.Large=`large`,e}({}),h=class extends r{static{p=this}constructor(...e){super(...e),this.size=`small`,this.disabled=!1,this.events=[],this.eventCount=0,this.isToday=!1,this.checked=!1,this._date=1,this._maxVisibleEvents=null,this._pressing=!1}get date(){return this._date}set date(e){let t=this._date;this._date=e<1?1:e>31?31:e,this.requestUpdate(`date`,t)}static{this._HEADER_HEIGHT=48}static{this._EVENT_HEIGHT=48}connectedCallback(){super.connectedCallback(),typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>{for(let t of e)this._recalcVisibleEvents(t.contentRect.height)}))}disconnectedCallback(){super.disconnectedCallback(),this._resizeObserver?.disconnect(),this._resizeObserver=void 0}firstUpdated(){this.size===`large`&&this._resizeObserver?.observe(this)}updated(e){e.has(`size`)&&(this._resizeObserver?.disconnect(),this.size===`large`?this._resizeObserver?.observe(this):this._maxVisibleEvents=null)}_recalcVisibleEvents(e){let t=e-p._HEADER_HEIGHT;if(t<=0){this._maxVisibleEvents=0;return}let n=Math.floor(t/p._EVENT_HEIGHT);this._maxVisibleEvents!==n&&(this._maxVisibleEvents=n)}_handleDateClick(e){this.disabled||e?.target!==e?.currentTarget&&(e?.target)?.closest(`obc-event-item`)||this.dispatchEvent(new CustomEvent(`date-click`,{bubbles:!0,composed:!0,detail:{date:this.date,events:this.events,isToday:this.isToday,checked:this.checked}}))}_handleKeyDown(e){this.disabled||(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this._pressing=!0,this._handleDateClick(),setTimeout(()=>{this._pressing=!1},150))}_getDisplayEvents(){let e=this.eventCount>0?this.events.slice(0,this.eventCount):this.events;if(this._maxVisibleEvents===null||this.size!==`large`||e.length===0)return{visibleEvents:e,aggregatedCount:0};let t=e.length;if(t<=this._maxVisibleEvents)return{visibleEvents:e,aggregatedCount:0};if(this._maxVisibleEvents<=1)return{visibleEvents:[],aggregatedCount:t};let n=this._maxVisibleEvents-1;return{visibleEvents:e.slice(0,n),aggregatedCount:t-n}}render(){let{visibleEvents:t,aggregatedCount:r}=this._getDisplayEvents(),i=this.events.length,s=i===0?`0 events`:i===1?`1 event`:`${i} events`,c=this.size===`small`,l=this.events.length>0,u={wrapper:!0,[`size-${this.size}`]:!0,"has-events":l,disabled:this.disabled,isToday:this.isToday,checked:this.checked,pressing:this._pressing};return c?e`
        <button
          type="button"
          class=${n(u)}
          aria-label="Date ${this.date}, ${s}"
          ?disabled=${this.disabled}
          @click=${this._handleDateClick}
        >
          <div class="date-container">
            <div class="date" aria-hidden="true">${this.date}</div>
            ${l?e`<div class="event-dot" aria-hidden="true"></div>`:a}
          </div>
        </button>
      `:e`
      <div
        role="button"
        tabindex=${this.disabled?`-1`:`0`}
        class=${n(u)}
        aria-label="Date ${this.date}, ${s}"
        aria-disabled=${this.disabled?`true`:`false`}
        @click=${this._handleDateClick}
        @keydown=${this._handleKeyDown}
      >
        <div class="header-container">
          ${this.isToday?e`<div class="today-label">Today</div>`:a}
          <div class="date-item-small">
            <div class="date-container">
              <div class="date" aria-hidden="true">${this.date}</div>
            </div>
          </div>
        </div>

        ${l?e`
                <div class="content-container">
                  ${o(t,(e,t)=>`${e.title}-${e.startTime}-${e.endTime}-${t}`,t=>e`
                      <obc-event-item
                        .title=${t.title}
                        .description=${t.description??``}
                        .startTime=${t.startTime}
                        .endTime=${t.endTime}
                        .eventItemType=${t.eventItemType??d.SingleLine}
                        .hasArrow=${t.hasArrow??!1}
                        .hasTime=${t.hasTime??!1}
                        .hasEndTime=${t.hasEndTime??!1}
                        .aggregatedCount=${t.aggregatedCount??0}
                        .colorCoded=${t.colorCoded??!1}
                        .disabled=${this.disabled||!!t.disabled}
                      ></obc-event-item>
                    `)}
                  ${r>0?e`
                          <obc-event-item
                            .eventItemType=${d.Aggregated}
                            .aggregatedCount=${r}
                            ?disabled=${this.disabled}
                          ></obc-event-item>
                        `:a}
                </div>
              `:a}
      </div>
    `}static{this.styles=c(f)}};l([i({type:String})],h.prototype,`size`,void 0),l([i({type:Boolean})],h.prototype,`disabled`,void 0),l([i({type:Array,attribute:!1})],h.prototype,`events`,void 0),l([i({type:Number})],h.prototype,`eventCount`,void 0),l([i({type:Boolean})],h.prototype,`isToday`,void 0),l([i({type:Boolean})],h.prototype,`checked`,void 0),l([t()],h.prototype,`_date`,void 0),l([i({type:Number})],h.prototype,`date`,null),l([t()],h.prototype,`_maxVisibleEvents`,void 0),l([t()],h.prototype,`_pressing`,void 0),h=p=l([s(`obc-date-item`)],h);export{m as DateItemSize,d as EventItemType,h as ObcDateItem};