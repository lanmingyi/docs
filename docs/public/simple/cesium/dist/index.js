import * as Ie from "cesium";
import { SceneMode as H, GeographicTilingScheme as gt, Ion as ii, LabelStyle as sn, Color as D, HorizontalOrigin as lt, VerticalOrigin as an, Cartesian2 as V, Entity as ri, ScreenSpaceEventType as ie, KeyboardEventModifier as cn, Viewer as ln, CzmlDataSource as un, CustomDataSource as _t, DefaultProxy as oi, WebMapServiceImageryProvider as si, WebMapTileServiceImageryProvider as ai, CesiumTerrainProvider as ci, EllipsoidTerrainProvider as dn, Rectangle as Oe, GeoJsonDataSource as li, PolylineGraphics as ui, ArcType as di, CameraEventType as ge, Camera as fi, Ellipsoid as Xe, Math as U, Cartesian3 as h, JulianDate as W, PolygonHierarchy as qe, ConstantProperty as ke, ConstantPositionProperty as fn, Cartographic as R, EllipsoidGeodesic as yt, Ray as hn, Plane as pn, IntersectionTests as hi, defined as A, SceneTransforms as pi, VelocityVectorProperty as mi, Event as We, ExtrapolationType as ut, Transforms as gi, Matrix3 as mn, Quaternion as _i, ReferenceFrame as Rt, DeveloperError as gn, GridImageryProvider as yi, destroyObject as vt, Material as T, createPropertyDescriptor as ee, Property as $, PolylineCollection as vi, LabelCollection as wi, PrimitiveCollection as _n, SelectionIndicator as yn, ImageryLayer as Ei, UrlTemplateImageryProvider as Ci, CesiumWidget as bi, HeadingPitchRange as Si, Model as Ti, Matrix4 as Pi } from "cesium";
import { onScopeDispose as wt, defineComponent as Q, shallowRef as Et, provide as Ai, onMounted as vn, onBeforeUnmount as Fe, openBlock as j, createElementBlock as de, renderSlot as dt, useCssVars as Di, ref as he, computed as fe, onUnmounted as wn, createElementVNode as q, toDisplayString as Ct, createCommentVNode as En, h as X, toValue as Ii, nextTick as bt, createBlock as Re, unref as we, withCtx as Ce, withModifiers as Cn, createVNode as Je, watch as Ze, reactive as Li, withDirectives as Mi, Fragment as bn, renderList as Sn, normalizeStyle as xi, vShow as Vi, useAttrs as Oi, resolveComponent as ft, normalizeProps as zt, guardReactiveProps as Wt, mergeProps as ki, createSlots as Ri } from "vue";
import { ElPopover as Tn, ElMessage as zi } from "element-plus";
import { useEventListener as Pn } from "@vueuse/core";
import { storeToRefs as Wi, defineStore as An } from "pinia";
import Fi from "cesium-navigation-es6";
import { MapLocation as Bi } from "@element-plus/icons-vue";
import { polygon as Dn, area as Ni, destination as Gi, featureCollection as Ui, center as $i, point as Ke, midpoint as ji, distance as Hi } from "@turf/turf";
import { area as $a, polygon as ja } from "@turf/turf";
import In from "dayjs";
const J = {
  DEFAULT_VIEWER_NAME: "cesium-box",
  defaultImageryUrl: {
    url: "/map/globe/{z}/{x}/{y}.jpg",
    tilingScheme: new gt(),
    minimumLevel: 0,
    maximumLevel: 19
  },
  defaultTerrainUrl: "/map/terrain/",
  viewerConfig: {
    infoBox: !1,
    animation: !1,
    homeButton: !1,
    geocoder: !1,
    shouldAnimate: !1,
    baseLayerPicker: !1,
    fullscreenButton: !1,
    timeline: !1,
    sceneMode: H.SCENE2D,
    selectionIndicator: !0,
    navigationHelpButton: !1,
    sceneModePicker: !1,
    // terrain: false,
    terrain: void 0
  },
  synchronizeConfig: {
    maxTime: 5,
    interval: 1e3,
    minSpeed: 1e-3,
    cacheSize: 3,
    defaultStopTime: "9999/12/31 23:59:59"
  },
  eventConfig: {
    clickAndDbClickInterval: 100,
    defaultLeftClick: !0,
    defaultRightClick: !1,
    defaultClearClick: !1,
    defaultDoubleClick: !1,
    defaultMouseMove: !1,
    defaultLeftUp: !1,
    defaultLeftDown: !1
  },
  navigation: {
    duration: 3,
    enableCompass: !0,
    enableDistanceLegend: !0,
    enableCompassOuterRing: !0,
    enableZoomControls: !0
  }
  // defaultVectorImageryProviderConfig: {
  //   country: {}
  // }
};
function as(t) {
  ii.defaultAccessToken = t;
}
const Yi = {
  font: "14px sans-serif",
  pixelOffset: new V(18, 0),
  verticalOrigin: an.CENTER,
  horizontalOrigin: lt.LEFT,
  // showBackground: true,
  fillColor: D.WHITE,
  style: sn.FILL_AND_OUTLINE
  // disableDepthTestDistance: Number.POSITIVE_INFINITY,
  // translucencyByDistance: new NearFarScalar(0, 1, 10000000, 0)
}, cs = {
  scale: 1
};
async function ls(t) {
  return t;
}
const St = /* @__PURE__ */ new Map();
function Xi(t) {
  return t.isEntity ? 0 : t.isEmpty ? 1 : 2;
}
function Tt(t, e = P()) {
  return t.has(e) || (t.set(e, /* @__PURE__ */ new Map()), Ne(() => t.delete(e), { viewerName: e })), t.get(e);
}
function Pt(t, e, n) {
  const i = n ? `${e}_${n}` : e;
  return t.has(i) || t.set(i, {
    areaEventMap: /* @__PURE__ */ new Map(),
    isRegistry: !1
  }), t.get(i);
}
function Le(t, e) {
  return t.has(e) || t.set(e, /* @__PURE__ */ new Set()), t.get(e);
}
function qi(t, e, n, i) {
  const r = Tt(St, t), o = Pt(r, e, i).areaEventMap;
  return Le(o, n);
}
function se(t, e) {
  return function(n, i) {
    const r = Xi(i ?? {});
    return Z(
      (s) => {
        const o = P(i == null ? void 0 : i.viewerName), c = Tt(St, o), a = Pt(c, t, e), d = a.areaEventMap;
        Le(d, r).add(n), a.isRegistry || Ji(s, o, t, e);
      },
      i == null ? void 0 : i.viewerName
    ), () => {
      qi(P(i == null ? void 0 : i.viewerName), t, r, e).delete(n);
    };
  };
}
function Ji(t, e, n, i) {
  t.screenSpaceEventHandler.setInputAction(
    (r) => {
      e = P(e);
      const s = Tt(St, e), c = Pt(s, n, i).areaEventMap;
      let a;
      n === ie.MOUSE_MOVE && (a = Ft(r.endPosition, t)), a = Ft(r.position, t), a ? Le(
        c,
        0
        /* entityArea */
      ).forEach((f) => f({ entity: a, position: r })) : Le(
        c,
        1
        /* emptyArea */
      ).forEach((f) => f({ position: r })), Le(
        c,
        2
        /* globalArea */
      ).forEach((u) => u({ position: r }));
    },
    n,
    i
  );
}
function Ft(t, e) {
  var i;
  if (!t)
    return null;
  const n = (i = e == null ? void 0 : e.scene) == null ? void 0 : i.pick(t, 30, 30);
  return n && Ln(n == null ? void 0 : n.id) && n.id;
}
function us(t, e) {
  const n = e.scene.drillPick(t, 20, 30, 30), i = /* @__PURE__ */ new Set();
  return n.forEach((r) => {
    const s = r.id;
    Ln(s) && !i.has(s) && i.add(s);
  }), Array.from(i);
}
function ds(t, e) {
  if (!t)
    return null;
  const n = e.scene.pick(t);
  return n && n.primitive;
}
function fs(t, e) {
  if (!t)
    return null;
  const n = e.scene.pick(t);
  if (n != null && n.primitive)
    return n;
}
function Ln(t) {
  return t instanceof ri;
}
const ue = /* @__PURE__ */ new WeakMap();
function hs(t, e) {
  return $e().then(() => {
    const { viewerName: n } = e ?? {}, i = I(n);
    ue.has(i) || (ue.set(i, /* @__PURE__ */ new Set()), Ne(() => ue.delete(i), { viewerName: P(n) })), ue.get(i).add(t);
  }), () => {
    var n;
    return (n = ue.get(I(e == null ? void 0 : e.viewerName))) == null ? void 0 : n.delete(t);
  };
}
function ps(t) {
  var n;
  const e = I(t);
  (n = ue.get(e)) == null || n.forEach((i) => {
    const r = I();
    i(r);
  });
}
function ms(t) {
  var e;
  (e = ue.get(I(t == null ? void 0 : t.viewerName))) == null || e.clear();
}
function Mn(t, e) {
  const { viewerName: n } = e ?? {};
  let i;
  return Z(
    (r) => {
      i = r.scene.preUpdate.addEventListener(t);
    },
    { viewerName: n }
  ), i;
}
function gs(t, e) {
  const { viewerName: n } = e ?? {}, r = it(n).postRender.addEventListener(t);
  return () => r;
}
function _s(t, e) {
  const { viewerName: n } = e ?? {};
  return Ge(n).onTick.addEventListener(t);
}
function ys(t, e) {
  const n = /* @__PURE__ */ new Set(), i = e == null ? void 0 : e.condition;
  return Z(() => {
    const r = me(
      ({ entity: s }) => {
        if (!(i ? i(s) : !1))
          return;
        const c = It(({ position: d }) => {
          var f;
          const u = Ot(d.endPosition);
          u && ((f = Fr(s)) == null || f.setValue(u));
        });
        n.add(c);
        const a = At(({ position: d }) => {
          c(), t == null || t({ entity: s, position: d }), a();
        });
        n.add(a);
      },
      {
        isEntity: !0
      }
    );
    n.add(r);
  }), () => {
    n.forEach((r) => r == null ? void 0 : r()), n.clear();
  };
}
const Zi = se(ie.LEFT_CLICK), vs = se(ie.LEFT_CLICK, cn.CTRL), me = se(ie.LEFT_DOWN), ws = se(ie.LEFT_DOWN, cn.CTRL), At = se(ie.LEFT_UP), Dt = se(ie.RIGHT_CLICK), Ki = se(ie.LEFT_DOUBLE_CLICK), It = se(ie.MOUSE_MOVE), re = /* @__PURE__ */ new Map(), { viewerConfig: Qi } = J;
function er(t, e) {
  if (re.has(t))
    return console.warn(`名称为${t} 的视图已经存在`), re.get(t);
  re.set(t, new ln(t, Kr({}, Qi, e ?? {})));
  const n = re.get(t);
  return ar(t, n), ir(n), n;
}
function I(t) {
  const e = t ?? J.DEFAULT_VIEWER_NAME;
  return xn(e) ? e : re.get(e);
}
function P(t) {
  return t ?? J.DEFAULT_VIEWER_NAME;
}
function tr(t = J.DEFAULT_VIEWER_NAME) {
  re.delete(t);
}
function nr(t = J.DEFAULT_VIEWER_NAME) {
  var n;
  const e = I(t);
  sr(t), (n = I(e)) == null || n.destroy(), tr(t);
}
function Es() {
}
function Cs(t = J.DEFAULT_VIEWER_NAME) {
  return re.has(t);
}
function bs(t) {
  return !t || !xn(t) ? (console.warn("请先创建Viewer"), !1) : !0;
}
function xn(t) {
  return t instanceof ln;
}
function Be(t) {
  return function(e) {
    var n;
    return (n = I(e)) == null ? void 0 : n[t];
  };
}
function ir(t) {
  const e = I(t).bottomContainer;
  e.style.display = "none";
}
function Ss(t, e, n) {
  I(n).flyTo(t, e);
}
const rr = Be("container"), or = Be("canvas");
function N(t = "", e) {
  const n = or(e);
  n && (n.style.cursor = t);
}
function Vn(t) {
  return function(e, n) {
    I(n)[t] = e;
  };
}
const Me = /* @__PURE__ */ new Map();
function sr(t = P()) {
  var n;
  const e = I(t);
  (n = Me.get(t)) == null || n.forEach((i) => i(e)), Me.delete(t);
}
function Ne(t, e) {
  const n = P(e == null ? void 0 : e.viewerName);
  Me.has(n) || Me.set(n, /* @__PURE__ */ new Set()), Me.get(n).add(t);
}
const Ee = /* @__PURE__ */ new Map();
function Z(t, e) {
  const n = P(Nr(e) ? e.viewerName : e), i = I(P(n));
  if (i)
    return t(i);
  Ee.has(n) || Ee.set(n, /* @__PURE__ */ new Set()), Ee.get(n).add(t);
}
function ar(t, e) {
  const n = Ee.get(t);
  n && n.forEach((i) => i(e)), Ee.delete(t);
}
const te = /* @__PURE__ */ new Map();
function On(t, e, n = P()) {
  te.has(n) || (te.set(n, /* @__PURE__ */ new Map()), Ne(() => te.delete(n), { viewerName: n })), te.get(n).set(t, e);
}
function kn(t, e = P()) {
  var n;
  return (n = te.get(e)) == null ? void 0 : n.has(t);
}
function K(t, e = P()) {
  var n;
  return (n = te.get(e)) == null ? void 0 : n.get(t);
}
const Ts = K;
function cr(t, e = P()) {
  if (!t) {
    console.warn("请输入datasource 名称");
    return;
  }
  const n = new _t(t);
  return On(t, n, e), n;
}
function Ps(t, e = P()) {
  if (!kn(t, e)) {
    const n = cr(t, e);
    I(e).dataSources.add(n);
  }
  return K(t, e);
}
function lr(t, e = P()) {
  return K(t, e);
}
function ur(t, e = P()) {
  var r;
  const n = lr(t, e);
  if (!n)
    return;
  I(e).dataSources.remove(n), (r = te.get(e)) == null || r.delete(t);
}
function As(t = P()) {
  const e = te.get(t);
  e && Array.from(e.values()).forEach((n) => {
    n.entities.removeAll();
  });
}
function Ds(t) {
  te.delete(t);
}
function be(t, e = P()) {
  var n;
  (n = K(t, e)) == null || n.entities.removeAll();
}
function Se(t, e = !1, n) {
  let i;
  K(t) ? i = K(t) : i = new _t(t);
  const r = Rn(t, i);
  return e && r(n), {
    source: i,
    mount: r
  };
}
function Is(t, e = !1) {
  let n;
  K(t) ? n = K(t) : n = new un(t);
  const i = Rn(t, n);
  return e && i(), {
    source: n,
    mount: i
  };
}
function Rn(t, e) {
  return function(n = P()) {
    Z(
      (i) => {
        kn(t, n) || (i.dataSources.add(e), On(t, e, n));
      },
      { viewerName: n }
    );
  };
}
const ht = /* @__PURE__ */ new Map();
function zn(t, e, n = P()) {
  var i;
  ne(n) || (ht.set(n, /* @__PURE__ */ new Map()), Ne(() => ht.delete(n), { viewerName: n })), (i = ne(n)) == null || i.set(t, e);
}
function dr(t = P()) {
  var e;
  (e = ne(t)) == null || e.clear();
}
function Ls(t, e = P()) {
  var n;
  (n = ne(e)) == null || n.delete(t);
}
function ne(t = P()) {
  return ht.get(t);
}
function fr(t, e, n = P()) {
  const i = I(n);
  if (Lt(t, n))
    return Wn(t), !1;
  const r = i.scene.imageryLayers.addImageryProvider(e);
  zn(t, {
    imagery: e,
    imageLayer: r
  });
}
function Ms(t, e, n = P()) {
  const i = I(n);
  if (Lt(t, n))
    return !1;
  hr(n);
  const r = i.scene.imageryLayers.addImageryProvider(e);
  zn(t, {
    imagery: e,
    imageLayer: r
  });
}
function hr(t) {
  I(t).scene.imageryLayers.removeAll(), dr(t);
}
function xs(t) {
  const e = {
    proxy: new oi("/proxy/"),
    parameters: {
      service: "WMS",
      version: "1.3.0",
      transparent: !0,
      format: "image/png"
    },
    ...t
  };
  return new si(e);
}
function pr(t) {
  return new ai({
    tileMatrixLabels: [
      "EPSG:4326:0",
      "EPSG:4326:1",
      "EPSG:4326:2",
      "EPSG:4326:3",
      "EPSG:4326:4",
      "EPSG:4326:5",
      "EPSG:4326:6",
      "EPSG:4326:7",
      "EPSG:4326:8",
      "EPSG:4326:9",
      "EPSG:4326:10",
      "EPSG:4326:11",
      "EPSG:4326:12",
      "EPSG:4326:13",
      "EPSG:4326:14",
      "EPSG:4326:15",
      "EPSG:4326:16",
      "EPSG:4326:17",
      "EPSG:4326:18",
      "EPSG:4326:19",
      "EPSG:4326:20",
      "EPSG:4326:21"
    ],
    format: "image/png",
    tileMatrixSetID: "EPSG:4326",
    ...t
  });
}
function Lt(t, e = P()) {
  var n;
  return (n = ne(e)) == null ? void 0 : n.has(t);
}
function Vs(t, e = P()) {
  var n;
  return (n = ne(e)) == null ? void 0 : n.get(t);
}
const mr = Fn(!1), Wn = Fn(!0);
function gr(t, e = P()) {
  var i;
  const n = (i = ne(e)) == null ? void 0 : i.get(t);
  return n == null ? void 0 : n.imageLayer.show;
}
function Fn(t) {
  return function(e, n = P()) {
    var r;
    const i = (r = ne(n)) == null ? void 0 : r.get(e);
    i != null && i.imageLayer && (i.imageLayer.show = t, i.imageLayer.imageryProvider && (i.imageLayer.imageryProvider.show = t));
  };
}
function Os(t = P()) {
  return ne(t);
}
async function _r(t, e) {
  await $e();
  const n = I(e), { url: i, ...r } = t;
  try {
    n.terrainProvider = await ci.fromUrl(i, r);
  } catch (s) {
    console.error("[addTerrain] 地形加载失败:", i, s);
  }
}
function ks(t) {
  const e = I(t);
  e.terrainProvider = new dn();
}
function Rs(t) {
  return !(I(t).terrainProvider instanceof dn);
}
function zs(t) {
  _r({ url: J.defaultTerrainUrl }, t);
}
function Ws() {
  const t = "global_chart";
  if (Lt(t)) {
    if (gr(t)) {
      mr(t);
      return;
    }
    Wn(t);
  }
  const e = [-179.9999971999999, 179.9999971999999, -61.7333333, 78.3666667], n = Oe.fromDegrees(e[0], e[2], e[1], e[3]), i = pr({
    url: "/vector/geoserver/gwc/service/wmts",
    layer: `${t}_group`,
    tilingScheme: new gt(),
    format: "image/png",
    rectangle: n,
    style: "default"
  });
  fr(t, i);
}
const Ye = /* @__PURE__ */ new WeakMap(), Fs = Mt(H.SCENE2D), Bs = Mt(H.SCENE3D), Ns = Mt(H.COLUMBUS_VIEW);
function Mt(t) {
  return function(e) {
    var i;
    const n = I(e);
    n.scene.mode = t, (i = Ye.get(n)) == null || i.forEach((r) => {
      r == null || r(t);
    });
  };
}
function Gs(t, e) {
  $e().then(() => {
    var i;
    const n = I(e == null ? void 0 : e.viewerName);
    Ye.has(n) || Ye.set(n, /* @__PURE__ */ new Set()), (i = Ye.get(n)) == null || i.add(t);
  });
}
const xe = /* @__PURE__ */ new Map();
function yr(t) {
  const { workspace: e, layerName: n, searchField: i, searchValue: r, maxFeatures: s = 50 } = t, o = {
    version: "1.0.0",
    request: "GetFeature",
    outputFormat: "application/json",
    typeName: `${e}:${n}`
  };
  s && (o.maxFeatures = s), i && (o.cql_filter = encodeURIComponent(`${i} like '%${r}%'`));
  let c = "";
  Object.keys(o).forEach((d) => {
    c += `&${d}=${o[d]}`;
  });
  const a = `/vector/geoserver/${e}/ows?service=WFS${c}`;
  return fetch(a).then((d) => d.json()).then((d) => Promise.resolve(d)).catch((d) => Promise.reject(d));
}
async function Us(t, e = P()) {
  if (xe.has(e))
    return;
  const n = await yr({ workspace: "charts", layerName: "navigational_charts" });
  n.features = n.features.reverse();
  const { clampToGround: i = !0, color: r = D.RED, width: s = 2 } = t ?? {}, o = await li.load(n, {
    clampToGround: i,
    fill: D.TRANSPARENT,
    stroke: r,
    strokeWidth: s
  });
  return i && o.entities.values.forEach((a) => {
    var d;
    if (a.polygon) {
      const f = ((d = a.polygon.hierarchy) == null ? void 0 : d.getValue(Qe())).positions;
      a.polyline = new ui({
        positions: [...f, f[0]],
        clampToGround: i,
        material: r,
        width: s,
        arcType: di.RHUMB
      });
    }
  }), I(e).dataSources.add(o), xe.set(e, o), o;
}
function $s(t = P()) {
  const e = I(t);
  if (xe.has(t)) {
    const n = xe.get(t);
    n == null || n.entities.removeAll(), e.dataSources.remove(n, !0), xe.delete(t);
  }
}
const it = Be("scene"), js = Vn("selectedEntity"), Hs = Vn("trackedEntity");
let ve;
function Ys(t) {
  const e = I();
  ve = Mn(vr(e, t));
}
function Xs() {
  ve && (ve == null || ve(), ve = void 0);
}
function vr(t, e) {
  return function(n, i) {
    var d, u;
    if (!(e != null && e.orientation) || !e.position)
      return;
    const r = (d = e.orientation) == null ? void 0 : d.getValue(i), s = (u = e.position) == null ? void 0 : u.getValue(i), o = Ie.Matrix3.fromQuaternion(r), c = Ie.Matrix4.fromRotationTranslation(o, s), a = Ie.Transforms.fixedFrameToHeadingPitchRoll(c);
    a.heading += Ie.Math.PI_OVER_TWO, e.show = !1, t.camera.setView({
      destination: s,
      orientation: a
    });
  };
}
function wr(t) {
  const e = t.scene.screenSpaceCameraController;
  e.rotateEventTypes = [ge.RIGHT_DRAG, ge.LEFT_DRAG], e.zoomEventTypes = [ge.WHEEL, ge.PINCH], e.translateEventTypes = ge.RIGHT_DRAG, e.tiltEventTypes = [], e.tiltEventTypes = [{ eventType: ge.RIGHT_DRAG }];
}
function qs(t, e) {
  const { west: n, south: i, east: r, north: s } = t;
  $e().then(() => {
    var o;
    (o = pe(e)) == null || o.flyTo({
      destination: Oe.fromDegrees(n, i, r, s)
    });
  });
}
function Js(t, e) {
  pe(e).flyTo(t);
}
const pe = Be("camera");
function Bn(t) {
  return function(e) {
    return pe(e)[t];
  };
}
function Er(t) {
  const { west: e, south: n, east: i, north: r } = t;
  fi.DEFAULT_VIEW_RECTANGLE = Oe.fromDegrees(e, n, i, r);
}
function Zs(t, e = P()) {
  return Z(() => {
    pe(e).changed.addEventListener(t);
  }), () => {
    pe(e).changed.removeEventListener(t);
  };
}
const Nn = Bn("positionCartographic"), Ks = Qr(Nn, "height");
function Qs(t, e) {
  it(e).mode === H.SCENE2D && pe(e).zoomIn(t);
}
const ea = Bn("position");
function Gn(t, e) {
  const n = Xe.WGS84.maximumRadius * 10 / t, i = Nn(e), r = U.toDegrees(i.longitude), s = U.toDegrees(i.latitude);
  pe(e).setView({
    destination: h.fromDegrees(r, s, n)
  });
}
const { synchronizeConfig: De } = J;
var Cr = /* @__PURE__ */ ((t) => (t.firstStep = "firstStep", t.secondStep = "secondStep", t.thirdStep = "thirdStep", t))(Cr || {});
const Ve = /* @__PURE__ */ new Map();
function ta(t, e = P()) {
  $e().then(() => {
    var n;
    Ve.has(e) || Ve.set(e, /* @__PURE__ */ new Set()), (n = Ve.get(e)) == null || n.add(t);
  });
}
function br(t = P()) {
  var e;
  (e = Ve.get(t)) == null || e.forEach((n) => n == null ? void 0 : n()), Ve.delete(t);
}
function na(t = P()) {
  let e = "firstStep";
  const n = [], i = De.minSpeed, r = De.maxTime;
  let s;
  const o = (l) => l.actualSpeed, c = () => {
    if (n.length === 0)
      return i;
    let l = 1, m;
    if (n.length === 1) {
      m = n.slice()[0];
      const C = o(m);
      return Gr(C) ? l : C / 2;
    }
    m = n.shift(), l = o(m);
    const _ = Sr().valueOf() - In(m.logicTime).valueOf(), g = Math.abs(_ / 1e3);
    return _ > r * 1e3 ? (Bt(m.logicTime, t), l = i, l) : _ < -r * 1e3 ? (l += g, l) : (l <= 0 && (l = i), l);
  }, a = (l) => {
    n.push(l);
  }, d = () => {
    s = window.setInterval(() => {
      Nt(c(), t);
    }, De.interval);
  }, u = {
    // 第一步设置cesium的开始时间当前时间 和结束时间
    firstStep: (l) => {
      Ar(l.logicTime, t), Bt(l.logicTime, t), Mr(t), a(l), br(t), e = "secondStep";
    },
    // 第二部达到缓存数量后启动定时器
    secondStep: (l) => {
      if (a(l), n.length > De.cacheSize) {
        const m = n.splice(0, 1)[0];
        Nt(o(m), t), Vr(!0), clearInterval(s), d(), e = "thirdStep";
      }
    },
    // 第三步持续将缓存中添加数据
    thirdStep: (l) => {
      a(l), !Or() && n.length > De.cacheSize && n.shift();
    }
  };
  return Ne(() => {
    clearInterval(s);
  }, { viewerName: t }), {
    run: (l) => {
      u[e](l);
    }
  };
}
const Qe = Ue("currentTime"), Sr = xt("currentTime"), Tr = Vt("currentTime"), Bt = Tr, ia = Ue("startTime"), ra = xt("startTime"), Pr = Vt("startTime"), Ar = Pr, oa = Ue("stopTime"), sa = xt("stopTime"), Dr = Vt("stopTime"), Ir = Dr;
function Lr() {
  return "9999/12/31 23:59:59";
}
function Mr(t) {
  Ir(Lr(), t);
}
function xt(t) {
  return function(e) {
    return In(W.toDate(Ge(e)[t]));
  };
}
function Vt(t) {
  return function(e, n) {
    let i;
    typeof e == "string" || typeof e == "number" ? i = W.fromDate(new Date(e)) : e instanceof Date ? i = W.fromDate(e) : i = e, Ge(n)[t] = i;
  };
}
function aa(t, e = P()) {
  Z(
    (n) => {
      Ie.knockout.getObservable(n.clockViewModel, "currentTime").subscribe((i) => {
        const r = W.toDate(i).getTime();
        t == null || t(r, i);
      });
    },
    {
      viewerName: e
    }
  );
}
const Ge = Be("clock"), Nt = Un("multiplier"), xr = Ue("multiplier"), ca = xr, Vr = Un("shouldAnimate"), Or = Ue("shouldAnimate");
function Ue(t) {
  return function(e) {
    return Ge(e)[t];
  };
}
function Un(t, e) {
  return function(n, i) {
    Ge(i)[t] = n ?? e;
  };
}
function la(t, e) {
  return pt(e) ? Z(
    (n) => n.entities.add(t),
    { viewerName: P(e) }
  ) : Z(() => e.add(t));
}
function kr(t) {
  return t instanceof _t;
}
function Rr(t) {
  return t instanceof un;
}
function ua(t, e) {
  if (!e) {
    console.error("sourceName is Required");
    return;
  }
  if (kr(e) || Rr(e))
    return e.entities.getById(t);
  const n = K(e);
  if (n)
    return n.entities.getById(t);
}
function zr(t, e) {
  var n;
  return (n = t.properties) == null ? void 0 : n.getValue(Qe(e));
}
function Wr(t, e, n) {
  var i;
  return (i = zr(t, n)) == null ? void 0 : i[e];
}
function da(t, e) {
  return Wr(t, "metaData", e);
}
function $n(t) {
  return t.position;
}
function Fr(t) {
  return $n(t);
}
function fa(t) {
  return $n(t);
}
function ha(t, e) {
  t.position = e;
}
function pa() {
  console.log(re, Ee);
}
var Br = /* @__PURE__ */ ((t) => (t[t.circle = 0] = "circle", t[t.rectangle = 1] = "rectangle", t[t.polygon = 2] = "polygon", t[t.ellipsis = 3] = "ellipsis", t[t.point = 4] = "point", t[t.polyline = 5] = "polyline", t))(Br || {});
function ma() {
  const t = "web-drawPointAreaSourceName";
  let e;
  const n = (o) => {
    const { source: c } = Se(t, !0);
    N("crosshair"), e = me(({ position: a }) => {
      const d = oe(a.position);
      if (!d)
        return;
      const u = Ot(a.position);
      c.entities.add({
        position: u,
        point: {
          pixelSize: 5,
          color: D.DODGERBLUE
        }
      }), o == null || o({
        type: 4,
        degrees: [d],
        cartesian: [u]
      }), e == null || e(), N("");
    });
  }, i = () => {
    N(""), e == null || e();
  }, r = () => {
    be(t);
  };
  return {
    start: n,
    stop: i,
    clear: r,
    stopAndClear: () => {
      i(), r();
    }
  };
}
function ga() {
  const t = "web-drawPolylineAreaSourceName";
  let e, n, i;
  const r = (a) => {
    N("crosshair");
    const { source: d } = Se(t, !0), u = [];
    e = me(({ position: f }) => {
      var g;
      const l = Hn(f.position);
      if (!l)
        return;
      u.push(l);
      const m = h.fromDegrees(l.longitude, l.latitude, l.height);
      a({
        timing: "start",
        type: 5,
        degrees: [l],
        cartesian: [m]
      });
      const _ = {
        position: m,
        point: {
          pixelSize: 5,
          color: D.RED
        }
      };
      if (i) {
        const C = (g = i.polyline) == null ? void 0 : g.positions, S = u.map((v) => h.fromDegrees(v.longitude, v.latitude, v.height));
        C.setValue(S), d.entities.add(_);
        return;
      }
      i = d.entities.add({
        ..._,
        polyline: {
          positions: new ke([m]),
          clampToGround: !0,
          material: D.RED
        }
      });
    }), n = Dt(() => {
      a({
        timing: "stop",
        type: 5,
        degrees: [...u],
        cartesian: u.map((f) => h.fromDegrees(f.longitude, f.latitude, f.height))
      });
    });
  };
  wt(() => {
    n == null || n();
  });
  const s = () => {
    i = null, N(""), e == null || e(), n == null || n();
  }, o = () => {
    be(t);
  };
  return {
    start: r,
    clear: o,
    stop: s,
    stopAndClear: () => {
      s(), o();
    }
  };
}
function _a(t) {
  const e = "web-drawAreaSourceName", n = (a, d) => {
    const { longitude: u, latitude: f } = a, { longitude: l, latitude: m } = d, _ = h.fromDegrees(l, f, 0), g = h.fromDegrees(u, m, 0);
    return { p3: _, p4: g };
  };
  let i;
  const r = (a) => {
    const { source: d } = Se(e, !0);
    N("crosshair");
    let u = [];
    i = me(
      ({ position: f }) => {
        const l = oe(f.position);
        if (!l)
          return;
        const { longitude: m, latitude: _, height: g } = l, C = h.fromDegrees(m, _, g);
        a == null || a({
          timing: "start",
          type: 1,
          degrees: [{ longitude: m, latitude: _, height: g }],
          cartesian: [C]
        });
        const S = new ke(new qe([C])), v = new fn(C);
        d.entities.add({
          // @ts-ignore
          position: v,
          polygon: {
            hierarchy: S,
            fill: !1,
            outline: !0,
            outlineWidth: 5,
            outlineColor: D.DODGERBLUE
          }
        });
        const y = It(
          ({ position: E }) => {
            const L = oe(E.endPosition);
            if (!L)
              return;
            const { p3: M, p4: x } = n(l, L), b = h.fromDegrees(L.longitude, L.latitude, L.height);
            u = [C, M, b, x];
            const k = new qe(u);
            v.setValue(h.midpoint(C, b, new h())), S.setValue(k);
          },
          {
            viewerName: t
          }
        ), w = At(
          () => {
            a == null || a({
              timing: "stop",
              type: 1,
              degrees: u.map((E) => jn(E)),
              cartesian: [...u]
            }), u.length = 0, y(), w();
          },
          {
            viewerName: t
          }
        );
      },
      {
        viewerName: t
      }
    );
  }, s = () => {
    N(""), i == null || i();
  }, o = () => {
    be(e);
  };
  return {
    start: r,
    stop: s,
    clear: o,
    stopAndClear: () => {
      s(), o();
    }
  };
}
function ya() {
  const t = "web-drawPolygonAreaSourceName";
  let e, n, i;
  const r = (a) => {
    N("crosshair");
    const { source: d } = Se(t, !0), u = [];
    e = me(({ position: f }) => {
      var g;
      const l = Hn(f.position);
      if (!l)
        return;
      u.push(l);
      const m = h.fromDegrees(l.longitude, l.latitude, l.height);
      a({
        timing: "start",
        type: 2,
        degrees: [l],
        cartesian: [m]
      });
      const _ = {
        position: m,
        point: {
          pixelSize: 5,
          color: D.RED
        }
      };
      if (i) {
        const C = (g = i.polygon) == null ? void 0 : g.hierarchy, S = u.map((v) => h.fromDegrees(v.longitude, v.latitude, v.height));
        C.setValue(new qe(S)), d.entities.add(_);
        return;
      }
      i = d.entities.add({
        ..._,
        polygon: {
          hierarchy: new ke(new qe([m])),
          fill: !1,
          outline: !0,
          outlineWidth: 5,
          outlineColor: D.RED
        }
      });
    }), n = Dt(() => {
      a({
        timing: "stop",
        type: 2,
        degrees: [...u],
        cartesian: u.map((f) => h.fromDegrees(f.longitude, f.latitude, f.height))
      }), u.length = 0, i = null;
    });
  };
  wt(() => {
    n == null || n();
  });
  const s = () => {
    i = null, N(""), e == null || e(), n == null || n();
  }, o = () => {
    be(t);
  };
  return {
    start: r,
    clear: o,
    stop: s,
    stopAndClear: () => {
      s(), o();
    }
  };
}
function va() {
  const t = "web-drawEllipsisAreaSourceName";
  let e;
  const n = ({ startPos: u, centerPos: f }) => {
    const l = ot(u, [f.longitude, f.latitude]);
    return {
      majorAxisValue: l,
      minorAxisValue: l
    };
  }, i = ({ startPos: u, centerPos: f }) => {
    const l = ot(u, [f.longitude, u.latitude]), m = ot(u, [u.longitude, f.latitude]);
    return {
      majorAxisValue: l,
      minorAxisValue: m
    };
  }, r = (u, { isCircle: f = !1, source: l }) => {
    e = me(({ position: m }) => {
      const _ = oe(m.position);
      if (!_)
        return;
      const { longitude: g, latitude: C, height: S } = _, v = h.fromDegrees(g, C, S);
      u({ timing: "start", type: 0, degrees: [{ longitude: g, latitude: C, height: S }], cartesian: [v] });
      const y = new fn(v), w = new ke(0), E = new ke(0);
      l.entities.add({
        // @ts-ignore
        position: y,
        ellipse: {
          semiMajorAxis: w,
          semiMinorAxis: E,
          fill: !1,
          outline: !0,
          outlineWidth: 10,
          outlineColor: D.DODGERBLUE
        }
      });
      const L = It(({ position: x }) => {
        const b = oe(x.endPosition);
        if (!b)
          return;
        const k = Yt([_.longitude, _.latitude], [b.longitude, b.latitude]), [F, z] = mt(k);
        y.setValue(h.fromDegrees(F, z));
        const B = { startPos: _, centerPos: { longitude: F, latitude: z } };
        if (f) {
          const { majorAxisValue: ti, minorAxisValue: ni } = n(B);
          w.setValue(ti * 1e3), E.setValue(ni * 1e3);
          return;
        }
        const { majorAxisValue: Pe, minorAxisValue: Ae } = i(B);
        w.setValue(Pe * 1e3), E.setValue(Ae * 1e3);
      }), M = At(({ position: x }) => {
        L(), M();
        const b = oe(x.position);
        if (!b)
          return;
        const k = Yt([_.longitude, _.latitude], [b.longitude, b.latitude]), [F, z] = mt(k), B = [
          h.fromDegrees(F, z, 0),
          h.fromDegrees(b.longitude, b.latitude, b.height)
        ];
        u({
          timing: "stop",
          type: 0,
          cartesian: B,
          degrees: [{ longitude: F, latitude: z, height: 0 }, b],
          majorAxis: w.getValue(Qe()),
          minorAxis: E.getValue(Qe())
        });
      });
    });
  }, s = (u, f) => {
    r(u, { isCircle: !0, source: f });
  }, o = (u) => {
    N("crosshair");
    const { source: f } = Se(t, !0);
    s(u, f);
  }, c = () => {
    N(""), e == null || e();
  }, a = () => {
    be(t);
  };
  return {
    start: o,
    stop: c,
    clear: a,
    stopAndClear: () => {
      c(), a();
    }
  };
}
const rt = "webPlaceEntitySource";
function wa() {
  const t = (r, s) => {
    const { source: o } = Se(rt, !0);
    o.entities.add({
      position: h.fromDegrees(s.longitude, s.latitude, 0),
      label: {
        ...Yi,
        verticalOrigin: an.BOTTOM,
        text: `${r}
坐标:${s.longitude},${s.latitude},0`
      },
      point: {
        pixelSize: 4,
        color: D.RED
      }
    });
  }, e = () => {
    ur(rt);
  }, n = () => {
    be(rt);
  }, i = Ki(
    () => {
      e == null || e();
    },
    {
      isEmpty: !0
    }
  );
  return wt(() => {
    e == null || e(), i == null || i();
  }), {
    create: t,
    clear: n,
    destroy: e
  };
}
function Ea(t) {
  return Te(t, "Map");
}
function Ca(t) {
  return Te(t, "Set");
}
function Nr(t) {
  return Te(t, "Object");
}
function Gt(t) {
  return Te(t, "Array");
}
function pt(t) {
  return Te(t, "String");
}
function Ut(t) {
  return Te(t, "Number");
}
function Gr(t) {
  return t != null;
}
function Te(t, e) {
  return Object.prototype.toString.call(t) === `[object ${e}]`;
}
const $t = Promise.resolve();
function $e(t) {
  return t ? $t.then(() => t.call(null, I())) : $t.then(() => I());
}
function jn(t, e) {
  const r = I(e).scene.globe.ellipsoid.cartesianToCartographic(t);
  let s = +U.toDegrees(r.longitude).toFixed(6), o = +U.toDegrees(r.latitude).toFixed(6), c = +r.height.toFixed(6);
  return Number.isInteger(s) && (s = +s.toFixed(1)), Number.isInteger(o) && (o = +o.toFixed(1)), Number.isInteger(c) && (c = +c.toFixed(1)), {
    longitude: Number(s),
    latitude: Number(o),
    height: Number(c)
  };
}
function ba(t, e) {
  const r = I(e).scene.globe.ellipsoid.cartesianToCartographic(t);
  let s = +U.toDegrees(r.longitude), o = +U.toDegrees(r.latitude), c = +r.height;
  return Number.isInteger(s) && (s = +s), Number.isInteger(o) && (o = +o), Number.isInteger(c) && (c = +c), {
    longitude: Number(s),
    latitude: Number(o),
    height: Number(c)
  };
}
function Ot(t, e) {
  const n = I(e);
  let i = new V(t.x, t.y);
  return t instanceof MouseEvent && (i = new V(t.offsetX, t.offsetY)), n.camera.pickEllipsoid(i, n.scene.globe.ellipsoid);
}
function oe(t, e) {
  const n = I(e), i = Ot(t, n);
  if (i)
    return jn(i, n);
}
const Hn = oe;
function Sa(t, e, n) {
  const { longitude: i, latitude: r, height: s } = t, { longitude: o, latitude: c, height: a } = e, d = R.fromDegrees(i, r, s), u = R.fromDegrees(o, c, a), f = it(n);
  return new yt(d, u, f.globe.ellipsoid).surfaceDistance;
}
function Ta(t, e, n) {
  const i = R.fromCartesian(t), r = R.fromCartesian(e), s = it(n), o = new yt(i, r, s.globe.ellipsoid);
  return Math.floor(o.surfaceDistance) / 1e3;
}
function Pa(t) {
  return proj4.defs("EPSG:4326", "+proj=longlat +datum=WGS84 +no_defs"), proj4.defs("EPSG:4610", "+proj=longlat +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +no_defs"), proj4("EPSG:4326", "EPSG:4610", [t.longitude, t.latitude]);
}
const Ur = new hn();
function Aa(t, e) {
  if (t.pickPositionSupported && t.mode !== H.SCENE2D)
    return t.pickPosition(e);
  if (!t.globe)
    return;
  const n = t.camera.getPickRay(e, Ur);
  if (!n)
    return;
  const i = t.globe.pick(n, t);
  return i || t.camera.pickEllipsoid(e, t.globe.ellipsoid);
}
const $r = new h(), jr = new V(), jt = new h(), Hr = new hn(), Ht = new R();
let _e = new h();
const Yr = new pn(h.UNIT_X, 0), Xr = new h();
function Da(t, e, n) {
  const i = t.frameState.mapProjection.ellipsoid, r = n.groundCartesian;
  let s = n.cartesian.clone(), o = Yr, c = Xr, a = r, d = c;
  if (t.mode === H.COLUMBUS_VIEW) {
    d = h.UNIT_X;
    const l = i.cartesianToCartographic(r, Ht);
    a = t.mapProjection.project(l, $r), h.fromElements(a.z, a.x, a.y, a);
  }
  let u = h.cross(d, t.camera.direction, jt);
  u = h.cross(d, u, u), u = h.normalize(u, u), o = pn.fromPointNormal(a, u, o);
  const f = t.camera.getPickRay(e, Hr);
  if (f && (s = hi.rayPlane(f, o, s), A(s))) {
    if (t.mode === H.COLUMBUS_VIEW) {
      s = h.fromElements(s.y, s.z, s.x, s);
      const m = t.mapProjection.unproject(s, Ht);
      s = i.cartographicToCartesian(m, s);
    }
    const l = pi.worldToWindowCoordinates(t, n.groundCartesian, jr);
    return l && l.y < e.y && (c = h.negate(c, jt)), _e = h.subtract(s, r, _e), _e = h.projectVector(_e, c, _e), s = h.add(r, _e, s), s;
  }
}
function et(t) {
  return Array.isArray(t) ? Ke(t) : Ke([t.longitude, t.latitude]);
}
function Yt(t, e) {
  const n = Ke(t), i = Ke(e);
  return ji(n, i);
}
function Ia(t) {
  return Dn(t);
}
function ot(t, e, n) {
  const i = et(t), r = et(e);
  return Hi(i, r, n);
}
function La(t) {
  const e = t.map((i) => et(i)), n = Ui(e);
  return $i(n);
}
function mt(t) {
  return t.geometry.coordinates;
}
function Ma(t) {
  const e = t.map((r) => [r.longitude, r.latitude]);
  e.push([t[0].longitude, t[0].latitude]);
  const n = Dn([e]);
  return Math.floor(Ni(n)) / 1e6 ?? 0;
}
function xa(t) {
  const { origin: e, distance: n, bearing: i, options: r } = t, s = et(e), o = Gi(s, n, i, r);
  return mt(o);
}
new h();
const Xt = new h(), qt = new mn();
class Va {
  constructor(e, n = Xe.WGS84) {
    this._velocityVectorProperty = new mi(e, !0), this.definitionChanged = new We(), this._forwardExtrapolationType = ut.HOLD, this._velocityVectorProperty.forwardExtrapolationType = this._forwardExtrapolationType, this._ellipsoid = n, this._velocityVectorProperty.definitionChanged.addEventListener(() => {
      this.definitionChanged.raiseEvent(this);
    });
  }
  get isConstant() {
    return this._velocityVectorProperty.isConstant;
  }
  get position() {
    return this._velocityVectorProperty.position;
  }
  set position(e) {
    this._velocityVectorProperty.position = e;
  }
  get ellipsoid() {
    return this._ellipsoid;
  }
  set ellipsoid(e) {
    this._ellipsoid !== e && (this._ellipsoid = e, this.definitionChanged.raiseEvent(this));
  }
  get forwardExtrapolationType() {
    return this._forwardExtrapolationType;
  }
  set forwardExtrapolationType(e) {
    this._forwardExtrapolationType = e, this._velocityVectorProperty.forwardExtrapolationType = this._forwardExtrapolationType;
  }
  getValue(e, n) {
    const i = this._velocityVectorProperty.getValue(e, Xt);
    if (A(i))
      return gi.rotationMatrixFromPositionVelocity(Xt, i, this._ellipsoid, qt), _i.fromRotationMatrix(qt, n);
  }
}
const qr = new h(), Jt = new h(), Zt = new W();
new h();
new h();
new h();
const Jr = new W(), ce = 1 / 60;
class Yn {
  constructor(e, n = !0) {
    this._position = e, this._subscription = void 0, this._definitionChanged = new We(), this._normalize = n, this._currentCartesian = void 0, this._currentVelocity = void 0, this._forwardExtrapolationType = ut.HOLD;
  }
  get subscription() {
    return this._subscription;
  }
  set subscription(e) {
    this._subscription = e;
  }
  get definitionChanged() {
    return this._definitionChanged;
  }
  get position() {
    return this._position;
  }
  set position(e) {
    var i;
    const n = this._position;
    n !== e && (A(n) && ((i = this._subscription) == null || i.call(this)), this._position = e, A(e) && (this._subscription = e == null ? void 0 : e.definitionChanged.addEventListener(() => {
      this._definitionChanged.raiseEvent(this);
    }, this)), this._definitionChanged.raiseEvent(this));
  }
  set normalize(e) {
    this._normalize !== e && (this._normalize = e, this._definitionChanged.raiseEvent(this));
  }
  get normalize() {
    return this._normalize;
  }
  get forwardExtrapolationType() {
    return this._forwardExtrapolationType;
  }
  set forwardExtrapolationType(e) {
    this._forwardExtrapolationType = e;
  }
  getValue(e, n, i) {
    const r = this._position;
    if (!r)
      return;
    if (!A(this._forwardExtrapolationType) || this._forwardExtrapolationType !== ut.HOLD)
      return r.referenceFrame === Rt.INERTIAL ? (this._currentVelocity = this._getValueInertial(e, n, i), this._currentVelocity) : (this._currentVelocity = this._getValueFixed(e, n, i), this._currentVelocity);
    let s;
    if (r.referenceFrame === Rt.INERTIAL) {
      const o = r.getInertialValue(e), c = r.getInertialValue(W.addSeconds(e, ce, Jr));
      if (h.equals(o, this._currentCartesian) || h.equals(o, c)) {
        const a = r.getValue(e);
        return A(a) && A(i) && a.clone(i), this._currentVelocity;
      }
      this._currentCartesian = o == null ? void 0 : o.clone(), s = this._getValueInertial(e, n, i);
    } else
      s = this._getValueFixed(e, n, i);
    if (!s) {
      const o = r.getValue(e);
      return A(o) && A(i) && o.clone(i), this._currentVelocity;
    }
    return this._currentVelocity = s, this._currentVelocity;
  }
  _getValueInertial(e, n, i) {
    if (!A(e))
      throw new gn("time is required");
    A(n) || (n = new h());
    const r = this._position;
    if (r.isConstant)
      return this._normalize ? void 0 : h.clone(h.ZERO, n);
    let s = r.getValue(e, qr), o = r.getInertialValue(W.addSeconds(e, ce, Zt), Jt);
    if (o = r.getOrbitFixedValue(e, o), !A(s) || !A(o) && (o = s, s = r.getInertialValue(W.addSeconds(e, -ce, Zt), Jt), s = r.getOrbitFixedValue(e, s), !A(s)))
      return;
    if (h.equals(s, o))
      return this._normalize ? void 0 : h.clone(h.ZERO, n);
    A(i) && s.clone(i);
    const c = h.subtract(o, s, n);
    return this._normalize ? h.normalize(c, n) : h.divideByScalar(c, ce, n);
  }
  _getValueFixed(e, n, i) {
    if (!A(e)) {
      console.warn("time is required");
      return;
    }
    A(n) || (n = new h());
    const r = this._position;
    if (r != null && r.isConstant)
      return this._normalize ? void 0 : h.clone(h.ZERO, n);
    let s = r.getValue(e), o = r.getValue(W.addSeconds(e, ce, new W()));
    if (!A(s) || !A(o) && (o = s, s = r.getValue(W.addSeconds(e, -ce, new W())), !A(s)))
      return;
    if (h.equals(s, o))
      return this._normalize ? void 0 : h.clone(h.ZERO, n);
    A(i) && s.clone(i);
    const c = h.subtract(o, s, n);
    return this._normalize ? h.normalize(c, n) : h.divideByScalar(c, ce, n);
  }
  equals(e) {
    var n;
    return this === e || e instanceof Yn && ((n = this._position) == null ? void 0 : n.equals(e._position));
  }
}
const Zr = new h(), Kt = new h(), st = new R(), at = new R(), Qt = new W(), en = 1 / 60;
let tn, He;
class Oa {
  constructor(e) {
    this._position = e, this.definitionChanged = new We(), this._subscription = void 0, this._currentRotation = void 0;
  }
  get isConstant() {
    var e;
    return (e = this._position) == null ? void 0 : e.isConstant;
  }
  get position() {
    return this._position;
  }
  set position(e) {
    var i;
    const n = this._position;
    n !== e && (A(n) && ((i = this._subscription) == null || i.call(this)), this._position = e, A(e) && (this._subscription = e.definitionChanged.addEventListener(() => {
      this.definitionChanged.raiseEvent(this);
    }, this)), this.definitionChanged.raiseEvent(this));
  }
  getValue(e) {
    const n = this._getValue(e);
    return n ? (this._currentRotation = n, this._currentRotation) : this._currentRotation;
  }
  equals(e) {
    return this === e || this._position.equals(e._position);
  }
  _getValue(e) {
    if (!A(e))
      throw new gn("time is required");
    const n = this._position;
    if (n.isConstant)
      return;
    let i = n.getValue(e, Zr), r = n.getValue(W.addSeconds(e, en, Qt), Kt);
    if (A(i) && !(!A(r) && (r = i, i = n.getValue(W.addSeconds(e, -en, Qt), Kt), !A(i))) && !h.equals(i, r))
      return R.fromCartesian(i, Xe.WGS84, st), R.fromCartesian(r, Xe.WGS84, at), He = at.longitude - st.longitude, tn = (at.latitude - st.latitude) / He, Math.atan(tn) - He / Math.abs(He) * Math.PI / 2;
  }
}
const Kr = Object.assign;
function Qr(t, e) {
  return function(n) {
    return t(n)[e];
  };
}
class eo {
  constructor(e) {
    e = e ?? {};
    const { color: n = D.YELLOW, labelColor: i = D.YELLOW, tileWidth: r = 256, tileHeight: s = 256 } = e;
    this._tilingScheme = new gt(), this._color = n.toCssColorString(), this._labelColor = i.toCssColorString(), this._errorEvent = new We(), this._tileWidth = r, this._tileHeight = s, this._readyPromise = Promise.resolve(!0);
  }
  get proxy() {
  }
  get tileWidth() {
    return this._tileWidth;
  }
  get tileHeight() {
    return this._tileHeight;
  }
  get maximumLevel() {
  }
  get minimumLevel() {
  }
  get tilingScheme() {
    return this._tilingScheme;
  }
  get rectangle() {
    return this._tilingScheme.rectangle;
  }
  get tileDiscardPolicy() {
  }
  get errorEvent() {
    return this._errorEvent;
  }
  get ready() {
    return !0;
  }
  get readyPromise() {
    return this._readyPromise;
  }
  get credit() {
  }
  get hasAlphaChannel() {
    return !0;
  }
  getTileCredits() {
  }
  pickFeatures() {
  }
  /**
   * Requests the image for a given tile.
   * @param {Number} x The tile X coordinate.
   * @param {Number} y The tile Y coordinate.
   * @param {Number} level The tile level.
   * @param {Request} [request] The request object. Intended for internal use only.
   * @returns
   * */
  requestImage(e, n, i) {
    const r = document.createElement("canvas");
    r.width = 256, r.height = 256;
    const s = r.getContext("2d");
    s.strokeStyle = this._color, s.lineWidth = 1, s.strokeRect(1, 1, 255, 255), s.font = "bold 12px Arial", s.textAlign = "center", s.fillStyle = this._labelColor;
    const { west: o, north: c } = this._tilingScheme.tileXYToNativeRectangle(e, n, i), a = to(i, o, c);
    return s.fillText(a, a.length * 45 / 14, 15), Promise.resolve(r);
  }
}
function to(t, e, n) {
  if (t > 10) {
    const i = (t - 8) / 2, r = e.toFixed(i), s = n.toFixed(i);
    return `${r}°, ${s}°`;
  }
  return `${e.toFixed(1)}°, ${n.toFixed(1)}°`;
}
const no = D.fromCssColorString("#8aaec3");
class ka {
  /**
   * @param {Object} options
   * @param {Viewer} options.viewer
   * @param {Boolean|undefined} options.gridShow 子集网格是否显示
   * @param {Boolean|undefined} options.show 是否显示网格
   * @param {Color|undefined} options.color 网格颜色
   * @param {Color|undefined} options.labelColor label颜色
   */
  constructor(e) {
    const { viewer: n, gridShow: i = !0, show: r = !1, color: s = no, labelColor: o = D.WHITE.withAlpha(0.5) } = e ?? {};
    if (this._alpha = 1, this._viewer = n, this._layer = {
      tileGrid: void 0,
      grid: void 0
    }, this._show = r, !A(this._viewer)) {
      console.warn("This Viewer is " + this._viewer);
      return;
    }
    this._gridShow = i, this._show = r, this._color = s, this._labelColor = o, this._init();
  }
  _init() {
    const e = this._viewer.imageryLayers;
    this._layer.tileGrid = e.addImageryProvider(new eo({ color: this._color, labelColor: this._labelColor })), this._gridShow && (this._layer.grid = e.addImageryProvider(
      new yi({
        color: this._color,
        backgroundColor: D.TRANSPARENT,
        glowColor: D.TRANSPARENT,
        cells: 4
      })
    )), this.show = this._show;
  }
  isDestroyed() {
    return !1;
  }
  set alpha(e) {
    this._layer.grid && (this._layer.grid.alpha = e, this._layer.tileGrid.alpha = e), this._alpha = e;
  }
  destroy() {
    const e = this._viewer.imageryLayers;
    return this._layer.tileGrid && e.remove(this._layer.tileGrid), this._layer.grid && e.remove(this._layer.grid), vt(this);
  }
  set show(e) {
    this._layer.tileGrid && (this._layer.tileGrid.show = e), this._layer.grid && (this._layer.grid.show = e), this._show = e;
  }
  get layer() {
    return this._layer;
  }
}
function io(t, e) {
  return function() {
    T._materialCache.addMaterial(t, e);
  };
}
T.EllipseDiffuseType = "EllipseDiffuse";
const Xn = `
        uniform vec4 color;
        uniform float speed;
        uniform float gradient;
        uniform float percent;
        uniform float number;
        uniform float maxAngle;
        uniform float minAngle;
        
        const float PI = czm_twoPi / 2.0;

        // 正反切
        float atan2(float y, float x){
          if(x == 0.0){
            if(y > 0.0){ return PI / 2.0; }
            if(y < 0.0){ return -PI / 2.0; }
            return 0.0;
          }
          
          float angle = atan(y / x);
          
          if(x < 0.0){ angle += PI; }
          
          if(angle > PI){
            angle -= czm_twoPi;
          }else if(angle < -PI){
            angle += czm_twoPi;
          }
          
          return angle;
        }
        
        // 计算角度
        float calculateAngle(vec2 v1, vec2 v2){
          float diffX = v2.x - v1.x;
          float diffY = v2.y - v1.y;
          float angleInRadians = atan2(diffY, diffX);

          return degrees(angleInRadians);
        }
        
        czm_material czm_getMaterial(czm_materialInput materialInput) {
          czm_material material = czm_getDefaultMaterial(materialInput);
          vec2 st = materialInput.st;
          // 底色透明度
          float alpha = color.a / 10.0;
          float alphaDis = 1.0 - alpha;
          // 动态值0 - 0.5
          float t = fract(czm_frameNumber * speed / 100.0) - 0.5;
          // 当前像素与原点的距离
          float dis = distance(st,vec2(0.5,0.5));
          // 线条宽度
          float lineWidth = 0.01;
          
          for(int i = 1;i <= 10; i++){
            // 线条与原点的距离
            float current = (0.5 * float(i) / 10.0) + (t / 10.0);
            if(current > 0.5){
              current -=0.5;
            };
            
            if(dis > current && dis < current + lineWidth){
             // 渐变，透明度百分比(取alpha - 1.0 的值
             float currentDis = (dis - current) / lineWidth;
             alpha = color.a * currentDis;
            };
          };
 
          float currentAngle = calculateAngle(vec2(0.5,0.5),st);
          // float currentAngle = calculateAngle(st, vec2(0.5,0.5));
          
          
          float m_maxAngle = maxAngle;
          float m_minAngle = minAngle;
          
          // 判断当前夹角范围是否在-180 ~ 180之间
          bool flag = true;
          if(m_maxAngle > 180.0){
              m_minAngle = maxAngle - 360.0;
              m_maxAngle = minAngle;
              // m_maxAngle = maxAngle - 360.0;
              // m_minAngle = minAngle;
              flag = false;
          }else if(m_minAngle < -180.0){
              m_maxAngle = minAngle + 360.0;
              m_minAngle = maxAngle;
              flag = false;
          }
          
          bool isShow = currentAngle < m_minAngle || currentAngle > m_maxAngle;
          if(flag){
            if(isShow){
              alpha = 0.0;
            };
          }else{
            if(!isShow){
              alpha = 0.0;
            };
          }
          
          // if(dis > 0.1 && dis < 0.11){
          //   alpha = 1.0;
          // };
         
          material.diffuse = color.rgb;
          material.alpha = alpha;
          return material;
        }`;
