import{$r as e,Jr as t,Xr as n,Yr as r,ii as i,ni as a,qr as o,ri as s,t as c,ti as l}from"./index-CmsU_36H.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

.chart-container {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

#chart {
  position: relative;
  width: 32px;
  height: 32px;
  background: var(--instrument-frame-primary-color);
  border-radius: 4px;
  border: 1px solid var(--instrument-frame-tertiary-color);
}

#chart canvas {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

#dot {
  position: absolute;
  width: 4px;
  height: 4px;
  right: -3.5px;
  bottom: 0;
  border-radius: 50%;
  background: var(--element-neutral-color);
  border: 1px solid var(--border-silhouette-color);
}
`,d=class extends n{constructor(...e){super(...e),this.data=[[],[]],this.y=24,this.uplot=null}getCssColor(e){return getComputedStyle(this).getPropertyValue(e).trim()}firstUpdated(){let e={width:32,height:32,scales:{x:{time:!1,show:!1},y:{auto:!0,show:!1,range:(e,t,n,r)=>{let i=this.maxY??n-(this.minY??t);return[this.minY??t-i*.1,this.maxY??n+i*.1]}}},series:[{},{stroke:this.getCssColor(`--element-neutral-color`),width:1,points:{show:!1}}],axes:[{show:!1},{ticks:{show:!1},show:!1,grid:{show:!1}}],legend:{show:!1},cursor:{show:!1}};this.uplot=new c(e,this.data,this.chart),requestAnimationFrame(()=>this.updateY())}updatePalette(){if(!this.uplot)return;let e=this.getCssColor(`--element-neutral-color`);this.uplot.setSeries(1,{stroke:e,width:1,points:{show:!1}})}updateY(){if(!this.uplot)return;let e=this.data[1][this.data[1].length-1],t=this.uplot.scales.y.valToPct(e);this.y=t*32-3}updated(e){e.has(`data`)&&(this.updatePalette(),this.uplot?.setData(this.data),requestAnimationFrame(()=>this.updateY()))}render(){return e`
      <div class="chart-container">
        <div id="chart">
          <div id="dot" style="transform: translateY(${-this.y}px);"></div>
        </div>
      </div>
    `}static{this.styles=a(u)}};s([r({type:Array})],d.prototype,`data`,void 0),s([r({type:Number})],d.prototype,`minY`,void 0),s([r({type:Number})],d.prototype,`maxY`,void 0),s([o(`#chart`)],d.prototype,`chart`,void 0),s([t()],d.prototype,`y`,void 0),d=s([i(`obc-graph-mini`)],d);export{d as ObcGraphMini};