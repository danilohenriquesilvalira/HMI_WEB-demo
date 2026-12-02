import{$r as e,Xr as t,Yr as n,ai as r,ri as i,ti as a}from"./index-thUkKZhw.js";import{n as o,r as s,t as c}from"./poi-object-Bng1POEr.js";var l=r({AbstractPoiObject:()=>u,ObcPoiObjectState:()=>c,ObcPoiObjectStyle:()=>o,ObcPoiObjectType:()=>s}),u=class extends t{constructor(...e){super(...e),this.objectStyle=o.Regular,this.state=c.Unchecked,this.interactive=!1}get icon(){return e`<slot></slot>`}get baseType(){return s.Regular}render(){return e`<obc-poi-object
      exportparts="background-frame"
      .type=${this.baseType}
      .objectStyle=${this.objectStyle}
      .state=${this.state}
      ?interactive=${this.interactive}
    >
      ${this.icon}
    </obc-poi-object>`}static{this.styles=[a`
      :host {
        display: contents;
      }

      slot {
        display: flex;
        width: 100%;
        height: 100%;
        align-items: center;
        justify-content: center;
      }
    `]}};i([n({type:String})],u.prototype,`objectStyle`,void 0),i([n({type:String})],u.prototype,`state`,void 0),i([n({type:Boolean})],u.prototype,`interactive`,void 0);export{l as n,u as t};