T._materialCache.addMaterial(T.EllipseDiffuseType, {
  fabric: {
    type: T.EllipseDiffuse,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 2,
      percent: 0.03,
      gradient: 0.2,
      number: 5,
      // rotation: 90,
      // openAngle: 90,
      maxAngle: 180,
      minAngle: -180
    },
    source: Xn
  },
  translucent: function() {
    return !0;
  }
});
const ro = io(T.EllipseDiffuseType, {
  fabric: {
    type: T.EllipseDiffuse,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 2,
      percent: 0.03,
      gradient: 0.2,
      number: 5,
      // rotation: 90,
      // openAngle: 90,
      maxAngle: 180,
      minAngle: -180
    },
    source: Xn
  },
  translucent: function() {
    return !0;
  }
}), oo = new D(1, 0, 0, 0.7), so = 2, ao = 0.03, co = 0.2, lo = 5, uo = 180, fo = -180;
function ze(t) {
  t = t ?? {}, this._definitionChanged = new We(), this._color = void 0, this._colorSubscription = void 0, this._speed = void 0, this._speedSubscription = void 0, this._percent = void 0, this._percentSubscription = void 0, this._gradient = void 0, this._gradientSubscription = void 0, this._number = void 0, this._numberSubscription = void 0, this._rotation = void 0, this._rotationSubscription = void 0, this._openAngle = void 0, this._openAngleSubscription = void 0, this._maxAngle = void 0, this._maxAngleSubscription = void 0, this._minAngle = void 0, this._minAngleSubscription = void 0, this.color = t.color, this.speed = t.speed, this.percent = t.percent, this.gradient = t.gradient, this.number = t.number, this.rotation = t.rotation, this.openAngle = t.openAngle, this.maxAngle = t.maxAngle, this.minAngle = t.minAngle;
}
Object.defineProperties(ze.prototype, {
  isConstant: {
    get: function() {
      return $.isConstant(this._color) && $.isConstant(this._glow);
    }
  },
  definitionChanged: {
    get: function() {
      return this._definitionChanged;
    }
  },
  color: ee("color"),
  /**
   * Gets or sets the numeric Property specifying the strength of the glow, as a percentage of the total line width (less than 1.0).
   * @memberof PolylineGlowMaterialProperty.prototype
   * @type {Property|undefined}
   */
  speed: ee("speed"),
  /**
   * Gets or sets the numeric Property specifying the strength of the tapering effect, as a percentage of the total line length.  If 1.0 or higher, no taper effect is used.
   * @memberof PolylineGlowMaterialProperty.prototype
   * @type {Property|undefined}
   */
  percent: ee("percent"),
  gradient: ee("gradient"),
  number: ee("number"),
  rotation: ee("rotation"),
  openAngle: ee("openAngle"),
  maxAngle: ee("maxAngle"),
  minAngle: ee("minAngle")
});
ze.prototype.getType = function(t) {
  return "EllipseDiffuse";
};
ze.prototype.getValue = function(t, e) {
  var r, s;
  A(e) || (e = {}), e.color = $.getValueOrClonedDefault(this._color, t, oo, e.color), e.speed = $.getValueOrDefault(this._speed, t, so, e.speed), e.percent = $.getValueOrDefault(this._percent, t, ao, e.percent), e.gradient = $.getValueOrDefault(this._gradient, t, co, e.gradient), e.number = $.getValueOrDefault(this._number, t, lo, e.number);
  let n = (r = this.rotation) == null ? void 0 : r.getValue();
  const i = (s = this.openAngle) == null ? void 0 : s.getValue();
  if (Ut(n) && Ut(i)) {
    n %= 360;
    const o = i / 2;
    let c = -n + o + 90, a = -n - o + 90;
    n > 270 && (c += 360, a += 360), n < -90 && (c -= 360, a -= 360), e.maxAngle = c, e.minAngle = a;
  } else {
    const o = $.getValueOrDefault(this._maxAngle, t, uo, e.maxAngle), c = $.getValueOrDefault(this._minAngle, t, fo, e.minAngle);
    e.maxAngle = o > c ? o : c, e.minAngle = c < o ? c : o;
  }
  return e;
};
ze.prototype.equals = function(t) {
  return this === t || t instanceof ze && $.equals(this._color, t._color) && $.equals(this._glowPower, t._glowPower) && $.equals(this._taperPower, t._taperPower);
};
T.BombRadiationType = "BombRadiation";
const ho = `
 uniform vec4 color;
 uniform float speed;
 uniform float count;
 uniform float gradient;

 czm_material czm_getMaterial(czm_materialInput materialInput)
 {
   czm_material material = czm_getDefaultMaterial(materialInput);
   material.diffuse = 1.5 * color.rgb;
   vec2 st = materialInput.st;
   float dis = distance(st, vec2(0.5, 0.5));
   float per = fract(czm_frameNumber * speed / 1000.0);
   if(count == 1.0){
     if(dis > per * 0.5) discard;
     material.alpha = color.a * dis / per;
   } else {
     if(dis > 0.5) discard;
     float ringPhase = fract(dis / 0.5 * count - per);
     float bl = 1.0 - ringPhase;
     material.alpha = pow(bl, 1.0 + 10.0 * (1.0 - gradient));
   }
   return material;
 }`;
