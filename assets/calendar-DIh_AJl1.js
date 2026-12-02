import{$r as e,Jr as t,Sr as n,Tr as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,ri as l,ti as u}from"./index-ChT0uVmO.js";import"./icon-application-open-google-BS7trNhs.js";import"./icon-calendar-date-google-Drl5tqHj.js";import"./icon-calendar-google-D2vVvM7-.js";import"./icon-up-iec-56zMx8du.js";import{CalendarType as d,getMonthGrid as f,getMonthYearLabel as p,getWeekdayNames as m,groupEventsByDate as h,isSameDay as g,toDateKey as _}from"./calendar-utils-B4jAazmk.js";import{DateItemSize as v}from"./date-item-BIQjkJsQ.js";import"./event-list-iiEX_wAC.js";import"./dropdown-button-B-sA58fQ.js";var y=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  height: 100%;
}

.wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--container-global-color);
  overflow: clip;
}

.wrapper.type-small,.wrapper.type-regular,.wrapper.type-large {
    border-radius: var(
      --menu-navigation-components-calendar-border-radius,
      12px
    );
    box-shadow: var(--shadow-floating);
  }

.title-container {
  display: flex;
  align-items: center;
  padding-left: 8px;
  flex-shrink: 0;
}

.type-xlarge .title-container {
    padding-left: var(--app-components-system-menu-margin-horizontal, 16px);
  }

.navigation-container {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.xlarge-label {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 0;
  min-width: 0;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-flat-active-color);
}

.month-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.content-container {
  display: flex;
  border-top: 1px solid var(--border-divider-color);
  flex: 1 1 0;
  min-height: 0;
  overflow: clip;
}

.type-small .content-container,.type-regular .content-container {
    flex-direction: column;
  }

.type-large .content-container,.type-xlarge .content-container {
    flex-direction: row;
  }

.calendar-container {
  background: var(--container-background-color);
  padding: var(--menu-navigation-components-calendar-margin-vertical, 16px)
    var(--menu-navigation-components-calendar-margin-horizontal, 16px);
}

.type-small .calendar-container,.type-regular .calendar-container,.type-large .calendar-container {
    flex-shrink: 0;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
  }

.type-xlarge .calendar-container {
    flex: 1 1 0;
    min-width: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    overflow: hidden;
    padding-left: var(--app-components-system-menu-margin-horizontal, 16px);
    padding-right: var(--app-components-system-menu-margin-horizontal, 16px);
  }

.days-container {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-inactive-color);
  text-align: center;
}

.type-small .days-container,.type-regular .days-container,.type-large .days-container {
    display: contents;
  }

.type-xlarge .days-container {
    display: flex;
  }

