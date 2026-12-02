import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-thUkKZhw.js";import{ObcPivotItemDirection as c}from"./pivot-item-CxwKhpTS.js";var l=s`* {
  -webkit-tap-highlight-color: transparent;
}

.pivot-group {
  display: flex;
  position: relative;
}

.pivot-group.direction-horizontal {
  flex-direction: row;
  align-items: flex-start;
  width: 100%;
}

.pivot-group.direction-vertical {
  flex-direction: column;
  align-items: stretch;
  height: fit-content;
}

.pivot-group.direction-horizontal ::slotted(obc-pivot-item) {
  flex: 1 1 0;
}

.pivot-group.direction-vertical ::slotted(obc-pivot-item) {
  flex: 1 1 0;
  width: 100%;
}
`,u=class extends n{constructor(...e){super(...e),this.direction=c.horizontal,this.selectedValue=``,this.allowDeselect=!1}handleItemSelected(e){e.stopPropagation();let{value:t}=e.detail;this.selectedValue=this.allowDeselect&&this.selectedValue===t?``:t,this.updateChildItems(),this.dispatchEvent(new CustomEvent(`change`,{detail:{selectedValue:this.selectedValue},bubbles:!0,composed:!0}))}updateChildItems(){this.querySelectorAll(`obc-pivot-item`).forEach(e=>{e.selected=e.value===this.selectedValue,e.direction=this.direction})}firstUpdated(){this.updateComplete.then(()=>{this.updateChildItems()})}updated(e){(e.has(`selectedValue`)||e.has(`direction`))&&this.updateChildItems()}render(){let n=t({"pivot-group":!0,"direction-horizontal":this.direction===c.horizontal,"direction-vertical":this.direction===c.vertical});return e`
      <div class=${n} @selected=${this.handleItemSelected}>
        <slot></slot>
      </div>
    `}static{this.styles=a(l)}};o([r({type:String})],u.prototype,`direction`,void 0),o([r({type:String})],u.prototype,`selectedValue`,void 0),o([r({type:Boolean})],u.prototype,`allowDeselect`,void 0),u=o([i(`obc-pivot-item-group`)],u);export{u as ObcPivotItemGroup};