T._materialCache.addMaterial(T.BombRadiationType, {
  fabric: {
    type: T.BombRadiationType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 3,
      count: 2,
      gradient: 0.5
    },
    source: ho
  },
  translucent: function(t) {
    return !0;
  }
});
T.SensorWaveType = "SensorWave";
const po = `
      uniform vec4 color;
      uniform float speed;
      uniform float count;
      uniform float gradient;

      const float uvDis = 1.0;
  
      czm_material czm_getMaterial(czm_materialInput materialInput)
      {
        czm_material material = czm_getDefaultMaterial(materialInput);
        material.diffuse = 1.5 * color.rgb;
        vec2 st = materialInput.st;
        float dis = distance(vec2(0.0,st.y), vec2(0.0, 0.0));
        float per = fract(czm_frameNumber * speed / 1000.0);
        if(count == 1.0){
          if(dis > per * uvDis){
            discard;
          }else {
            material.alpha = color.a  * dis / per / 2.0;
          }
        } else {
          vec3 str = materialInput.str;
          if(abs(str.z)  > 0.001){
            discard;
          }
          if(dis > uvDis){
            discard;
          } else {
            float perDis = uvDis / count;
            float disNum;
            float bl = 0.0;
            for(int i = 0; i <= 999; i++){
              if(float(i) <= count){
                disNum = perDis * float(i) - dis + per / count;
                if(disNum > 0.0){
                  if(disNum < perDis){
                    bl = 1.0 - disNum / perDis;
                  }
                  else if(disNum - perDis < perDis){
                    bl = 1.0 - abs(1.0 - disNum / perDis);
                  }
                  material.alpha = pow(bl,(1.0 + 10.0 * (1.0 - gradient)));
                }
              }
            }
          }
        }
        return material;
      }`;