.day-label {
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.type-xlarge .day-label {
    flex: 1 0 0;
    min-width: 0;
  }

.type-small .grid-container,.type-regular .grid-container,.type-large .grid-container {
    display: contents;
  }

.type-xlarge .grid-container {
    flex: 1 1 0;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    grid-template-rows: repeat(6, minmax(0, 1fr));
    gap: 1px;
    background-color: var(--border-outline-color);
    border: 1px solid var(--border-outline-color);
    border-radius: 6px;
    overflow: clip;
  }

.type-small .grid-row,.type-regular .grid-row,.type-large .grid-row {
    display: contents;
  }

.type-xlarge .grid-row {
    display: contents;
  }

.type-xlarge .grid-container obc-date-item {
  --normal-enabled-border-color: transparent;
  --normal-disabled-border-color: transparent;
  --normal-hover-border-color: transparent;
  --normal-pressed-border-color: transparent;
  --normal-disabled-background-color: var(--container-background-color);
  height: 100%;
  width: 100%;
  overflow: clip;
}

.type-xlarge .grid-container .grid-row:first-child obc-date-item:first-child {
  --_obc-date-item-border-top-left-radius: 5px;
}

.type-xlarge .grid-container .grid-row:first-child obc-date-item:last-child {
  --_obc-date-item-border-top-right-radius: 5px;
}

.type-xlarge .grid-container .grid-row:last-child obc-date-item:first-child {
  --_obc-date-item-border-bottom-left-radius: 5px;
}

.type-xlarge .grid-container .grid-row:last-child obc-date-item:last-child {
  --_obc-date-item-border-bottom-right-radius: 5px;
}

.event-panel {
  flex: 1 1 0;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.type-small .event-panel,.type-regular .event-panel {
    border-top: 1px solid var(--border-divider-color);
  }

.type-large .event-panel,.type-xlarge .event-panel {
    border-left: 1px solid var(--border-divider-color);
    width: var(--menu-navigation-components-calendar-event-width, 420px);
    flex: none;
  }

.event-panel obc-scrollbar {
  flex: 1 1 0;
  min-height: 0;
  width: 100%;
}

.footer-container {
  border-top: 1px solid var(--border-divider-color);
  padding: var(--menu-navigation-components-calendar-padding-horizontal, 4px);
  flex-shrink: 0;
}
`,b=class extends i{constructor(...e){super(...e),this.type=d.Regular,this.date=new Date,this.selectedDate=null,this.events=[],this.hasEventList=!0,this.hasFooter=!0,this.firstDayOfWeek=1,this.footerLabel=`Calendar`,this._displayMonth=new Date}willUpdate(e){if(e.has(`date`)&&(this._displayMonth=new Date(this.date.getFullYear(),this.date.getMonth(),1)),e.has(`selectedDate`)&&this.selectedDate){let e=this.selectedDate.getMonth(),t=this.selectedDate.getFullYear();(e!==this._displayMonth.getMonth()||t!==this._displayMonth.getFullYear())&&(this._displayMonth=new Date(t,e,1))}}_getEventsForDate(e){return this.events.filter(t=>g(t.date,e))}get _monthOptions(){let e=[];for(let t=-6;t<=6;t++){let n=new Date(this._displayMonth.getFullYear(),this._displayMonth.getMonth()+t,1);e.push({value:`${n.getFullYear()}-${n.getMonth()}`,label:p(n,this.locale)})}return e}get _monthValue(){return`${this._displayMonth.getFullYear()}-${this._displayMonth.getMonth()}`}_navigateDay(e){let t=this.selectedDate??this._displayMonth,n=new Date(t.getFullYear(),t.getMonth(),t.getDate()+e);this.selectedDate=n,(n.getMonth()!==this._displayMonth.getMonth()||n.getFullYear()!==this._displayMonth.getFullYear())&&(this._displayMonth=new Date(n.getFullYear(),n.getMonth(),1),this.dispatchEvent(new CustomEvent(`month-change`,{bubbles:!0,composed:!0,detail:{date:this._displayMonth}}))),this.dispatchEvent(new CustomEvent(`date-select`,{bubbles:!0,composed:!0,detail:{date:n,events:this._getEventsForDate(n)}}))}_handlePrevDay(){this._navigateDay(-1)}_handleNextDay(){this._navigateDay(1)}_handleTodayClick(){let e=new Date;this._displayMonth=new Date(e.getFullYear(),e.getMonth(),1),this.selectedDate=e,this.dispatchEvent(new CustomEvent(`today-click`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`date-select`,{bubbles:!0,composed:!0,detail:{date:e,events:this._getEventsForDate(e)}}))}_handleNewEventClick(){this.dispatchEvent(new CustomEvent(`new-event-click`,{bubbles:!0,composed:!0}))}_handleDateClick(e){this.selectedDate=e.date,e.isCurrentMonth||(this._displayMonth=new Date(e.date.getFullYear(),e.date.getMonth(),1)),this.dispatchEvent(new CustomEvent(`date-select`,{bubbles:!0,composed:!0,detail:{date:e.date,events:e.events}}))}_handleMonthDropdownChange(e){let[t,n]=e.detail.value.split(`-`).map(Number);this._displayMonth=new Date(t,n,1),this.dispatchEvent(new CustomEvent(`month-change`,{bubbles:!0,composed:!0,detail:{date:this._displayMonth}}))}_handleCalendarClick(){this.dispatchEvent(new CustomEvent(`calendar-click`,{bubbles:!0,composed:!0}))}render(){let t=this.type===d.Small,n=this.type===d.XLarge,i=(this.type===d.Large||n)&&this.hasEventList,a=this.hasFooter&&!n;return e`
      <div
        class=${r({wrapper:!0,[`type-${this.type}`]:!0})}
      >
        ${this._renderHeader(i,n)}
        ${this._renderContent(t,n)}
        ${a?this._renderFooter():o}
      </div>
    `}_renderHeader(t,n){if(n){let n=p(this._displayMonth,this.locale);return e`
        <div class="title-container">
          <div class="xlarge-label">
            <obi-calendar-google></obi-calendar-google>
            <span class="month-label">${n}</span>
          </div>
          ${t?e`
                  <obc-button
                    variant="raised"
                    showLeadingIcon
                    @click=${this._handleNewEventClick}
                  >
                    <obi-up-iec slot="leading-icon"></obi-up-iec>
                    New event
                  </obc-button>
                `:o}
          ${this._renderNavigation()}
        </div>
      `}return e`
      <div class="title-container">
        <obc-dropdown-button
          flat
          style="flex: 1 1 0; min-width: 0;"
          .options=${this._monthOptions}
          .value=${this._monthValue}
          @change=${this._handleMonthDropdownChange}
        ></obc-dropdown-button>
        ${t?e`
                <obc-button
                  variant="flat"
                  showLeadingIcon
                  @click=${this._handleNewEventClick}
                >
                  <obi-up-iec slot="leading-icon"></obi-up-iec>
                  New event
                </obc-button>
              `:o}
        <obc-divider></obc-divider>
        ${this._renderNavigation()}
      </div>
    `}_renderNavigation(){return e`
      <div class="navigation-container">
        <obc-icon-button
          variant="flat"
          cornerLeft
          aria-label="Previous"
          @click=${this._handlePrevDay}
        >
          <obi-chevron-left-google></obi-chevron-left-google>
        </obc-icon-button>
        <obc-button variant="flat" @click=${this._handleTodayClick}
          >Today</obc-button
        >
        <obc-icon-button
          variant="flat"
          cornerRight
          aria-label="Next"
          @click=${this._handleNextDay}
        >
          <obi-chevron-right-google></obi-chevron-right-google>
        </obc-icon-button>
      </div>
    `}_renderContent(t,n){return e`
      <div class="content-container">
        ${this._renderCalendarGrid(t,n)}
        ${this.hasEventList?this._renderEventPanel():o}
      </div>
    `}_renderCalendarGrid(t,n){let r=m(this.locale,this.firstDayOfWeek),i=f(this._displayMonth.getFullYear(),this._displayMonth.getMonth(),this.firstDayOfWeek,this.events),a=n?v.Large:v.Small,o=i;if(t&&this.selectedDate){let e=this.selectedDate,t=i.findIndex(t=>t.some(t=>g(t.date,e)));o=t>=0?[i[t]]:[i[0]]}return e`
      <div class="calendar-container">
        <div class="days-container">
          ${r.map(t=>e`<div class="day-label">${t}</div>`)}
        </div>
        <div class="grid-container">
          ${o.map(t=>e`
              <div class="grid-row">
                ${t.map(t=>e`
                    <obc-date-item
                      .size=${a}
                      .date=${t.dayNumber}
                      .events=${t.events}
                      ?isToday=${t.isToday}
                      ?checked=${this.selectedDate?g(t.date,this.selectedDate):!1}
                      ?disabled=${!t.isCurrentMonth}
                      @date-click=${e=>{e.stopPropagation(),this._handleDateClick(t)}}
                    ></obc-date-item>
                  `)}
              </div>
            `)}
        </div>
      </div>
    `}_renderEventPanel(){let t=this.selectedDate??new Date,n=h(this.events),r=Array.from(n.keys()).sort(),i=_(t),a=new Date(this._displayMonth.getFullYear(),this._displayMonth.getMonth()+1,0),o=_(a),s=r.filter(e=>e>=i&&e<=o);return e`
      <div class="event-panel">
        <obc-scrollbar class="obc-thin-scrollbar" transparent-track>
          ${s.map(t=>{let[r,i,a]=t.split(`-`).map(Number),o=new Date(r,i-1,a),s=n.get(t)??[];return e`
              <obc-event-list
                .date=${o}
                .events=${s}
                .locale=${this.locale}
                .showHeader=${!0}
              ></obc-event-list>
            `})}
        </obc-scrollbar>
      </div>
    `}_renderFooter(){return e`
      <div class="footer-container">
        <obc-navigation-item
          label=${this.footerLabel}
          href=${n(this.footerHref)}
          hasIcon
          hasTrailingIcon
          @click=${this._handleCalendarClick}
        >
          <obi-calendar-date-google slot="icon"></obi-calendar-date-google>
          <obi-application-open-google
            slot="trailing-icon"
          ></obi-application-open-google>
        </obc-navigation-item>
      </div>
    `}static{this.styles=c(y)}};l([a({type:String})],b.prototype,`type`,void 0),l([a({attribute:!1})],b.prototype,`date`,void 0),l([a({attribute:!1})],b.prototype,`selectedDate`,void 0),l([a({type:Array,attribute:!1})],b.prototype,`events`,void 0),l([a({type:Boolean,attribute:!1})],b.prototype,`hasEventList`,void 0),l([a({type:Boolean,attribute:!1})],b.prototype,`hasFooter`,void 0),l([a({type:String})],b.prototype,`locale`,void 0),l([a({type:Number})],b.prototype,`firstDayOfWeek`,void 0),l([a({type:String})],b.prototype,`footerLabel`,void 0),l([a({type:String})],b.prototype,`footerHref`,void 0),l([t()],b.prototype,`_displayMonth`,void 0),b=l([s(`obc-calendar`)],b);export{d as CalendarType,b as ObcCalendar};