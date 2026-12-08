import { defineComponent as G, ref as R, shallowRef as _, watch as B, onMounted as z, onBeforeUnmount as H, openBlock as A, createElementBlock as I } from "vue";
import { useDebounceFn as F } from "@vueuse/core";
import y, { Graph as N } from "@antv/g6";
import { _ as L } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import { w as O } from "./with-install-DHeMuzV3.js";
const T = /* @__PURE__ */ G({
  name: "CG6Graph",
  __name: "g6-graph",
  props: {
    data: { default: () => ({}) },
    beforeInit: {},
    afterInit: {},
    g6GraphicConfig: {}
  },
  setup(e, { expose: l }) {
    const t = R(), r = _(), a = e, n = {
      modes: {
        default: ["drag-canvas", "drag-node", "zoom-canvas", "click-select"]
      },
      defaultNode: {
        type: "customRect",
        size: [124, 34],
        style: {
          lineWidth: 2
        }
      },
      defaultEdge: {
        type: "line",
        style: {
          lineWidth: 2,
          stroke: "#62ADFD",
          endArrow: !0
        },
        stateStyles: {
          selected: { stroke: "#79b4f1" },
          hover: { stroke: "#9ec3f3" }
        }
      },
      fitCenter: !0
    }, i = () => {
      var d;
      return (d = r.value) == null ? void 0 : d.save();
    };
    let c;
    return B(
      () => a.data,
      (d) => {
        r.value && r.value.changeData(d);
      }
    ), z(async () => {
      var f, u;
      (f = a.beforeInit) == null || f.call(a);
      const d = t.value, h = Object.assign(
        {
          container: d,
          width: d.clientWidth,
          height: d.clientHeight
        },
        n,
        a.g6GraphicConfig
      ), o = F(() => {
        s.changeSize(d.clientWidth, d.clientHeight), s.changeData(a.data), s.fitCenter();
      }, 200);
      c = new ResizeObserver(() => o()), c.observe(d);
      const s = new N(h);
      s.data(a.data), s.render(), r.value = s, s.get("canvas").set("localRefresh", !1), (u = a.afterInit) == null || u.call(a, s);
    }), H(() => {
      c == null || c.unobserve(t.value), c.disconnect();
    }), l({
      getData: i,
      instance: r
    }), (d, h) => (A(), I("div", {
      ref_key: "g6GraphRef",
      ref: t,
      class: "g6-graph"
    }, null, 512));
  }
}), j = /* @__PURE__ */ L(T, [["__scopeId", "data-v-05bfe0c5"]]), S = {
  nodeWidth: 122,
  nodeHeight: 30,
  nodeRadius: 1,
  renderColor: () => "l(270) 0:#28DFDF 0.4:#192536",
  renderBorderColor: () => "#28DFDF",
  renderLabel: () => "",
  renderSelectedColor: "#62ADFD"
};
function k(e) {
  return Array.isArray(e.size) ? e.size : [e.size, e.size];
}
const W = (e, l = 17) => {
  const t = document.createElement("span");
  t.style.fontSize = l + "px", t.style.visibility = "hidden", t.style.whiteSpace = "nowrap", t.style.display = "inline-block", t.innerText = e, document.body.appendChild(t);
  const r = t.offsetWidth;
  return document.body.removeChild(t), r;
};
function P(e, l = 9, t = 16) {
  const r = t * l, a = e.length;
  let n, i;
  for (let c = 0; c < a && (n = e.slice(0, a - c), i = W(n, t), !(i <= r)); c++)
    ;
  return n == e ? n : n + "...";
}
function J(e) {
  e = Object.assign({}, S, e);
  const l = e.nodeRadius;
  y.registerNode("customRect", {
    draw(t, r) {
      var m, C;
      r = r;
      const a = t, [n, i] = k(a), c = -n / 2, d = -i / 2, h = e.renderColor, o = h == null ? void 0 : h(a), s = (m = e.renderBorderColor) == null ? void 0 : m.call(e, a), f = ((C = e == null ? void 0 : e.renderLabel) == null ? void 0 : C.call(e, a)) ?? "", u = 14, b = 10, x = W(f, u) + b * 2, g = r.addShape("rect", {
        attrs: {
          x: c,
          y: d,
          // width: nodeWidth,
          width: x,
          height: i,
          radius: l,
          stroke: s,
          fill: o,
          lineWidth: 2
        },
        name: "rect-content",
        draggable: !0
      });
      return !a || !r || r.addShape("text", {
        attrs: {
          x: c + b,
          y: 0,
          width: x,
          height: i,
          radius: l,
          text: f,
          cursor: "pointer",
          textAlign: "left",
          textBaseline: "middle",
          fill: "#fff",
          fontSize: u
        },
        name: "rect-text",
        draggable: !0
      }), g;
    },
    getAnchorPoints() {
      return [
        [0.5, 0],
        [1, 0.5],
        [0.5, 1],
        [0, 0.5]
      ];
    },
    setState(t, r, a) {
      const n = a._cfg;
      if (t === "selected") {
        if (r) {
          const [c, d] = k(n), h = n.x - c / 2, o = n.y - d / 2;
          n.group.addShape("rect", {
            attrs: {
              radius: l,
              x: h - 3,
              y: o - 3,
              width: c + 6,
              height: d + 6,
              stroke: "#62ADFD",
              lineWidth: 2
            },
            name: "rect-selected"
          });
          return;
        }
        const i = n.group.find((c) => c.cfg.name === "rect-selected");
        i && n.group.removeChild(i);
        return;
      }
    }
  });
}
let D = 0;
function E() {
  return D++, "customRect-" + D;
}
function K(e, l = {}) {
  return {
    id: E(),
    type: "customRect",
    size: [122, 30],
    ...l,
    metaData: e
  };
}
const Q = (e) => {
  var l, t;
  return ((t = (l = e == null ? void 0 : e.item) == null ? void 0 : l._cfg) == null ? void 0 : t.currentShape) == "childCombo";
}, V = (e) => {
  var l, t;
  return ((t = (l = e == null ? void 0 : e.item) == null ? void 0 : l._cfg) == null ? void 0 : t.currentShape) == "parentCombo";
};
function Z(e, l) {
  e = Object.assign({}, S, e), y.registerNode("childNode", {
    draw(t, r) {
      var x, g, m, C, v, w;
      const a = ((x = l.currentSelectComponent) == null ? void 0 : x.name) == t.id;
      r = r;
      const n = t, i = (g = e == null ? void 0 : e.renderLabel) == null ? void 0 : g.call(e, n), c = (m = e.renderBorderColor) == null ? void 0 : m.call(e, n), d = (C = e.renderDefaultBorderColor) == null ? void 0 : C.call(e, n), h = (v = e.renderChildColor) == null ? void 0 : v.call(e, n), o = (w = e.renderChildSelectColor) == null ? void 0 : w.call(e, n), s = 200, f = 32, u = r.addShape("rect", {
        attrs: {
          x: 0,
          y: 0,
          width: s,
          height: f,
          fill: a ? o : h,
          stroke: d,
          lineWidth: 2
        },
        name: "childNode"
      });
      r.addShape("text", {
        attrs: {
          text: P(i, 10, 16),
          x: 10,
          y: f / 2,
          fill: "#fff",
          fontSize: 16,
          textBaseline: "middle"
        },
        name: "childText"
      });
      const b = f / 2;
      return r.addShape("circle", {
        attrs: {
          fill: c,
          stroke: "#999",
          opacity: 1,
          x: 0,
          y: b,
          r: 5
        },
        name: "anchor-point",
        draggable: !0,
        visible: !0
      }), r.addShape("circle", {
        attrs: {
          fill: c,
          stroke: "#999",
          opacity: 1,
          x: s,
          y: b,
          r: 5
        },
        name: "anchor-point",
        draggable: !0,
        visible: !0
      }), u;
    },
    getAnchorPoints() {
      return [
        [0, 0.5],
        [1, 0.5]
      ];
    }
  });
}
function $(e) {
  e = Object.assign({}, S, e), y.registerCombo("parentCombo", {
    draw(l, t) {
      var g, m, C;
      t = t;
      const r = l, a = e.renderColor, n = a == null ? void 0 : a(r), i = (g = e.renderHeaderBgColor) == null ? void 0 : g.call(e, r), c = (m = e.renderDefaultBorderColor) == null ? void 0 : m.call(e, r), d = ((C = r == null ? void 0 : r.children) == null ? void 0 : C.length) || 0, h = 200, o = 32, s = 150, f = -h / 2, u = -(o + d * o / 2), b = d ? (d + 1) * o : s, x = t.addShape("rect", {
        attrs: {
          x: f,
          y: u,
          width: h,
          height: b,
          fill: n,
          stroke: c,
          lineWidth: 2
        },
        name: "parent-box",
        draggable: !0
      });
      return t.addShape("rect", {
        attrs: {
          x: f,
          y: u,
          width: h,
          height: o,
          fill: i,
          stroke: c,
          lineWidth: 2
        },
        name: "parent-header",
        draggable: !0
      }), t.addShape("text", {
        attrs: {
          x: 10 + f,
          y: o / 2 + u,
          text: l.label,
          fill: "#fff",
          fontSize: 16,
          textBaseline: "middle",
          cursor: "pointer"
        },
        name: "header-text",
        draggable: !0
      }), x;
    },
    // update方法不能删除，删除会影响该节点的drag操作
    update() {
      return !0;
    },
    afterUpdate() {
    }
  });
}
const p = O(j);
export {
  p as CG6Graph,
  S as defaultOptions,
  K as getG6CustomRectItemData,
  k as getSize,
  P as getText,
  W as getTextWidth,
  Z as initChildNodeGraphic,
  J as initCustomRectGraphic,
  $ as initParentComboGraphic,
  Q as isChildren,
  V as isParent
};