T._materialCache.addMaterial(T.SensorWaveType, {
  fabric: {
    type: T.SensorWaveType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 3,
      count: 4,
      gradient: 0.2
    },
    source: po
  },
  translucent: function(t) {
    return !0;
  }
});
T.CircleDiffuseType = "CircleDiffuse";
const mo = `
    uniform vec4 color;
    uniform float speed;

    vec3 circlePing(float r, float innerTail,  float frontierBorder, float timeResetSeconds,  float radarPingSpeed,  float fadeDistance){
      float t = fract(czm_frameNumber * speed / 1000.0);
      float time = mod(t, timeResetSeconds) * radarPingSpeed;
      float circle;
      circle += smoothstep(time - innerTail, time, r) * smoothstep(time + frontierBorder,time, r);
      circle *= smoothstep(fadeDistance, 0.0, r);
      return vec3(circle);
    }

    czm_material czm_getMaterial(czm_materialInput materialInput){
      czm_material material = czm_getDefaultMaterial(materialInput);
      vec2 st = materialInput.st * 2.0  - 1.0 ;
      vec2 center = vec2(0.);
      float time = fract(czm_frameNumber * speed / 1000.0);
      vec3 flagColor;
      float r = length(st - center) / 4.;
      flagColor += circlePing(r, 0.25, 0.025, 4.0, 0.3, 1.0) * color.rgb;
      // material.alpha = length(flagColor);
      material.alpha = length(flagColor)/2.0;
      material.diffuse = flagColor.rgb;
      return material;
    }`;
