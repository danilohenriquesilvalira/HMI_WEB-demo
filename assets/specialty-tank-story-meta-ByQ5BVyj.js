import{$r as e,Hn as t,Ht as n,Lr as r,Un as i,Ut as a,Vn as o,Vt as s,Wt as c,b as l,cr as u,or as d,v as f}from"./index-BM83JqvP.js";import{argTypesAlertFrame as p}from"./alert-frame-storybook-helpers-C3bOfkWT.js";import"./icon-display-brilliance-low-DAy4FAiP.js";import"./icon-display-brilliance-proposal-B22c1Bne.js";import"./icon-palette-day-tGnFDcCx.js";import"./icon-placeholder-0yVJZiIX.js";import"./icon-radar-iec-BDzshDeh.js";import"./icon-search-mE1xeNml.js";import"./icon-ship-C1z-L56c.js";[`placeholder`,`search`,`display-brilliance-low`,`display-brilliance-proposal`,`radar-iec`,`palette-day`,`ship`,`close-google`].sort();function m(t,n){let r=n.globals?.cross??!1;return e` <style>
      .wrapper {
        width: 100%;
        height: 100vh;
        position: relative;
      }

      .wrapper > * {
        position: absolute;
        top: 50%;
        left: 50%;
      }

      .wrapper.cross::before {
        content: '';
        display: block;
        position: absolute;
        top: 0;
        bottom: 0;
        width: 1px;
        left: calc(50% - 0.5px);
        background-color: rgb(0, 0, 0, 0.3);
      }

      .wrapper.cross::after {
        content: '';
        display: block;
        position: absolute;
        left: 0;
        right: 0;
        height: 1px;
        top: calc(50% - 0.5px);
        background-color: rgb(0, 0, 0, 0.3);
        z-index: -100;
      }
    </style>
    <div class="wrapper ${r?`cross`:``}">${t()}</div>`}function h(e){return{args:{medium:f.regular,static:!1,showIcon:!0,tag:`#0000`,positioning:l.point,clickable:!0,activated:!1,badgeControl:a.None,badgeAlert:s.None,badgeInterlock:c.None,badgeCommandLocked:n.None,alert:!1,alertFrameType:i.SmallSideFlip,alertFrameThickness:t.Small,alertFrameStatus:r.Alarm,alertFrameMode:o.ackedActive,showAlertCategoryIcon:!0,showAlertIcon:!1},argTypes:{medium:{options:Object.values(f),control:{type:`radio`}},positioning:{options:Object.values(l),control:{type:`radio`}},badgeControl:{options:Object.values(a),control:{type:`select`}},badgeAlert:{options:Object.values(s),control:{type:`select`}},badgeInterlock:{options:Object.values(c),control:{type:`select`}},badgeCommandLocked:{options:Object.values(n),control:{type:`select`}},...p},decorators:[m],render:t=>u`
      <${e}
        .medium=${t.medium}
        .static=${t.static}
        .showIcon=${t.showIcon}
        .tag=${t.tag}
        .positioning=${t.positioning}
        .clickable=${t.clickable}
        ?activated=${t.activated}
        .badgeControl=${t.badgeControl}
        .badgeAlert=${t.badgeAlert}
        .badgeInterlock=${t.badgeInterlock}
        .badgeCommandLocked=${t.badgeCommandLocked}
        ?alert=${t.alert}
        .alertFrameType=${t.alertFrameType}
        .alertFrameThickness=${t.alertFrameThickness}
        .alertFrameStatus=${t.alertFrameStatus}
        .alertFrameMode=${t.alertFrameMode}
        .showAlertCategoryIcon=${t.showAlertCategoryIcon}
        .showAlertIcon=${t.showAlertIcon}
      ></${e}>
    `}}var g={Default:{},Graphic:{args:{medium:f.graphic}},Medium:{args:{medium:f.medium}},Static:{args:{static:!0}},WithoutIcon:{args:{medium:f.medium,showIcon:!1}},WithBadges:{args:{medium:f.medium,badgeControl:a.Auto,badgeAlert:s.Silence,badgeInterlock:c.Interlock,badgeCommandLocked:n.CommandLocked}},WithAlert:{args:{medium:f.medium,alert:!0}}};export{d as literal,h as specialtyTankMeta,g as specialtyTankStories};