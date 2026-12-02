import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o}from"./index-h7jRc6dQ.js";import{n as s,t as c}from"./checkbox-item-Blz5vkkL.js";import{computeHiddenRows as l}from"./checkbox-list-visibility-Dp8vygH1.js";var u=o`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

.list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

::slotted([hidden]) {
  display: none; /* collapsed rows leave layout; :host is display:block so [hidden] alone would not win */
}
`,d=class extends t{constructor(...e){super(...e),this.hoverStyle=s.touchTarget,this.onExpandToggle=e=>{let t=e.target;t instanceof c&&(t.expanded=e.detail,this.sync())}}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`group`),this.mutationObserver=new MutationObserver(()=>this.sync()),this.mutationObserver.observe(this,{childList:!0,attributes:!0,attributeFilter:[`expandable`,`expanded`,`level`],subtree:!0}),this.addEventListener(`expand-toggle`,this.onExpandToggle)}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.mutationObserver=void 0,this.removeEventListener(`expand-toggle`,this.onExpandToggle)}firstUpdated(){this.sync()}updated(e){e.has(`hoverStyle`)&&this.sync()}rows(){return Array.from(this.children).filter(e=>e instanceof c)}sync(){let e=this.rows(),t=l(e);e.forEach((e,n)=>{e.hoverStyle=this.hoverStyle,e.hidden=t[n]})}render(){return e`<div class="list">
      <slot @slotchange=${()=>this.sync()}></slot>
    </div>`}static{this.styles=i(u)}};a([n({type:String})],d.prototype,`hoverStyle`,void 0),d=a([r(`obc-checkbox-list`)],d);export{d as ObcCheckboxList};