T._materialCache.addMaterial(T.CircleDiffuseType, {
  fabric: {
    type: T.CircleDiffuseType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 15
    },
    source: mo
  },
  translucent: function(t) {
    return !0;
  }
});
T.CommunicationFlowType = "CommunicationFlow";
const go = `
    uniform vec4 color;
    uniform float repeat;
    uniform float speed;
    uniform float thickness;

    czm_material czm_getMaterial(czm_materialInput materialInput)
    {
        czm_material material = czm_getDefaultMaterial(materialInput);
        float offset = fract(czm_frameNumber * 45.0 / 10000.0);
        offset *= -speed;
        float sp = 1.0 / repeat;
        vec2 st = materialInput.st;
        float dis = distance(st, vec2(0.5));
        float m = mod(dis + offset, sp);
        float a = step(sp*(1.0 - thickness), m);
        material.diffuse = color.rgb;
        material.alpha = a * color.a;
        return material;
    }`;
T._materialCache.addMaterial(T.CommunicationFlowType, {
  fabric: {
    type: T.CommunicationFlowType,
    uniforms: {
      color: new D(1, 1, 0, 0.5),
      repeat: 30,
      // offset: 0.0,
      speed: 0.1,
      thickness: 0.3
    },
    source: go
  },
  translucent: function(t) {
    return !0;
  }
});
T.PolylineFlowType = "PolylineFlow";
const _o = `
        uniform vec4 color;
        uniform float speed;
        uniform float gradient;
        uniform float percent;
        uniform float number;

        czm_material czm_getMaterial(czm_materialInput materialInput){
            czm_material material = czm_getDefaultMaterial(materialInput);
            vec2 st = materialInput.st;
            float t = fract(czm_frameNumber * speed / 1000.0);
            // t *= (1.0 + percent);
            // float alpha = smoothstep(t- percent, t, st.s) * step(-t, -st.s);
            
            float tTemp = t;
            float tAdd = t;
            float tTemp2 = t * (1.0 + percent);
            float tAdd2 = t * (1.0 + percent);
            float alpha = 0.0;
            // 'i' : Loop index cannot be compared with non-constant expression
            for (float i=0.; i < 50.0; i+=1.0){
                if(i >= number){
                    break;
                }
                alpha = smoothstep(tTemp2 - percent, tTemp2, st.s) * step(-tTemp2, -st.s);
                tTemp -= 1.0/number;
                tTemp2 = tTemp * (1.0 + percent);
                // tTemp *= (1.0 - 1.0/number + percent);
                
                if(alpha > 0.0){
                    break;
                }
                alpha = smoothstep(tAdd2 - percent, tAdd2, st.s) * step(-tAdd2, -st.s);
                tAdd += 1.0/number;
                tAdd2 = tAdd * (1.0 + percent);
                // tAdd *= (1.0 + 1.0/number + percent);
                if(alpha > 0.0){
                    break;
                }
            }
            
            alpha += gradient;
            material.diffuse = color.rgb;
            material.alpha = alpha;
            return material;
        }`;
T._materialCache.addMaterial(T.PolylineFlowType, {
  fabric: {
    type: T.PolylineFlowType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      speed: 45,
      percent: 0.03,
      gradient: 0.2,
      number: 5
    },
    source: _o
  },
  translucent: function(t) {
    return !0;
  }
});
T.PolylineTrailType = "PolylineTrail";
const yo = `
        uniform sampler2D image;
        uniform float speed;
        uniform vec4 color;
        uniform vec2 repeat;

        czm_material czm_getMaterial(czm_materialInput materialInput){
            czm_material material = czm_getDefaultMaterial(materialInput);
            vec2 st = repeat * materialInput.st;
            float time = fract(czm_frameNumber * speed / 1000.0);
            vec4 colorImage = texture(image, vec2(fract(st.s - time), st.t));
            if(color.a == 0.0){
                material.alpha = colorImage.a;
                material.diffuse = colorImage.rgb;
            }else{
                material.alpha = colorImage.a * color.a;
                material.diffuse = max(color.rgb * material.alpha * 3.0, color.rgb);
            }
            return material;
        }`;
T._materialCache.addMaterial(T.PolylineTrailType, {
  fabric: {
    type: T.PolylineTrailType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      image: T.DefaultImageId,
      speed: 45,
      repeat: new V(1, 1)
    },
    source: yo
  },
  translucent: function(t) {
    return !0;
  }
});
T.PolylineMilitaryType = "PolylineMilitary";
const vo = `
    uniform vec4 color;
    uniform sampler2D imageHead;
    uniform sampler2D image;
    uniform vec2 repeat;

    czm_material czm_getMaterial(czm_materialInput materialInput)
    {
        czm_material material = czm_getDefaultMaterial(materialInput);
        vec2 st = materialInput.st * repeat;
        vec4 colorImageHead = texture(imageHead, fract(st));
        vec4 colorImage = texture(image, fract(st));
        // support negative value
        if(repeat.x > 0.0){
          if(abs(st.s) < abs(repeat.x) - 1.0){
              material.alpha = colorImage.a * color.a;
          } else {
              material.alpha = colorImageHead.a * color.a;
          }
        } else {
          if(abs(st.s) > abs(repeat.x) - 1.0){
              material.alpha = colorImage.a * color.a;
          } else {
              material.alpha = colorImageHead.a * color.a;
          }
        }
        material.diffuse = color.rgb * material.alpha;
        return material;
    }`;
