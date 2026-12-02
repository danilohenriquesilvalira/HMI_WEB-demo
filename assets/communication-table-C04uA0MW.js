import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o}from"./index-ChT0uVmO.js";import{t as s}from"./table-yslK6lIV.js";var c=o`* {
  -webkit-tap-highlight-color: transparent;
}
obc-table {
  height: 100%;
  display: block;
}
obc-table::part(grid) {
    grid-template-columns: auto 1fr auto auto;
  }
obc-table::part(row) {
    min-height: 64px;
  }
obc-table::part(leading-icon cell) {
    padding-right: calc(
      var(--ui-components-communication-item-label-spacing, 8px) / 2
    );
    padding-left: var(
      --ui-components-communication-item-padding-horizontal,
      16px
    );
  }
obc-table::part(leading-icon icon unread),obc-table::part(leading-icon icon selected) {
    color: var(--instrument-enhanced-secondary-color);
  }
obc-table::part(leading-icon icon unread)::after {
    content: "";
    display: block;
    width: var(--ui-components-communication-item-notification-dot-size, 6px);
    height: var(--ui-components-communication-item-notification-dot-size, 6px);
    background-color: var(--instrument-enhanced-secondary-color);
    border-radius: 50%;
    position: absolute;
    left: 6px;
    bottom: 0;
    top: 0;
    margin: auto;
  }
obc-table::part(message cell) {
    display: grid;
    padding-left: calc(
      var(--ui-components-communication-item-label-spacing, 8px) / 2
    );
    grid-template-columns: auto 1fr;
    grid-template-areas: "title title" "icon text";
    column-gap: var(
      --ui-components-communication-item-label-spacing-description,
      4px
    );
    color: var(--on-flat-neutral-color);
  }
obc-table::part(message cell unread),obc-table::part(message cell selected) {
    color: var(--on-flat-active-color);
  }
obc-table::part(message cell no-icon) {
    grid-template-areas: "title title" "text text";
  }
obc-table::part(message title) {
    grid-area: title;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    text-align: left;
  }
obc-table::part(message title unread),obc-table::part(message title selected) {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
obc-table::part(message icon) {
    grid-area: icon;
    height: 16px;
    width: 16px;
    display: block;
  }
obc-table::part(message text) {
    grid-area: text;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    text-align: left;
  }
obc-table::part(label) {
    color: var(--on-flat-neutral-color);
    justify-content: center;
    align-items: center;
    padding-right: calc(
      var(--ui-components-communication-item-label-spacing, 8px) / 2
    );
  }
obc-table::part(label title) {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
obc-table::part(label text) {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
obc-table::part(actionIcon) {
    color: var(--on-flat-neutral-color);
    padding-left: calc(
      var(--ui-components-communication-item-label-spacing, 8px) / 2
    );
  }
`,l=class extends t{constructor(...e){super(...e),this.data=[],this.showLeadingIcon=!0,this.showLabel=!0,this.showActionIcon=!0,this.largeLeadingIcon=!1}render(){let t=[];this.showLeadingIcon&&t.push({label:``,key:`leadingIcon`}),t.push({label:`Title`,key:`title`}),this.showLabel&&t.push({label:`Label`,key:`label`}),this.showActionIcon&&t.push({label:`Action`,key:`actionIcon`});let n=this.data.map(e=>({selected:e.selected,id:e.id,leadingIcon:{type:s.Regular,largeIcon:this.largeLeadingIcon,icon:e.leadingIcon,cssPart:`leading-icon`+(e.unread?` unread`:``)+(e.selected?` selected`:``)},title:{type:s.Regular,title:e.title,text:e.description,icon:e.descriptionIcon,vertical:!0,cssPart:`message`+(e.unread?` unread`:``)+(e.descriptionIcon?``:` no-icon`)+(e.selected?` selected`:``)},label:{type:s.Regular,title:e.label1,text:e.label2,vertical:!0,cssPart:`label`},actionIcon:{type:s.Regular,icon:e.actionIcon,cssPart:`actionIcon`}}));return e`<obc-table
      .data=${n}
      .columns=${t}
      .showHeader=${!1}
      rowDivider
      @row-click=${this._handleRowClick}
    ></obc-table>`}_handleRowClick(e){this.dispatchEvent(new CustomEvent(`row-click`,{detail:{rowId:e.detail.row.id}}))}static{this.styles=i(c)}};a([n({type:Array})],l.prototype,`data`,void 0),a([n({type:Boolean,attribute:!1})],l.prototype,`showLeadingIcon`,void 0),a([n({type:Boolean,attribute:!1})],l.prototype,`showLabel`,void 0),a([n({type:Boolean,attribute:!1})],l.prototype,`showActionIcon`,void 0),a([n({type:Boolean})],l.prototype,`largeLeadingIcon`,void 0),l=a([r(`obc-communication-table`)],l);export{l as ObcCommunicationTable};