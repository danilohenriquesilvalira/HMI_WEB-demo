import{$r as e,Bt as t,Gt as n,Rt as r,Yr as i,ii as a,ri as o,zt as s}from"./index-BM83JqvP.js";import"./icon-threeway-digital-closed-bottom-BPXSf2Qt.js";import"./icon-threeway-digital-closed-left-DzkdXvB-.js";import"./icon-threeway-digital-closed-right-D4mvVV8E.js";import"./icon-threeway-digital-closed-DauKxk_Q.js";import"./icon-threeway-digital-open-BeVqIgqt.js";var c=function(e){return e.regular=`regular`,e.flat=`flat`,e}({}),l=class extends n{constructor(...e){super(...e),this.open1=!1,this.open2=!1,this.open3=!1,this.orientation=r.bottom,this.flows=[],this.variant=`regular`}get ports(){return[this.open1,this.open2,this.open3]}get _on(){return this.ports.filter(Boolean).length>=2}get extraReadouts(){return this.showStatus?s(this._on,this.flows):[]}renderIcon(n){let r=`display: block; transform: rotate(${t(this.orientation)}deg); line-height: 0;`,i=this.ports;if(!this._on)return e`<obi-threeway-digital-closed
        usecsscolor
        slot=${n}
        style=${r}
      ></obi-threeway-digital-closed>`;switch(i.indexOf(!1)){case 0:return e`<obi-threeway-digital-closed-left
          usecsscolor
          slot=${n}
          style=${r}
        ></obi-threeway-digital-closed-left>`;case 1:return e`<obi-threeway-digital-closed-bottom
          usecsscolor
          slot=${n}
          style=${r}
        ></obi-threeway-digital-closed-bottom>`;case 2:return e`<obi-threeway-digital-closed-right
          usecsscolor
          slot=${n}
          style=${r}
        ></obi-threeway-digital-closed-right>`;default:return e`<obi-threeway-digital-open
          usecsscolor
          slot=${n}
          style=${r}
        ></obi-threeway-digital-open>`}}get icon(){return e`${this.renderIcon(`icon`)}${this.renderIcon(`icon-silhouette`)}`}};o([i({type:Boolean})],l.prototype,`open1`,void 0),o([i({type:Boolean})],l.prototype,`open2`,void 0),o([i({type:Boolean})],l.prototype,`open3`,void 0),o([i({type:String})],l.prototype,`orientation`,void 0),o([i({type:Array,attribute:!1})],l.prototype,`flows`,void 0),o([i({type:String})],l.prototype,`variant`,void 0),l=o([a(`obc-digital-threeway-valve`)],l);export{c as DigitalThreewayValveVariant,l as ObcDigitalThreewayValve};