T._materialCache.addMaterial(T.PolylineMilitaryType, {
  fabric: {
    type: T.PolylineMilitaryType,
    uniforms: {
      color: new D(1, 0, 0, 0.7),
      imageHead: T.DefaultImageId,
      image: T.DefaultImageId,
      repeat: new V(1, 1)
    },
    source: vo
  },
  translucent: function(t) {
    return !0;
  }
});
function wo() {
  ro();
}
const { sqrt: le, pow: p, sin: Y, cos: G, tan: nn, abs: rn } = Math, Eo = {
  BEIJING54: {
    a: 6378245,
    b: 63568630188e-4
  },
  XIAN80: {
    a: 6378137,
    b: 63567523142e-4
  },
  CGCS2000: {
    a: 6378137,
    b: 635675231414e-5
  }
};
class qn {
  constructor(e) {
    this.e1 = 0, this.a = 0, this.b = 0, this.f = 0, this.e = 0, this.init(e);
  }
  init(e) {
    const { a: n, b: i } = Eo[e], r = (n - i) / n, s = le(2 * r - p(r, 2));
    this.e1 = s / le(1 - p(s, 2)), this.a = n, this.b = i, this.f = r, this.e = s;
  }
  getFloorInteger(e) {
    return typeof e == "string" ? Number.parseInt(e) : Math.floor(e);
  }
  getXY(e, n, i = 6, r = 0, s = 5e5, o = 0) {
    let c = this.getFloorInteger(rn(e) / i + 1) * i - 3;
    return c = e > 0 ? c : -c, this._getXY(e, n, c, r, s, o);
  }
  getLonLat(e, n, i, r = 6, s = 0, o = 5e5, c = 0) {
    let a = rn(i) * r - 3;
    return a = i > 0 ? a : -a, this._getLonLat(e, n, a, s, o, c);
  }
  _getXY(e, n, i, r = 0, s = 5e5, o = 0) {
    const { a: c, b: a, e: d, e1: u } = this, f = s, l = o, m = r, _ = i, g = (n - m) * Math.PI / 180, C = (e - _) * Math.PI / 180, S = c / le(1 - p(d * Y(g), 2)), v = p(c, 2) / a, y = 1 - 3 * p(u, 2) / 4 + 45 * p(u, 4) / 64 - 175 * p(u, 6) / 256 + 11025 * p(u, 8) / 16384, w = y - 1, E = 15 / 32 * p(u, 4) - 175 / 384 * p(u, 6) + 3675 / 8192 * p(u, 8), L = 0 - 35 / 96 * p(u, 6) + 735 / 2048 * p(u, 8), M = 315 / 1024 * p(u, 8), x = v * (y * g + Y(g) * (w * G(g) + E * p(G(g), 3) + L * p(G(g), 5) + M * p(G(g), 7))), b = nn(g), k = u * G(g), F = x + p(C, 2) / 2 * S * Y(g) * G(g) + p(C, 4) * S * Y(g) * p(G(g), 3) / 24 * (5 - p(b, 2) + 9 * p(k, 2) + 4 * p(k, 4)) + p(C, 6) * S * Y(g) * p(G(g), 5) * (61 - 58 * p(b, 2) + p(b, 4)) / 720;
    return {
      x: C * S * G(g) + p(C, 3) * S / 6 * p(G(g), 3) * (1 - p(b, 2) + p(k, 2)) + p(C, 5) * S / 120 * p(G(g), 5) * (5 - 18 * p(b, 2) + p(b, 4) + 14 * p(k, 2) - 58 * p(k, 2) * p(b, 2)) + f,
      y: F + l
    };
  }
  _getLonLat(e, n, i, r = 0, s = 5e5, o = 0) {
    const { a: c, e: a, e1: d } = this, u = 1, f = i, l = s, m = o, _ = r, g = (1 - le(1 - p(a, 2))) / (1 + le(1 - p(a, 2))), S = (n - m) / u / (c * (1 - p(a, 2) / 4 - 3 * p(a, 4) / 64 - 5 * p(a, 6) / 256)), v = S + (3 * g / 2 - 27 * p(g, 3) / 32) * Y(2 * S) + (21 * p(g, 2) / 16 - 55 * p(g, 4) / 32) * Y(4 * S) + 151 * p(g, 3) / 96 * Y(6 * S) + 1097 / 512 * p(g, 4) * Y(8 * S), y = c * (1 - p(a, 2)) / le(p(1 - p(a * Y(v), 2), 3)), w = c / le(1 - p(a * Y(v), 2)), E = p(nn(v), 2), L = (e - l) / (u * w), M = p(d, 2) * p(G(v), 2), x = v - w * Math.tan(v) / y * (p(L, 2) / 2 - (5 + 3 * E + 10 * M - 9 * E * M - 4 * p(M, 2) - 9 * p(d, 2)) * p(L, 4) / 24 + (61 + 90 * E + 45 * p(E, 2) - 256 * p(d, 2) - 3 * p(M, 2)) * p(L, 6) / 720);
    return {
      longitude: (f * Math.PI / 180 + 1 / G(v) * (L - (1 + 2 * E + M) * p(L, 3) / 6 + (5 - 2 * M + 28 * E - 3 * p(M, 2) + 8 * p(d, 2) + 24 * p(E, 2)) * p(L, 5) / 120)) * 180 / Math.PI,
      latitude: x * 180 / Math.PI + _
    };
  }
}
const O = 2.999999, Jn = {
  font: "bold 1rem Arial",
  // font: '16px Lucida Console',
  fillColor: D.WHITE,
  outlineColor: D.BLACK,
  outlineWidth: 4,
  style: sn.FILL_AND_OUTLINE,
  disableDepthTestDistance: Number.POSITIVE_INFINITY
};
function tt(t, e) {
  return {
    positions: t,
    width: 0.5,
    material: T.fromType("Color", {
      color: e
    })
  };
}
function nt(t, e, n, i = !0) {
  return t._labels.add({
    ...t._labelOptions,
    position: e,
    text: n,
    horizontalOrigin: i ? lt.CENTER : lt.CENTER
  });
}
const ye = [1e5, 5e4, 1e4, 5e3, 1e3, 500, 100, 50, 10, 5, 1];
function Zn(t, e = 0) {
  return !ye[e] || ye[e] === 1 ? 1 : t / ye[e] > 10 ? ye[e] : t / ye[e] > 3 ? ye[e + 1] : Zn(t, e + 2);
}
function Co(t, e) {
  return t[0] === e[0] && t[1] === e[1];
}
class Kn {
  constructor(e) {
    this._collection = new vi(e), this._polylines = [];
  }
  add(e) {
    const n = this._collection.add(e);
    return this._polylines.push(n), n;
  }
  removeAll() {
    this._collection.removeAll(), this._polylines = [];
  }
  get show() {
    return this._collection.show;
  }
  set show(e) {
    this._collection.show = e;
  }
}
class Qn {
  constructor() {
    this._collection = new wi(), this._labels = [];
  }
  add(e) {
    const n = this._collection.add(e);
    return this._labels.push(n), n;
  }
  removeAll() {
    this._collection.removeAll(), this._labels = [];
  }
  get show() {
    return this._collection.show;
  }
  set show(e) {
    this._collection.show = e;
  }
}
const { abs: on } = Math;
class Ra {
  /**
   * Custom Measured Graticule
   * @param {object} options
   * @param {Viewer} options.viewer
   * @param {Number[]} options.center [lon,lat]
   * @param {Number | undefined} options.scale grid scale
   * @param {Color | undefined} options.color the color of the graticule
   * @param {Color | undefined} options.color2D SceneMode color
   * @param {LabelGraphics | undefined} options.labelOptions 标签样式
   * @param {Number | undefined} options.gap 标签显示间隔
   * @param {Number | undefined} options.xRange graticule 在x轴方向上的范围
   * @param {Number | undefined} options.yRange graticule 在y轴方向上的范围
   * @param {Number | undefined} options.labelOffset 标签显示偏移值
   */
  constructor(e) {
    e = e ?? {}, this._viewer = e.viewer, this._center = e.center, this._scale = e.scale ?? 1e3, this._color = e.color ?? D.WHITE.withAlpha(0.9), this._color2D = e.color2D ?? D.GRAY.withAlpha(0.8), this._labelOptions = {
      ...Jn,
      ...e.labelOptions
    }, this._gap = e.gap ?? 1, this._xRange = e.xRange ?? 50, this._yRange = e.xRange ?? 25, this._labelOffset = e.labelOffset ?? 0, this._zoneWide = 6, this._gaussTransform = new qn("CGCS2000"), this._primitives = this._viewer.scene.primitives.add(new _n()), this._lines = this._primitives.add(new Kn({ disableDepthTest: !0 })), this._labels = this._primitives.add(new Qn()), this._show = !0, this._viewer._measuredGraticule = this, this.init();
  }
  get show() {
    return this._show;
  }
  set show(e) {
    this._show !== e && (this._show = e, this._primitives.show = e);
  }
  set center(e) {
    A(e) && (Co(this._center, e) || (this._center = e, this._getExtentView(), this.create()));
  }
  set scale(e) {
    this._scale !== e && (this._scale = e, this._getExtentView(), this.create());
  }
  changeSceneMode() {
    const e = this._lines._polylines, n = this._viewer.scene.mode === H.SCENE3D ? this._color : this._color2D;
    e.length > 0 && e.forEach((i) => {
      i.material.uniforms.color = n;
    });
  }
  init() {
    const e = this._viewer.scene;
    this._cameraListener = e.camera.changed.addEventListener(() => {
    });
  }
  update() {
    const e = this._lines._polylines;
    if (e.length === 0)
      return;
    const n = this._viewer.scene, i = this._labels._labels;
    let r = n.cartesianToCanvasCoordinates(i[0].position), s = n.cartesianToCanvasCoordinates(i[1].position);
    A(r) && A(s) ? this._labels.show = V.distance(r, s) >= 100 : this._labels.show = !0, r = n.cartesianToCanvasCoordinates(e[0].positions[0]), s = n.cartesianToCanvasCoordinates(e[0].positions[1]), A(r) && A(s) ? this._lines.show = V.distance(r, s) >= 4 : this._lines.show = !0;
  }
  create() {
    this._lines.removeAll(), this._labels.removeAll();
    const e = this._zoneWide, { west: n, east: i, north: r, south: s } = this._getExtentView();
    let o = parseInt(on(n) / e + 1) * e - 3;
    o = n > 0 ? o : -o;
    let c = parseInt(on(i) / e + 1) * e - 3;
    switch (c = i > 0 ? c : -c, c - o) {
      case 24:
        this._drawLines(o, n, o + O, r, s), this._drawLines(o + 6, o + 3, o + 6 + O, r, s), this._drawLines(o + 12, o + 9, o + 12 + O, r, s), this._drawLines(o + 18, o + 15, o + 18 + O, r, s), this._drawLines(c, c - 3, i, r, s);
        break;
      case 18:
        this._drawLines(o, n, o + O, r, s), this._drawLines(o + 6, o + 3, o + 6 + O, r, s), this._drawLines(o + 12, o + 9, o + 12 + O, r, s), this._drawLines(c, c - 3, i, r, s);
        break;
      case 12:
        this._drawLines(o, n, o + O, r, s), this._drawLines(o + 6, o + 3, o + 6 + O, r, s), this._drawLines(c, c - 3, i, r, s);
        break;
      case 6:
        this._drawLines(o, n, o + O, r, s), this._drawLines(c, o + 3, i, r, s);
        break;
      case 0:
        this._drawLines(o, n, i, r, s);
        break;
    }
  }
  _drawLines(e, n, i, r, s) {
    let o = e - 3;
    o = n < o ? o : n;
    let c = e + O;
    c = i > c ? c : i;
    const { x: a, y: d } = this._gaussTransform._getXY(o, s, e), { x: u, y: f } = this._gaussTransform._getXY(c, r, e), l = this._scale, m = (parseInt(a / l) - 1) * l, _ = (parseInt(u / l) + 1) * l, g = (parseInt(d / l) - 1) * l, C = (parseInt(f / l) + 1) * l, S = this._viewer.scene.mode === H.SCENE3D ? this._color : this._color2D, v = this._labelOffset;
    let y, w, E, L = 0, M = 0;
    for (let x = m; x <= _; x += l) {
      w = [], y = [];
      for (let b = g; b <= C; b += l) {
        const { longitude: k, latitude: F } = this._gaussTransform._getLonLat(x, b, e);
        w.push(h.fromDegrees(k, F)), y.push([x, b]);
      }
      this._lines.add(tt(w, S)), L % (this._gap + 1) === 0 && (E = w.length - 1 - v, y[E] && nt(this, w[E], `X: ${y[E][0]}`)), L++;
    }
    for (let x = g; x <= C; x += l) {
      w = [], y = [];
      for (let b = m; b <= _; b += l) {
        const { longitude: k, latitude: F } = this._gaussTransform._getLonLat(b, x, e);
        w.push(h.fromDegrees(k, F)), y.push([b, x]);
      }
      this._lines.add(tt(w, S)), M % (this._gap + 1) === 0 && (E = v + 1, y[E] && nt(this, w[E], `Y: ${y[E][1]}`, !1)), M++;
    }
  }
  _getExtentView() {
    const [e, n] = this._center, i = turf.point([e, n]), r = turf.destination(i, this._xRange * this._scale / 2e3, -90), s = turf.destination(i, this._xRange * this._scale / 2e3, 90), o = turf.destination(i, this._yRange * this._scale / 2e3, 0), c = turf.destination(i, this._yRange * this._scale / 2e3, 180);
    return this._rectangle = {
      west: r.geometry.coordinates[0],
      north: o.geometry.coordinates[1],
      east: s.geometry.coordinates[0],
      south: c.geometry.coordinates[1]
    }, this._rectangle;
  }
  _getScreenViewRange() {
    const e = this._viewer.scene.camera, n = this._viewer.scene.canvas, i = this._viewer.scene.globe.ellipsoid, r = 40, s = 20, o = {
      north: e.pickEllipsoid(new V(n.clientWidth / 2, s), i),
      south: e.pickEllipsoid(new V(n.clientWidth / 2, n.clientHeight - s), i),
      west: e.pickEllipsoid(new V(r, n.clientWidth / 2), i),
      east: e.pickEllipsoid(new V(n.clientHeight - r, n.clientWidth / 2), i)
    };
    return {
      north: o.north ? R.fromCartesian(o.north).latitude : void 0,
      south: o.south ? R.fromCartesian(o.south).latitude : void 0,
      west: o.west ? R.fromCartesian(o.west).longitude : void 0,
      east: o.east ? R.fromCartesian(o.east).longitude : void 0
    };
  }
  isDestroyed() {
    return !1;
  }
  destroy() {
    return this._cameraListener(), this._viewer.scene.primitives.remove(this._primitives), delete this._viewer._measuredGraticule, vt(this);
  }
}
const { abs: ct } = Math;
class za {
  constructor(e) {
    e = e ?? {}, this._viewer = e.viewer, this._color = e.color ?? D.WHITE.withAlpha(0.5), this._color2D = e.color2D ?? D.GRAY.withAlpha(0.8), this._zoneWide = e.zoneWide ?? 6, this._xGap = e.xGap ?? 1, this._yGap = e.xGap ?? 1, this._labelOptions = {
      ...Jn,
      ...e.labelOptions
    }, this._screenOffsetX = e.screenOffsetX ?? 40, this._screenOffsetY = e.screenOffsetY ?? 20, this._labelOffset = e.labelOffset ?? 3, this._gaussTransform = new qn("CGCS2000"), this._primitives = this._viewer.scene.primitives.add(new _n()), this._lines = this._primitives.add(new Kn({ disableDepthTest: !0 })), this._labels = this._primitives.add(new Qn()), this._show = !0, this._centerZone = void 0, this.init(), this._viewer._measuredGraticule = this;
  }
  changeSceneMode() {
    const e = this._lines._polylines, n = this.is3DMode() ? this._color : this._color2D;
    e.length > 0 && e.forEach((i) => {
      i.material.uniforms.color = n;
    });
  }
  is3DMode() {
    return this._viewer.scene.mode === H.SCENE3D;
  }
  set color(e) {
    this.is3DMode() ? this._color = e : this._color2D = e, this.changeSceneMode();
  }
  get color() {
    return this.is3DMode() ? this._color : this._color2D;
  }
  get show() {
    return this._show;
  }
  set show(e) {
    this._show !== e && (this._show = e, this._primitives.show = e);
  }
  init() {
    const e = this._viewer.scene;
    this._cameraListener = e.camera.changed.addEventListener(() => {
      this._show && this.render();
    }), this._canvasResizeListener = this._viewer.container.addEventListener("resize", () => {
      this._show && this.render();
    });
  }
  render() {
    this._lines.removeAll(), this._labels.removeAll();
    const e = this._zoneWide;
    let { west: n, north: i, east: r, south: s } = this._getExtentView();
    n = U.toDegrees(n), r = U.toDegrees(r), i = U.toDegrees(i), s = U.toDegrees(s);
    let o = parseInt(ct(n) / e + 1) * e - 3;
    o = n > 0 ? o : -o;
    let c = parseInt(ct(r) / e + 1) * e - 3;
    switch (c = r > 0 ? c : -c, c - o) {
      case 24:
        this._drawLines(o, n, o + O, i, s, !0), this._drawLines(o + 6, o + 3, o + 6 + O, i, s, !0), this._drawLines(o + 12, o + 9, o + 12 + O, i, s, !0), this._drawLines(o + 18, o + 15, o + 18 + O, i, s, !0), this._drawLines(c, c - 3, r, i, s);
        break;
      case 18:
        this._drawLines(o, n, o + O, i, s, !0), this._drawLines(o + 6, o + 3, o + 6 + O, i, s, !0), this._drawLines(o + 12, o + 9, o + 12 + O, i, s, !0), this._drawLines(c, c - 3, r, i, s);
        break;
      case 12:
        this._drawLines(o, n, o + O, i, s, !0), this._drawLines(o + 6, o + 3, o + 6 + O, i, s, !0), this._drawLines(c, c - 3, r, i, s);
        break;
      case 6:
        this._drawLines(o, n, o + O, i, s, !0), this._drawLines(c, o + 3, r, i, s);
        break;
      case 0:
        this._drawLines(o, n, r, i, s);
        break;
    }
  }
  isDestroyed() {
    return !1;
  }
  destroy() {
    return this._cameraListener(), this._canvasResizeListener(), this._viewer.scene.primitives.remove(this._primitives), this._show = !1, vt(this);
  }
  _drawLines(e, n, i, r, s, o = !1) {
    let c = e - 3;
    c = n < c ? c : n;
    let a = e + O;
    a = i > a ? a : i;
    let d = ct(parseInt(e / 6)) + 1;
    d = e > 0 ? d : 60 - d + 1;
    const { x: u, y: f } = this._gaussTransform._getXY(c, s, e), { x: l, y: m } = this._gaussTransform._getXY(a, r, e), _ = Zn(m - f, 0), g = (parseInt(u / _) - 1) * _, C = (parseInt(l / _) + 1) * _, S = (parseInt(f / _) - 1) * _, v = (parseInt(m / _) + 1) * _, y = (C - g) / _, w = (v - S) / _, E = this._labelOffset;
    let L, M, x, b = 0, k = 0;
    const F = this._viewer.scene.mode === H.SCENE3D ? this._color : this._color2D;
    for (let z = g; z <= C; z += _) {
      M = [], L = [];
      for (let B = S; B <= v; B += _) {
        const { longitude: Pe, latitude: Ae } = this._gaussTransform._getLonLat(z, B, e);
        M.push(h.fromDegrees(Pe, Ae)), L.push([z, B]);
      }
      y - b < 2 && o || (this._lines.add(tt(M, F)), b % (this._xGap + 1) === 0 && (x = M.length - 1 - E, L[x] && nt(this, M[x], `${d}${L[x][0]}`))), b++;
    }
    for (let z = S; z <= v; z += _) {
      M = [], L = [], b = 0;
      for (let B = g; B <= C; B += _) {
        if (!(y - b < 2 && o)) {
          const { longitude: Pe, latitude: Ae } = this._gaussTransform._getLonLat(B, z, e);
          M.push(h.fromDegrees(Pe, Ae));
        }
        L.push([B, z]), b++;
      }
      this._lines.add(tt(M, F)), (w - k) % (this._yGap + 1) === 0 && (x = E, L[x] && nt(this, M[x], `${L[x][1]}`, !1)), k++;
    }
  }
  _getExtentView() {
    const e = this._viewer.scene.camera, n = this._viewer.scene.canvas, i = this._viewer.scene.globe.ellipsoid, r = [
      e.pickEllipsoid(new V(0, 0), i),
      e.pickEllipsoid(new V(n.clientWidth, 0), i),
      e.pickEllipsoid(new V(0, n.clientHeight), i),
      e.pickEllipsoid(new V(n.clientWidth, n.clientHeight), i)
    ];
    for (let s = 0; s < 4; s++)
      if (r[s] === void 0)
        return Oe.MAX_VALUE;
    return Oe.fromCartographicArray(i.cartesianArrayToCartographicArray(r));
  }
  _screenCenterPosition() {
    const e = this._viewer.scene.canvas, n = new V(Math.round(e.clientWidth / 2), Math.round(e.clientHeight / 2)), i = this._viewer.scene.camera.pickEllipsoid(n);
    return i || h.fromDegrees(0, 0, 0);
  }
  _getScreenViewRange() {
    const e = this._viewer.scene.camera, n = this._viewer.scene.canvas, i = this._viewer.scene.globe.ellipsoid, r = this._screenOffsetX, s = this._screenOffsetY, o = {
      north: e.pickEllipsoid(new V(n.clientWidth / 2, s), i),
      south: e.pickEllipsoid(new V(n.clientWidth / 2, n.clientHeight - s), i),
      west: e.pickEllipsoid(new V(r, n.clientHeight / 2), i),
      east: e.pickEllipsoid(new V(n.clientWidth - r, n.clientHeight / 2), i)
    };
    return {
      north: o.north ? R.fromCartesian(o.north).latitude : void 0,
      south: o.south ? R.fromCartesian(o.south).latitude : void 0,
      west: o.west ? R.fromCartesian(o.west).longitude : void 0,
      east: o.east ? R.fromCartesian(o.east).longitude : void 0
    };
  }
}
class Wa {
  constructor(e) {
    this.viewer = e, this.entityCache = /* @__PURE__ */ new WeakSet(), this._indicators = /* @__PURE__ */ new Map(), this.scene = this.viewer.scene, this.preUpdateClose = this.scene.preUpdate.addEventListener(this.preUpdate.bind(this));
  }
  add(e) {
    if (!e || this._indicators.has(e.id))
      return;
    this.entityCache.add(e);
    const { indicate: n, container: i } = this.createIndicator();
    this._indicators.set(e.id, [e, n, i]), n.viewModel.animateAppear();
  }
  addOrRemove(e) {
    if (this.has(e)) {
      this.remove(e);
      return;
    }
    this.add(e);
  }
  preUpdate(e, n) {
    this._indicators.size !== 0 && this._indicators.forEach(([i, r]) => {
      this.updateIndicator(n, i, r);
    });
  }
  updateIndicator(e, n, i) {
    var o;
    if (!this.entityCache.has(n)) {
      this._indicators.delete(n.id);
      return;
    }
    const r = i.viewModel;
    if (!n.isShowing || !n.isAvailable(e))
      return;
    const s = (o = n.position) == null ? void 0 : o.getValue(e);
    s && (r.position = s, r.showSelection = !0, r.update());
  }
  createIndicator() {
    const e = this.viewer.container, n = document.createElement("div");
    return n.className = "cesium-viewer-selectionIndicatorContainer", e.appendChild(n), {
      indicate: new yn(n, this.viewer.scene),
      container: n
    };
  }
  remove(e) {
    this.removeById(e.id);
  }
  removeById(e) {
    const n = this._indicators.get(e);
    if (!n)
      return;
    const [i, r, s] = n;
    this.viewer.container.removeChild(s), r.destroy(), this._indicators.delete(e), this.entityCache.delete(i);
  }
  removeAll() {
    this._indicators.forEach(([e]) => {
      this.remove(e);
    }), this._indicators.clear();
  }
  getEntities() {
    return Array.from(this._indicators.values()).map((e) => e[0]);
  }
  has(e) {
    return this._indicators.has(e.id);
  }
  isDestroyed() {
    return !!this.preUpdateClose;
  }
  destroy() {
    var e;
    return this.removeAll(), (e = this.preUpdateClose) == null || e.call(this), this.preUpdateClose = null, this._indicators.size;
  }
}
class Fa {
  constructor(e, n) {
    this.viewer = e, this.primitive = n, this.preUpdate = () => {
      var o;
      const s = this.indicator;
      if (!this.primitive) {
        s.viewModel.showSelection = !1;
        return;
      }
      this.indicator.viewModel.position = (o = this.primitive) == null ? void 0 : o.position, this.indicator.viewModel.update();
    }, this.scene = this.viewer.scene;
    const { indicate: i, container: r } = this.createIndicator();
    i.viewModel.animateAppear(), i.viewModel.showSelection = !0, this.indicator = i, this.container = r, this.bindUpdate();
  }
  setPrimitive(e) {
    if (e) {
      this.primitive = e, this.indicator.viewModel.showSelection = !0;
      return;
    }
    this.indicator.viewModel.showSelection = !1;
  }
  bindUpdate() {
    this.scene.preUpdate.addEventListener(this.preUpdate);
  }
  removeUpdate() {
    this.scene.preUpdate.removeEventListener(this.preUpdate);
  }
  createIndicator() {
    const e = this.viewer.container, n = document.createElement("div");
    return n.className = "cesium-viewer-selectionIndicatorContainer", e.appendChild(n), {
      indicate: new yn(n, this.viewer.scene),
      container: n
    };
  }
  destroy() {
    this.removeUpdate(), this.indicator.destroy(), this.container.remove();
  }
}
function ae(t, e) {
  const n = t;
  return n.install = (i) => {
    const r = [n];
    for (const s of r) {
      const o = s == null ? void 0 : s.name;
      o && typeof o == "string" ? i.component(o, s) : console.warn("[withInstall] 组件缺少 name 属性，无法注册:", s);
    }
  }, n;
}
const bo = ["id"], So = /* @__PURE__ */ Q({
  name: "CViewer",
  __name: "viewer",
  props: {
    name: {
      type: String,
      default: () => J.DEFAULT_VIEWER_NAME
    },
    eventList: {
      type: Array,
      default: () => []
    },
    defaultViewerConfig: {
      type: Object,
      default: () => {
      }
    },
    defaultCamera: {
      type: Object,
      default: () => ({
        west: 90,
        south: 10,
        east: 120,
        north: 40
      })
    }
  },
  emits: ["viewer-created"],
  setup(t, { emit: e }) {
    const n = e, i = t;
    i.defaultCamera && Er(i.defaultCamera);
    const r = Et();
    return Ai(i.name, r), vn(() => {
      var c, a;
      const s = {};
      (c = J.defaultImageryUrl) != null && c.url && (s.baseLayer = new Ei(new Ci(J.defaultImageryUrl)));
      const o = er(P(i.name), {
        ...s,
        ...i.defaultViewerConfig
      });
      r.value = o, wr(o), (a = i.eventList) == null || a.forEach((d) => d(o)), n("viewer-created");
    }), Fe(() => {
      r.value = null, nr(i.name);
    }), (s, o) => (j(), de("div", {
      id: t.name,
      class: "c-viewer"
    }, [
      dt(s.$slots, "default")
    ], 8, bo));
  }
}), je = (t, e) => {
  const n = t.__vccOpts || t;
  for (const [i, r] of e)
    n[i] = r;
  return n;
}, To = /* @__PURE__ */ je(So, [["__scopeId", "data-v-c12cb1f2"]]), Po = ae(To), Ao = { class: "c-info-popup-header" }, Do = { class: "c-info-popup-content" }, Io = /* @__PURE__ */ Q({
  name: "CInfoPopup",
  __name: "info-popup",
  props: {
    data: {
      type: Object,
      default: null
    }
  },
  emits: ["close"],
  setup(t, { emit: e }) {
    Di((u) => ({
      v198bcf8b: o.value
    }));
    const n = e, i = t, r = () => {
      n("close");
    }, s = he({
      // label: '⅀',
      label: "高",
      level: 1400
    }), o = fe(() => s.value.level), c = he();
    let a;
    const d = Mn((u, f) => {
      var v, y;
      if (!i.data) return;
      const { source: l, id: m } = i.data, _ = K(l), g = _ == null ? void 0 : _.entities.getById(m);
      if (!(g != null && g.position)) {
        r();
        return;
      }
      const C = g.position.getValue(f);
      if (!C) {
        r();
        return;
      }
      const S = u.cartesianToCanvasCoordinates(C);
      S && (a && V.equals(a, S) || (a = S, a != null && a.x && ((v = c.value) == null || v.style.setProperty("--left-pos", a.x + "px")), a != null && a.y && ((y = c.value) == null || y.style.setProperty("--top-pos", a.y + "px"))));
    });
    return wn(() => {
      d == null || d();
    }), (u, f) => t.data ? (j(), de("div", {
      key: 0,
      ref_key: "InfoPopupRef",
      ref: c,
      class: "c-info-popup"
    }, [
      q("div", Ao, [
        dt(u.$slots, "header", {}, () => [
          q("span", null, Ct(t.data.name), 1),
          q("span", null, [
            q("span", {
              class: "c-info-popup-close",
              onClick: r
            }, "✕")
          ])
        ], !0)
      ]),
      q("div", Do, [
        dt(u.$slots, "default", {}, void 0, !0)
      ])
    ], 512)) : En("", !0);
  }
}), Lo = /* @__PURE__ */ je(Io, [["__scopeId", "data-v-6bc596da"]]), Mo = ae(Lo), kt = Q({
  name: "CRightMenuList",
  props: {
    items: {
      type: Array,
      default: () => []
    }
  },
  emits: ["select"],
  setup(t, { emit: e }) {
    const n = (o) => typeof o == "function" ? o() : o, i = (o) => (o.children ?? []).filter((c) => c.type === "divider" || c.show !== !1), r = (o, c) => {
      var a, d;
      o.disabled || ((d = (a = o.props) == null ? void 0 : a.onClick) == null || d.call(a, c), o.key !== void 0 && e("select", o.key, o));
    }, s = (o) => {
      const c = [];
      return o.forEach((a, d) => {
        if (a.type === "divider") {
          c.push(
            X("li", {
              key: `divider-${d}`,
              class: "c-cesium-rightmenu-divider",
              role: "separator"
            })
          );
          return;
        }
        if (a.type === "render" && a.render) {
          c.push(
            X(
              "li",
              {
                key: a.key ?? `render-${d}`,
                class: "c-cesium-rightmenu-render"
              },
              [a.render()]
            )
          );
          return;
        }
        const u = i(a);
        if (a.type === "group") {
          c.push(
            X(
              "li",
              {
                key: a.key ?? `group-${d}`,
                class: "c-cesium-rightmenu-group",
                role: "presentation"
              },
              [
                X("div", { class: "c-cesium-rightmenu-group__title" }, [n(a.label)]),
                ...s(u)
              ]
            )
          );
          return;
        }
        const f = u.length > 0;
        c.push(
          X(
            "li",
            {
              key: a.key ?? `item-${d}`,
              class: [
                "c-cesium-rightmenu-item",
                {
                  "is-disabled": a.disabled,
                  "has-children": f
                }
              ],
              role: "menuitem",
              "aria-disabled": a.disabled ? "true" : void 0,
              onClick: (l) => {
                f || r(a, l);
              }
            },
            [
              a.icon ? X("span", { class: "c-cesium-rightmenu-icon" }, [n(a.icon)]) : null,
              X("span", { class: "c-cesium-rightmenu-label" }, [n(a.label)]),
              f ? X("span", { class: "c-cesium-rightmenu-arrow", "aria-hidden": "true" }, "›") : null,
              f ? X(kt, {
                class: "c-cesium-rightmenu-submenu",
                items: u,
                onSelect: (l, m) => e("select", l, m)
              }) : null
            ]
          )
        );
      }), c;
    };
    return () => X("ul", { class: "c-cesium-rightmenu-list", role: "menu" }, s(t.items));
  }
}), xo = /* @__PURE__ */ Q({
  name: "CRightMenu",
  __name: "right-menu",
  setup(t) {
    const e = Vo(), { executeFilter: n } = e, { eventList: i, rightClickEvent: r, menuOptions: s, cachePosition: o, posOffset: c, isShow: a } = Wi(e), d = he(0), u = he(0), f = (v) => {
      const y = [];
      for (const w of v) {
        if (w.show === !1)
          continue;
        if (w.type === "divider") {
          y.length && y[y.length - 1].type !== "divider" && y.push(w);
          continue;
        }
        const E = w.children ? f(w.children) : void 0;
        w.children && !(E != null && E.length) || y.push(E ? { ...w, children: E } : w);
      }
      for (; y.length && y[y.length - 1].type === "divider"; )
        y.pop();
      return y;
    }, l = fe(() => f(s.value)), m = fe({
      get: () => a.value && l.value.length > 0,
      set: (v) => {
        v || (a.value = !1);
      }
    }), _ = fe(() => ({
      getBoundingClientRect: () => new DOMRect(d.value, u.value, 0, 0)
    })), g = Dt(
      async (v) => {
        a.value = !1;
        const y = v.position.position, w = Ii(c);
        n(y);
        const L = rr().getBoundingClientRect();
        d.value = y.x + L.x - w.x, u.value = y.y + L.y - w.y, r.value.forEach((M) => M({ position: y })), await bt(), a.value = !0;
      },
      { isEntity: !0 }
    ), C = me(() => {
      a.value = !1;
    }), S = (v, y) => {
      var w, E;
      (E = (w = i.value)[String(v)]) == null || E.call(w, { ...y, position: o.value }), a.value = !1;
    };
    return typeof document < "u" && Pn(
      document,
      "pointerdown",
      (v) => {
        if (!m.value)
          return;
        const y = v.target;
        y != null && y.closest(".c-cesium-rightmenu-popper") || (a.value = !1);
      },
      !0
    ), Fe(() => {
      g(), C();
    }), (v, y) => (j(), Re(we(Tn), {
      visible: m.value,
      "onUpdate:visible": y[1] || (y[1] = (w) => m.value = w),
      "virtual-ref": _.value,
      "virtual-triggering": "",
      trigger: "click",
      placement: "bottom-start",
      "show-arrow": !1,
      enterable: !1,
      persistent: !1,
      width: "auto",
      "popper-class": "c-cesium-rightmenu-popper"
    }, {
      default: Ce(() => [
        q("div", {
          class: "c-cesium-rightmenu",
          onContextmenu: y[0] || (y[0] = Cn(() => {
          }, ["prevent"]))
        }, [
          l.value.length ? (j(), Re(we(kt), {
            key: 0,
            items: l.value,
            onSelect: S
          }, null, 8, ["items"])) : En("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "virtual-ref"]));
  }
}), Vo = An("cesiumRightMenu", {
  state() {
    return {
      isShow: !1,
      posOffset: {
        x: 0,
        y: 0
      },
      menuMap: {
        baseGroup: {},
        otherGroup: {}
      },
      eventList: {},
      rightClickEvent: /* @__PURE__ */ new Set(),
      cachePosition: null
    };
  },
  getters: {
    menuOptions(t) {
      const e = t.menuMap, n = [];
      return Object.values(e).forEach((i, r) => {
        const s = Object.values(i);
        s.length && (n.push(...s), r !== Object.values(e).length - 1 && n.push({
          type: "divider",
          show: s.some((o) => o.show)
        }));
      }), n;
    }
  },
  actions: {
    /**
     * 设置菜单
     * @param data
     * @param event
     */
    setMenu(t, e) {
      this.menuMap[t.group] || (this.menuMap[t.group] = {}), this.menuMap[t.group][t.key] = t, e && (this.eventList[t.key] = e);
    },
    /**
     * 批量设置菜单
     * @param opt
     */
    setMenus(t) {
      t.forEach((e) => {
        this.setMenu(e.data, e.event);
      });
    },
    /**
     * 清除所有菜单
     */
    clearMenu() {
      Object.keys(this.menuMap).forEach((t) => {
        this.menuMap[t] = {};
      }), this.eventList = {};
    },
    /**
     * 清除指定group的菜单项
     * @param groupName
     */
    clearByGroup(t) {
      this.menuMap[t] = {};
    },
    executeFilter(t) {
      t && (this.cachePosition = t);
      const e = t ?? this.cachePosition;
      Object.values(this.menuMap).forEach((n) => {
        Object.values(n).forEach((i) => {
          var r;
          i.show = ((r = i.isShow) == null ? void 0 : r.call(i, { data: i, position: e })) ?? !1;
        });
      });
    },
    setRightClick(t) {
      this.rightClickEvent.add(t);
    },
    setOffset(t, e) {
      this.posOffset = { x: t, y: e };
    },
    reset() {
      this.$reset();
    },
    /**
     * 关闭菜单
     */
    closeMenu() {
      this.isShow = !1;
    }
  }
}), Ba = An("situationRightMenu", {
  state() {
    return {
      rightMenuSelectData: null,
      menuShow: !1,
      menuX: 0,
      menuY: 0,
      cartesian2: new V(0, 0),
      entityOption: {},
      emptyOption: {},
      rightClickCallback: /* @__PURE__ */ new Set()
    };
  },
  getters: {
    getterEntityMenuOptions: (t) => Object.values(t.entityOption),
    getterEmptyMenuOptions: (t) => Object.values(t.emptyOption)
  },
  actions: {
    pushEntityOption(t, e) {
      Gt(t) || (t = [t]);
      const n = this.entityOption;
      t.forEach((i) => {
        if (e != null && e.replace) {
          n[i.key] = i;
          return;
        }
        if (n[i.key]) {
          console.warn(`右键菜单的key必须是唯一值 ${i.key}`);
          return;
        }
        n[i.key] = i;
      });
    },
    removeEntityOptionByKey(t) {
      if (pt(t)) {
        delete this.entityOption[t];
        return;
      }
      t.forEach((e) => {
        delete this.entityOption[e];
      });
    },
    pushEmptyOption(t, e) {
      Gt(t) || (t = [t]);
      const n = this.emptyOption;
      t.forEach((i) => {
        if (e != null && e.replace) {
          n[i.key] = i;
          return;
        }
        if (n[i.key]) {
          console.warn(`右键菜单的key必须是唯一值 ${i.key}`);
          return;
        }
        n[i.key] = i;
      });
    },
    removeEmptyOptionByKey(t) {
      if (pt(t)) {
        delete this.emptyOption[t];
        return;
      }
      t.forEach((e) => {
        delete this.emptyOption[e];
      });
    },
    clearOptions() {
      this.entityOption = {}, this.emptyOption = {}, this.rightClickCallback.clear();
    }
  }
}), Oo = ae(xo), ko = /* @__PURE__ */ Q({
  name: "CDistanceSelect",
  __name: "distance-select",
  props: {
    show: {
      type: Boolean,
      default: !1
    },
    x: {
      type: Number,
      default: 0
    },
    y: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:show", "select"],
  setup(t, { emit: e }) {
    const n = e, i = t, r = [
      {
        ratio: 1,
        label: "1:1400万",
        // 1400公里
        height: 46248.83085151955
      },
      {
        ratio: 4,
        label: "1:100万",
        // 1000公里
        height: 109404.75765483479
      },
      {
        ratio: 5,
        label: "1:50万"
        // 500公里
      },
      {
        ratio: 13.5,
        label: "1:25万"
        // 250公里
      },
      {
        ratio: 60,
        label: "1:5万"
        // 50公里
      },
      {
        ratio: 200,
        label: "1:1万"
        // 10公里
      }
    ], s = (f) => {
      n("select", f);
    }, o = r.map((f) => ({
      key: f.ratio,
      label: f.label
    })), c = fe({
      get: () => i.show,
      set: (f) => {
        n("update:show", f);
      }
    }), a = fe(() => ({
      getBoundingClientRect: () => new DOMRect(i.x, i.y, 0, 0)
    })), d = () => {
      n("update:show", !1);
    }, u = Pn(document.documentElement, "click", d);
    return Fe(() => {
      u();
    }), (f, l) => (j(), Re(we(Tn), {
      visible: c.value,
      "onUpdate:visible": l[1] || (l[1] = (m) => c.value = m),
      "virtual-ref": a.value,
      "virtual-triggering": "",
      trigger: "click",
      placement: "bottom-start",
      "show-arrow": !1,
      enterable: !1,
      persistent: !1,
      width: "auto",
      "popper-class": "c-cesium-rightmenu-popper"
    }, {
      default: Ce(() => [
        q("div", {
          class: "c-cesium-rightmenu",
          onContextmenu: l[0] || (l[0] = Cn(() => {
          }, ["prevent"]))
        }, [
          Je(we(kt), {
            items: we(o),
            onSelect: s
          }, null, 8, ["items"])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "virtual-ref"]));
  }
}), Ro = Q({
  name: "CNavigation",
  props: {
    duration: { type: Number, default: 3 },
    enableCompass: {
      type: Boolean,
      default: !0
    },
    enableZoomControls: {
      type: Boolean,
      default: !0
    },
    enableDistanceLegend: {
      type: Boolean,
      default: !1
    },
    enableCompassOuterRing: {
      type: Boolean,
      default: !0
    },
    resetTooltip: {
      type: String,
      default: "重置"
    },
    zoomInTooltip: {
      type: String,
      default: "放大"
    },
    zoomOutTooltip: {
      type: String,
      default: "缩小"
    },
    defaultResetView: {
      type: Object,
      default: void 0
    },
    orientation: {
      type: Object,
      default: void 0
    }
  },
  setup(t) {
    const e = Et(), n = (s) => {
      const o = e.value;
      if (!o) {
        console.warn("请先开启navigation 功能");
        return;
      }
      o.navigationViewModel.showCompass = s;
    };
    Ze(
      () => t.enableCompass,
      (s) => {
        n(s);
      }
    );
    const i = (s) => {
      const o = e.value;
      if (!o) {
        console.error("请先开启navigation 功能");
        return;
      }
      o.distanceLegendViewModel.enableDistanceLegend = s;
    }, r = Li({
      show: !1,
      x: 0,
      y: 0
    });
    return Ze(
      () => t.enableDistanceLegend,
      (s) => {
        i(s);
      }
    ), Z((s) => {
      e.value = new Fi(s, t), bt(() => {
        const o = document.querySelector(".distance-legend");
        if (!o) return;
        const c = () => {
          const a = o.getBoundingClientRect();
          r.x = a.x + a.width / 2, r.y = a.y, r.show = !0;
        };
        o.addEventListener("mouseenter", c);
      });
    }), () => X(ko, {
      show: r.show,
      x: r.x,
      y: r.y,
      "onUpdate:show": (s) => r.show = s,
      onSelect: (s) => {
        r.show = !1, Gn(s);
      }
    });
  }
}), zo = ae(Ro), Wo = { class: "c-scale" }, Fo = { class: "c-scale__label" }, Bo = /* @__PURE__ */ Q({
  name: "CScale",
  __name: "scale",
  props: {
    count: {
      type: Number,
      default: 3
    },
    updateType: {
      type: String,
      default: "change"
    }
  },
  setup(t) {
    const e = t, n = [
      1,
      2,
      3,
      5,
      10,
      20,
      30,
      50,
      100,
      200,
      300,
      500,
      1e3,
      2e3,
      3e3,
      5e3,
      1e4,
      2e4,
      3e4,
      5e4,
      1e5,
      2e5,
      3e5,
      5e5,
      1e6,
      2e6,
      3e6,
      5e6,
      1e7,
      2e7,
      3e7,
      5e7
    ], i = he([]), r = new yt(), s = (a) => {
      const d = a.canvas.clientWidth, u = a.canvas.clientHeight, f = a.camera.getPickRay(new V(d / 2 | 0, u - 1)), l = a.camera.getPickRay(new V(1 + d / 2 | 0, u - 1));
      if (!f || !l) {
        i.value = [];
        return;
      }
      const m = a.globe, _ = m.pick(f, a), g = m.pick(l, a);
      if (!A(_) || !A(g)) {
        i.value = [];
        return;
      }
      const C = m.ellipsoid.cartesianToCartographic(_), S = m.ellipsoid.cartesianToCartographic(g);
      r.setEndPoints(C, S);
      const v = r.surfaceDistance, y = 100;
      let w;
      for (let E = n.length - 1; !A(w) && E >= 0; --E)
        if (n[E] / v < y) {
          w = n[E];
          break;
        }
      if (!A(w)) {
        i.value = [];
        return;
      }
      o(w, v);
    }, o = (a, d) => {
      let u = a, f = " m";
      a >= 1e3 && (u = a / 1e3, f = " km");
      const l = [];
      for (let m = 1; m <= e.count; m++)
        l.push({
          label: u * m + f,
          barWidth: a / d | 0
        });
      i.value = l;
    };
    let c;
    return Z(
      (a) => {
        const d = () => {
          s(a.scene), i.value.length ? a.scene.postUpdate.removeEventListener(d) : a.scene.requestRender();
        };
        if (a.scene.postUpdate.addEventListener(d), e.updateType === "change") {
          c = a.camera.changed.addEventListener(() => s(a.scene));
          return;
        }
        c = a.scene.preUpdate.addEventListener(s);
      }
    ), Fe(() => {
      c == null || c();
    }), (a, d) => Mi((j(), de("div", Wo, [
      (j(!0), de(bn, null, Sn(i.value, (u) => (j(), de("div", {
        key: u.label
      }, [
        q("div", Fo, Ct(u.label), 1),
        q("div", {
          class: "c-scale__bar",
          style: xi({ width: u.barWidth + "px" })
        }, null, 4)
      ]))), 128))
    ], 512)), [
      [Vi, !!i.value.length]
    ]);
  }
}), ei = /* @__PURE__ */ je(Bo, [["__scopeId", "data-v-b6866a31"]]), No = ["onClick"], Go = /* @__PURE__ */ Q({
  name: "CScaleSelect",
  __name: "scale-select",
  setup(t) {
    const e = Oi(), n = fe(() => e.popover ?? {}), i = (s) => {
      Gn(s.ratio), console.log("data", s);
    }, r = [
      {
        ratio: 1,
        label: "1:1400万"
        // 1400公里
      },
      {
        ratio: 4,
        label: "1:100万"
        // 1000公里
      },
      {
        ratio: 5,
        label: "1:50万"
        // 500公里
      },
      {
        ratio: 13.5,
        label: "1:25万"
        // 250公里
      },
      {
        ratio: 60,
        label: "1:5万"
        // 50公里
      },
      {
        ratio: 200,
        label: "1:1万"
        // 10公里
      }
    ];
    return (s, o) => {
      const c = ft("el-popover");
      return j(), Re(c, zt(Wt(n.value)), {
        reference: Ce(() => [
          Je(ei, zt(Wt(s.$attrs)), null, 16)
        ]),
        default: Ce(() => [
          q("div", null, [
            (j(), de(bn, null, Sn(r, (a) => q("div", {
              key: a.ratio,
              onClick: (d) => i(a)
            }, Ct(a.label), 9, No)), 64))
          ])
        ]),
        _: 1
      }, 16);
    };
  }
}), Uo = ae(ei), $o = ae(Go), jo = /* @__PURE__ */ Q({
  name: "CModelView",
  __name: "model-view",
  props: {
    url: {
      type: String,
      default: ""
    },
    scale: {
      type: Number,
      default: 1
    },
    backgroundColor: {
      type: String,
      default: "#fff"
    },
    isRotation: {
      type: Boolean,
      default: !1
    }
  },
  setup(t) {
    const e = t, n = he(), i = Et();
    let r = null;
    const s = (a) => {
      let d = 0;
      c(), r = setInterval(() => {
        d += U.toRadians(1);
        let u = mn.fromRotationZ(d);
        a.modelMatrix = Pi.fromRotationTranslation(u);
      }, 100);
    }, o = async (a) => {
      var u, f;
      if ((u = i.value) == null || u.scene.primitives.removeAll(), !a || a.includes("*") || a.includes("undefined") || a === "static/") {
        zi.warning("模型正在开发中...");
        return;
      }
      const d = await Ti.fromGltfAsync({
        url: a,
        scale: e.scale
      });
      (f = i.value) == null || f.scene.primitives.add(d), await new Promise((l) => {
        d.ready ? l() : d.readyEvent.addEventListener(() => l());
      }), i.value.camera.viewBoundingSphere(d.boundingSphere), e.isRotation && s(d);
    };
    Ze(
      () => e.url,
      (a) => {
        o(a);
      }
    ), vn(() => {
      bt().then(() => {
        const a = new bi(n.value, {
          globe: !1,
          skyBox: !1
          // skyAtmosphere: false
        });
        a.scene.backgroundColor = D.fromCssColorString(e.backgroundColor);
        const d = U.toRadians(50), u = U.toRadians(-20), f = 20;
        a.camera.lookAt(h.ZERO, new Si(d, u, f)), a._innerCreditContainer.style.display = "none", i.value = a, o(e.url);
      });
    });
    const c = () => {
      r && (clearInterval(r), r = null);
    };
    return wn(() => {
      var a;
      c(), (a = i.value) == null || a.destroy(), i.value = void 0;
    }), (a, d) => (j(), de("div", {
      class: "model-view",
      ref_key: "viewRef",
      ref: n
    }, null, 512));
  }
}), Ho = /* @__PURE__ */ je(jo, [["__scopeId", "data-v-a5b8f375"]]), Yo = ae(Ho), Xo = /* @__PURE__ */ Q({
  name: "CInputPosition",
  __name: "input-position",
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    showPick: {
      type: Boolean,
      default: !0
    },
    separate: {
      type: String,
      default: ","
    },
    longitude: {
      type: Number,
      default: 0
    },
    latitude: {
      type: Number,
      default: 0
    },
    altitude: {
      type: Number,
      default: 0
    }
  },
  emits: ["update:modelValue", "update:longitude", "update:latitude", "update:altitude", "before-pickup", "after-pickup"],
  setup(t, { emit: e }) {
    const n = e, i = t, r = he(i.modelValue ?? ""), s = (l) => {
      r.value = l, n("update:modelValue", l);
    }, o = (l) => {
      const m = Number(l);
      return isNaN(m) ? 0 : m;
    }, c = (l) => {
      n("update:longitude", o(l));
    }, a = (l) => {
      n("update:latitude", o(l));
    }, d = (l) => {
      n("update:altitude", o(l));
    };
    Ze(
      () => r.value,
      (l) => {
        if (!l)
          return;
        console.log("value", l);
        const [m, _, g] = l.split(i.separate);
        c(m), a(_), d(g);
      },
      {
        immediate: !0
      }
    );
    let u;
    const f = (l) => {
      n("before-pickup", l), N("crosshair"), u = Zi(({ position: m }) => {
        const _ = oe(m.position);
        if (n("after-pickup", _), N(""), _) {
          const { latitude: g, longitude: C, height: S } = _, v = i.separate;
          s(`${C}${v}${g}${v}${S}`);
        }
        u();
      });
    };
    return Fe(() => {
      u == null || u(), N("");
    }), (l, m) => {
      const _ = ft("el-icon"), g = ft("el-input");
      return j(), Re(g, ki(l.$attrs, {
        modelValue: r.value,
        "onUpdate:modelValue": m[0] || (m[0] = (C) => r.value = C)
      }), Ri({ _: 2 }, [
        t.showPick ? {
          name: "suffix",
          fn: Ce(() => [
            Je(_, {
              class: "pick-icon",
              onClick: f
            }, {
              default: Ce(() => [
                Je(we(Bi))
              ]),
              _: 1
            })
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue"]);
    };
  }
}), qo = /* @__PURE__ */ je(Xo, [["__scopeId", "data-v-286928ba"]]), Jo = ae(qo), Zo = [
  Po,
  Mo,
  Oo,
  zo,
  Uo,
  $o,
  Yo,
  Jo
], Na = {
  install(t) {
    wo();
    for (const e of Zo)
      t.use(e);
  }
};
export {
  Mo as CInfoPopup,
  Jo as CInputPosition,
  Yo as CModelView,
  zo as CNavigation,
  Oo as CRightMenu,
  Uo as CScale,
  $o as CScaleSelect,
  Po as CViewer,
  Es as ClearViewer,
  Ra as CustomMeasuredGraticule,
  ze as EllipseDiffuseMaterialProperty,
  Br as GraphicType,
  za as MeasuredGraticule,
  Wa as MultipleSelectViewModel,
  Cr as RunStepFn,
  Fa as SelectedPrimitiveModel,
  Va as VelocityOrientationProperty,
  Yn as VelocityVectorProperty,
  Oa as VelocityVectorRotationProperty,
  ka as WGS84GridLayer,
  Pa as WGS84TransformToJ2000,
  Us as addConnectChart,
  zs as addDefaultTerrain,
  fr as addImageryProvider,
  _r as addTerrain,
  Kr as assign,
  cs as billboardDefaultConfig,
  Ma as calculateAreaByPoints,
  xa as calculateDestination,
  Js as cameraFlyTo,
  jn as cartesian3ToDegrees,
  ba as cartesian3ToDegrees2,
  Fs as changeSceneMode2D,
  Bs as changeSceneMode3D,
  Ns as changeSceneModeColumbus,
  be as clearEntitySourceBySourceName,
  dr as clearImageryWeak,
  Ta as computedGroundDistance,
  Sa as computedGroundDistanceByDegrees,
  Is as createCzmlSource,
  la as createEntity,
  cr as createEntityDatasource,
  Se as createEntitySource,
  er as createViewer,
  xs as createWebMapServiceImageryProvider,
  pr as createWebTileMapServiceImageryProvider,
  Ee as createdEventList,
  As as dataSourceClearEntity,
  Na as default,
  J as defaultConfig,
  ur as deleteDatasourceByName,
  Ds as deleteEntitySourceByViewer,
  tr as deleteViewerFromMap,
  nr as destroyViewer,
  ar as emitViewerCreated,
  ps as executeClearEvent,
  sr as executeDestroyed,
  br as executeFirstStepFn,
  vr as firstPerspectiveEvent,
  qs as flyToRectangle,
  Rn as generateMountFn,
  Mt as generateSceneModeChange,
  pa as getAllMap,
  ls as getBillboardImage,
  pe as getCamera,
  Bn as getCameraField,
  Ks as getCameraHeight,
  La as getCenterByPoints,
  Ge as getClock,
  Ue as getClockField,
  mt as getCoordinatesFromFeature,
  ea as getCurrentCameraPosition,
  Sr as getCurrentTimeDayJs,
  Qe as getCurrentTimeJulian,
  Ts as getCzmlSourceByName,
  us as getEntitiesByPosition,
  ua as getEntityById,
  Ft as getEntityByPosition,
  Fr as getEntityConstantPosition,
  lr as getEntityDatasource,
  da as getEntityMetaData,
  $n as getEntityPosition,
  zr as getEntityProperties,
  Wr as getEntityPropertyByName,
  fa as getEntitySampledPosition,
  K as getEntitySource,
  Qr as getFieldByInstance,
  Vs as getImageryProviderByCode,
  Os as getImageryProviderList,
  ne as getImageryWeakByViewer,
  Lr as getInfinityTime,
  ca as getMultiplier,
  Ps as getOrCreateEntitySource,
  ds as getPrimitiveByPosition,
  it as getScene,
  Or as getShouldAnimate,
  xr as getSpeed,
  ra as getStartTimeDayJs,
  ia as getStartTimeJulian,
  sa as getStopTimeDayJs,
  oa as getStopTimeJulian,
  et as getTurfPoint,
  Ia as getTurnPolygon,
  Yt as getTwoPointsCenter,
  ot as getTwoPointsDistance,
  I as getViewer,
  or as getViewerCanvas,
  rr as getViewerContainer,
  Be as getViewerField,
  P as getViewerName,
  Aa as getWorldPosition,
  kn as hasEntitySource,
  Lt as hasImageryProviderByViewer,
  fs as hasPrimitiveByPosition,
  Rs as hasTerrain,
  Cs as hasViewer,
  bs as hasViewerWithWarn,
  ir as hiddenAdvertise,
  mr as hiddenImageryProvider,
  gr as imageryProviderIsShow,
  Gt as isArray,
  kr as isCustomDatasource,
  Rr as isCzmlDatasource,
  Te as isDataType,
  Gr as isDefine,
  Ln as isEntity,
  Ea as isMap,
  Ut as isNumber,
  Nr as isObject,
  Ca as isSet,
  pt as isString,
  xn as isViewer,
  Yi as labelDefaultConfig,
  Ws as loadOceanImageryLayer,
  yr as locationFuzzyQuery,
  $e as nextTick,
  Zs as onCameraChange,
  hs as onClearEvent,
  vs as onCtrlLeftClick,
  ws as onCtrlLeftDown,
  Ki as onDoubleClick,
  ta as onFirstStep,
  Zi as onLeftClick,
  me as onLeftDown,
  At as onLeftUp,
  It as onMouseMove,
  ys as onMoveEntity,
  gs as onPostRender,
  Mn as onPreUpdate,
  Dt as onRightClick,
  Gs as onSceneChange,
  _s as onTick,
  Z as onViewerCreated,
  Ne as onViewerDestroyed,
  wo as registryMaterial,
  ms as removeAllClearEvent,
  hr as removeAllImageryProvider,
  $s as removeConnectChart,
  Xs as removeFirstPerspective,
  Ls as removeImageryWeak,
  wr as resetCameraController,
  ks as resetTerrain,
  Ot as screenPosToCartesian,
  oe as screenPosToLBH,
  Hn as screenToDegrees,
  Qs as setCameraHeight,
  Gn as setCameraScale,
  Un as setClockValueByField,
  Bt as setCurrentTime,
  Tr as setCurrentTimeJulian,
  Er as setDefaultCamera,
  ha as setEntityPosition,
  Ys as setFirstPerspective,
  Ms as setImageryProvider,
  zn as setImageryWeak,
  js as setSelectedEntity,
  Vr as setShouldAnimate,
  Nt as setSpeed,
  Ar as setStartTime,
  Pr as setStartTimeJulian,
  Ir as setStopTime,
  Mr as setStopTimeInfinity,
  Dr as setStopTimeJulian,
  as as setToken,
  Hs as setTrackedEntity,
  N as setViewerCursor,
  Vn as setViewerValueByField,
  na as synchronizeTime,
  Da as translateByHeight,
  $a as turfArea,
  ja as turfPolygon,
  wa as useCreatePlaceEntity,
  va as useDrawEllipsisArea,
  ma as useDrawPointArea,
  ya as useDrawPolygonArea,
  ga as useDrawPolylineArea,
  _a as useDrawRectangleArea,
  Vo as useRightMenu,
  Ba as useRightMenuOptionStore,
  Ss as viewerFlyTo,
  re as viewerMap,
  Wn as visibleImageryProvider,
  aa as watchCurrentTime
};
