import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,ai as o,ii as s,ni as c,ri as l,ti as u}from"./index-thUkKZhw.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  min-width: 0;
}

.wrapper {
  display: flex;
  align-self: stretch;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  width: 100%;
  user-select: none;
  border-radius: var(
    --menu-navigation-components-appointment-item-border-radius,
    6px
  );
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper:focus-visible {
    outline: 2px solid var(--instrument-frame-tertiary-color, #0066cc);
    outline-offset: 2px;
  }

/* Keyboard press visual feedback - matches :active state from mixin */

.wrapper.pressing .visible-wrapper {
    background-color: var(--flat-pressed-background-color);
    border-color: var(--flat-pressed-border-color);
  }

.wrapper .visible-wrapper {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    flex: 1 0 0;
    min-width: 0;
    text-align: left;
    gap: var(--menu-navigation-components-appointment-item-label-spacing, 8px);
    padding: var(
        --menu-navigation-components-appointment-item-padding-vertical,
        4px
      )
      0 var(--menu-navigation-components-appointment-item-padding-vertical, 4px)
      var(--menu-navigation-components-appointment-item-padding-horizontal, 8px);
    border-radius: var(
      --menu-navigation-components-appointment-item-border-radius,
      6px
    );
    min-height: 48px;
    box-sizing: border-box;
    position: relative;
    overflow: hidden;
  }

.wrapper.type-color-coded:not(:hover):not(:active) .visible-wrapper {
      background: var(--Color-Base-Categorical-50, #e4eefd);
      border: 1px solid var(--Color-Base-Categorical-100, #cadefc);
    }

.wrapper.disabled {
    cursor: not-allowed;
  }

.wrapper.disabled .title,.wrapper.disabled .time-container,.wrapper.disabled .description {
      color: var(--on-flat-disabled-color);
    }

.event-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1 0 0;
  min-width: 0;
}

.time-container {
  display: flex;
  align-items: center;
  gap: 2px;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-neutral-color);
}

.time {
  white-space: pre-wrap;
}

.time-separator {
  flex-shrink: 0;
}

.label-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  min-width: 0;
  padding-right: var(
    --menu-navigation-components-appointment-item-padding-horizontal,
    8px
  );
}

.title-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  min-width: 0;
}

.title {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-active-color);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
}

.description-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  min-width: 0;
}

.description {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-neutral-color);
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
}

.arrow {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  color: var(--on-flat-neutral-color);
}
`,f=o({EventItemType:()=>p,ObcEventItem:()=>m}),p=function(e){return e.SingleLine=`singleLine`,e.DoubleLine=`doubleLine`,e.Aggregated=`aggregated`,e}({}),m=class extends r{constructor(...e){super(...e),this.title=``,this.description=``,this.startTime=``,this.endTime=``,this.eventItemType=`singleLine`,this.hasArrow=!1,this.hasTime=!1,this.hasEndTime=!1,this.aggregatedCount=0,this.colorCoded=!1,this.disabled=!1,this._pressing=!1}_handleClick(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent(`event-click`,{bubbles:!0,composed:!0,detail:{title:this.title,startTime:this.startTime,endTime:this.endTime}}))}_getAggregatedText(){let e=this.aggregatedCount??0;return e===1?`1 more event`:`${e} more events`}_handleKeyDown(e){(e.key===`Enter`||e.key===` `)&&(e.stopPropagation(),this._pressing=!0,setTimeout(()=>{this._pressing=!1},150))}render(){let t=this.eventItemType===`aggregated`,r=this.eventItemType===`doubleLine`,i=this.colorCoded;return e`
      <button
        type="button"
        @click=${this._handleClick}
        @keydown=${this._handleKeyDown}
        class=${n({wrapper:!0,"type-aggregated":t,"type-double-line":r,"type-color-coded":i,disabled:this.disabled,pressing:this._pressing})}
        ?disabled=${this.disabled}
      >
        <div class="visible-wrapper">
          <div class="event-content">
            ${this.hasTime&&this.startTime?e`
                    <div class="time-container">
                      <span class="time">${this.startTime}</span>
                      ${this.hasEndTime&&this.endTime?e`
                              <span class="time-separator">–</span>
                              <span class="time">${this.endTime}</span>
                            `:a}
                    </div>
                  `:a}
            <div class="label-container">
              <div class="title-container">
                <p class="title">
                  ${t?this._getAggregatedText():this.title}
                </p>
              </div>
              ${r&&this.description?e`
                      <div class="description-container">
                        <p class="description">${this.description}</p>
                      </div>
                    `:a}
            </div>
          </div>
          ${this.hasArrow?e`<div class="arrow">
                  <obi-arrow-flyout-google></obi-arrow-flyout-google>
                </div>`:a}
        </div>
      </button>
    `}static{this.styles=c(d)}};l([i({type:String})],m.prototype,`title`,void 0),l([i({type:String})],m.prototype,`description`,void 0),l([i({type:String})],m.prototype,`startTime`,void 0),l([i({type:String})],m.prototype,`endTime`,void 0),l([i({type:String})],m.prototype,`eventItemType`,void 0),l([i({type:Boolean})],m.prototype,`hasArrow`,void 0),l([i({type:Boolean})],m.prototype,`hasTime`,void 0),l([i({type:Boolean})],m.prototype,`hasEndTime`,void 0),l([i({type:Number})],m.prototype,`aggregatedCount`,void 0),l([i({type:Boolean})],m.prototype,`colorCoded`,void 0),l([i({type:Boolean})],m.prototype,`disabled`,void 0),l([t()],m.prototype,`_pressing`,void 0),m=l([s(`obc-event-item`)],m);export{f as n,p as t};