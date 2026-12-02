import{i as e,r as t}from"./readout-OxOgVT3v.js";import{n}from"./instrument-readout-BSIwR6rk.js";import{$r as r,Zr as i,ai as a,ti as o}from"./index-thUkKZhw.js";var s=a({CenterReadoutArrangement:()=>l,CompassReadoutSource:()=>c,centerReadoutStyles:()=>m,renderCenterReadouts:()=>p,resolveCompassCenterReadouts:()=>d}),c=function(e){return e.hdg=`hdg`,e.cog=`cog`,e.rot=`rot`,e}({}),l=function(e){return e.primarySecondary=`primary-secondary`,e.stacked=`stacked`,e.row=`row`,e}({}),u={hdg:{label:`HDG`,unit:`DEG`},cog:{label:`COG`,unit:`DEG`},rot:{label:`ROT`,unit:`°/min`}};function d(e,n){return e.map((e,r)=>{let i=u[e.source],a;switch(e.source){case`hdg`:a=n.heading;break;case`cog`:a=n.courseOverGround;break;case`rot`:a=n.rateOfTurnDegreesPerMinute??null}return{value:a,label:e.label??i.label,unit:e.unit??i.unit,fractionDigits:e.fractionDigits??0,size:e.size??(r===0?t.large:t.medium),priority:n.priorityFor(e.source)}})}function f(r){let i=r.size??t.large;return n({value:r.value??void 0,label:r.label,unit:r.unit,fractionDigits:r.fractionDigits,priority:r.priority,size:i,stacking:i===t.large?e.inline:e.stacked,centerValue:r.centerValue??!1,centerMeta:r.centerMeta??!1})}function p(e,t=`primary-secondary`){let[n,...a]=e;return n?t===`row`?r`
      <div class="center-readout-row">
        ${f(n)}
        ${a.map(e=>r`
            <div class="center-readout-vertical-divider"></div>
            ${f(e)}
          `)}
      </div>
    `:t===`stacked`?r`
      <div class="center-readout-group">
        ${f(n)}
        ${a.map(e=>r`
            <div class="center-readout-divider"></div>
            ${f(e)}
          `)}
      </div>
    `:r`
    <div class="center-readout-group">
      ${f(n)}
      ${a.length>0?r`
              <div class="center-readout-divider"></div>
              <div class="center-readout-secondary-row">
                ${a.map(e=>f(e))}
              </div>
            `:i}
    </div>
  `:r`${i}`}var m=o`
  .center-readout-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: fit-content;
    gap: 8px;
  }

  .center-readout-divider {
    align-self: stretch;
    height: 1px;
    background: var(--border-divider-color);
  }

  .center-readout-secondary-row {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    gap: 8px;
  }

  .center-readout-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .center-readout-vertical-divider {
    width: 1px;
    height: 48px;
    background: var(--border-divider-color);
  }
`;export{p as a,s as i,c as n,d as o,m as r,l as t};