import{$r as e,Xr as t,Yr as n,Zr as r,er as i,ii as a,ni as o,ri as s,ti as c}from"./index-BEPnIv44.js";import{t as l}from"./event-item-Bn_ypMkX.js";var u=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  border-radius: 4px;
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
  user-select: none;
}

.title-container {
  display: flex;
  align-items: center;
  width: 100%;
  padding: 4px var(--app-components-system-menu-padding-horizontal, 8px);
  box-sizing: border-box;
  background: var(--container-section-color);
  border-top: 1px solid var(--border-outline-color);
  border-bottom: 1px solid var(--border-outline-color);
}

.label-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-left: var(--app-components-system-menu-padding-horizontal, 8px);
  padding-right: var(--app-components-system-menu-padding-horizontal, 8px);
}

.label {
  display: flex;
  align-items: flex-start;
  gap: var(--menu-navigation-components-appointment-item-label-spacing, 8px);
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

.day-container {
  display: flex;
  align-items: center;
}

.date-container {
  display: flex;
  align-items: center;
  gap: 4px;
}

.content-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  padding-left: var(
    --menu-navigation-components-appointment-item-padding-horizontal,
    8px
  );
  padding-right: var(
    --menu-navigation-components-appointment-item-padding-horizontal,
    8px
  );
  box-sizing: border-box;
}

.event-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: calc(100% + 8px);
  margin-left: -4px;
  padding: 4px;
  box-sizing: border-box;
}
`,d=class extends t{constructor(...e){super(...e),this.showHeader=!0,this.date=new Date,this.events=[]}get _normalizedDate(){return this.date instanceof Date?this.date:new Date(this.date)}get _dayName(){return this._normalizedDate.toLocaleDateString(this.locale,{weekday:`long`})}get _monthName(){return this._normalizedDate.toLocaleDateString(this.locale,{month:`short`})}get _dateNumber(){return this._normalizedDate.getDate().toString()}get _year(){return this._normalizedDate.getFullYear().toString()}render(){return e`
      <div class="wrapper">
        ${this.showHeader?e`
                <div class="title-container">
                  <div class="label-container">
                    <div class="label">
                      <span class="day-container">
                        <span class="day">${this._dayName}</span>
                        <span class="comma">,</span>
                      </span>
                      <span class="date-container">
                        <span>${this._dateNumber}</span>
                        <span class="month">${this._monthName}</span>
                      </span>
                      <span class="year">${this._year}</span>
                    </div>
                  </div>
                </div>
              `:r}
        <div class="content-container">
          <div class="event-container" role="list" aria-label="Events">
            ${i(this.events,(e,t)=>`${e.title}-${e.startTime}-${e.endTime}-${t}`,t=>e`
                <obc-event-item
                  role="listitem"
                  .title=${t.title}
                  .description=${t.description??``}
                  .startTime=${t.startTime}
                  .endTime=${t.endTime}
                  .eventItemType=${t.eventItemType??l.SingleLine}
                  .hasArrow=${t.hasArrow??!1}
                  .hasTime=${t.hasTime??!1}
                  .hasEndTime=${t.hasEndTime??!1}
                  .aggregatedCount=${t.aggregatedCount??0}
                  .colorCoded=${t.colorCoded??!1}
                  .disabled=${t.disabled??!1}
                ></obc-event-item>
              `)}
          </div>
        </div>
      </div>
    `}static{this.styles=o(u)}};s([n({type:Boolean,attribute:!1})],d.prototype,`showHeader`,void 0),s([n({attribute:!1})],d.prototype,`date`,void 0),s([n({type:Array,attribute:!1})],d.prototype,`events`,void 0),s([n({type:String})],d.prototype,`locale`,void 0),d=s([a(`obc-event-list`)],d);export{d as ObcEventList};