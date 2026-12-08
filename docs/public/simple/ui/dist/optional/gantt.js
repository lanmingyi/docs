import { computed as X, unref as p, inject as yt, defineComponent as O, useCssVars as ut, resolveComponent as rt, openBlock as Y, createElementBlock as D, normalizeClass as F, createElementVNode as L, withModifiers as tt, normalizeStyle as z, renderSlot as N, createTextVNode as St, toDisplayString as J, Fragment as W, renderList as Z, withDirectives as Lt, createBlock as Q, withCtx as K, vShow as Ct, createCommentVNode as it, ref as k, watch as V, onMounted as ot, nextTick as Pt, onUnmounted as $t, provide as vt, toRef as at, createVNode as q, normalizeProps as Ft, guardReactiveProps as Gt, useModel as A, mergeModels as U, toValue as $, onBeforeUnmount as Nt, Teleport as Xt, withKeys as It, shallowRef as Wt } from "vue";
import { _ as j } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import { useThrottleFn as Ht, useEventListener as ct, onClickOutside as zt, useResizeObserver as At } from "@vueuse/core";
import bt from "dayjs";
import { w as kt } from "./with-install-DHeMuzV3.js";
function Ut() {
  return typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (r) => {
    const t = Math.random() * 16 | 0;
    return (r === "x" ? t : t & 3 | 8).toString(16);
  });
}
function mt(r, t = [], e = [], n = 1) {
  return r.forEach((s) => {
    e.push({ ...s, level: n }), s.children && !t.includes(s.id) && mt(s.children, t, e, n + 1);
  }), e;
}
function Et(r, t, e) {
  const { childrenField: n, parent: s } = e ?? {};
  for (let i = 0; i < r.length; i++) {
    const o = r[i];
    if (t(o)) return { parent: s, index: i, current: o };
    const a = o[n ?? "children"];
    if (a != null && a.length) {
      const c = Et(a, t, { ...e, parent: o });
      if (c) return c;
    }
  }
  return null;
}
function Ot(r, t, e = []) {
  function n(s, i = []) {
    for (const o of s) {
      if (o.id === t) return !0;
      if (o.children && n(o.children, i))
        return i.unshift(o), !0;
    }
    return !1;
  }
  for (const s of r) {
    if (e = [], s.id === t) return e;
    if (s.children && n(s.children, e))
      return e.unshift(s), e;
  }
  return [];
}
const Vt = "i", jt = "is-";
function et(r, t, e, n, s) {
  let i = `${r}-${t}`;
  return e && (i += `-${e}`), n && (i += `__${n}`), s && (i += `--${s}`), i;
}
function ft(r) {
  const t = X(() => Vt);
  return {
    b: (l = "") => et(p(t), r, l, "", ""),
    e: (l = "") => l ? et(p(t), r, "", l, "") : "",
    m: (l = "") => l ? et(p(t), r, "", "", l) : "",
    be: (l, m) => l && m ? et(p(t), r, l, m, "") : "",
    em: (l, m) => l && m ? et(p(t), r, "", l, m) : "",
    bm: (l, m) => l && m ? et(p(t), r, l, "", m) : "",
    bem: (l, m, h) => l && m && h ? et(p(t), r, l, m, h) : "",
    is: (l, ...m) => {
      const h = m.length >= 1 ? m[0] : !0;
      return l && h ? `${jt}${l}` : "";
    }
  };
}
const Rt = Symbol("gantt"), Yt = () => ({
  data: {
    required: !0,
    type: Array
  },
  startTime: {
    type: [Number, String],
    default: Date.now()
  },
  endTime: {
    type: [Number, String],
    default: Date.now() + 6e4
  },
  leftProp: {
    type: Object,
    default: () => ({ label: "名称", field: "label" })
  },
  defaultExpandAll: {
    type: Boolean,
    default: !1
  },
  labelField: {
    type: [String, Function],
    default: "label"
  },
  startTimeField: {
    type: String,
    default: "startTime"
  },
  endTimeField: {
    type: String,
    default: "endTime"
  },
  childrenField: {
    type: String,
    default: "children"
  },
  showCurrentTime: {
    type: Boolean,
    default: !0
  },
  setTimeEvent: {
    type: Boolean,
    default: !0
  },
  setMousewheel: {
    type: Boolean,
    default: !0
  },
  currentTime: {
    type: [String, Number],
    default: Date.now()
  },
  min: {
    type: [Number],
    default: Date.now()
  },
  max: {
    type: [Number],
    default: Date.now()
  }
});
function Kt() {
  return {
    ...Yt()
  };
}
function pt() {
  const {
    labelField: r,
    leftProp: t,
    interval: e,
    rightWidth: n,
    startTime: s,
    endTime: i,
    timeRange: o,
    getPxFromSecond: a,
    rangeDoubleClick: c,
    updateCurrentTime: f,
    childrenField: l
  } = yt(Rt);
  return {
    labelField: r,
    leftProp: t,
    interval: e,
    rightWidth: n,
    startTime: s,
    endTime: i,
    timeRange: o,
    getPxFromSecond: a,
    rangeDoubleClick: c,
    updateCurrentTime: f,
    childrenField: l
  };
}
const Mt = Symbol("event");
function Bt() {
  const { handleContextmenu: r, handleClick: t, updateMouseWheel: e, updateTimeRangeUp: n, updateTimeRangeDown: s } = yt(Mt);
  return {
    handleContextmenu: r,
    handleClick: t,
    updateMouseWheel: e,
    updateTimeRangeUp: n,
    updateTimeRangeDown: s
  };
}
const qt = {
  name: "GanttLeft"
}, Jt = /* @__PURE__ */ O({
  ...qt,
  props: {
    data: {
      required: !0,
      type: Object
    },
    deep: {
      type: Number,
      default: 0
    }
  },
  setup(r) {
    ut((m) => ({
      v9144818a: o.value
    }));
    const t = r, e = () => {
      t.data.expand = !t.data.expand;
    }, { leftProp: n, childrenField: s } = pt(), i = ft("gantt-left"), o = X(() => t.deep > 0 ? "10px" : "0"), { handleContextmenu: a, handleClick: c } = Bt(), f = (m) => {
      t.data.expand = !t.data.expand, c(m, t.data);
    }, l = (m, h) => {
      a(m, h);
    };
    return (m, h) => {
      var w;
      const v = rt("gantt-left");
      return Y(), D("div", {
        class: F(p(i).b())
      }, [
        L("div", {
          class: F(p(i).e("current")),
          onClick: f,
          onContextmenu: h[0] || (h[0] = (S) => l(S, r.data))
        }, [
          L("div", {
            class: F([p(i).e("icon"), p(i).is("expand", r.data.expand)]),
            style: z({
              visibility: (w = r.data[p(s)]) != null && w.length ? "visible" : "hidden"
            }),
            onClick: tt(e, ["stop"])
          }, [
            N(m.$slots, "leftIcon", {}, () => [
              h[1] || (h[1] = L("svg", null, [
                L("path", {
                  d: "M7 5 L14 10 L7 15 Z",
                  fill: "var(--primary-color)"
                })
              ], -1))
            ], !0)
          ], 6),
          L("div", {
            class: F([p(i).e("text")])
          }, [
            N(m.$slots, "left", { data: r.data }, () => [
              St(J(r.data[p(n).field]), 1)
            ], !0)
          ], 2)
        ], 34),
        r.data[p(s)] ? (Y(!0), D(W, { key: 0 }, Z(r.data[p(s)], (S, d) => Lt((Y(), Q(v, {
          key: d,
          data: S,
          deep: r.deep + 1
        }, {
          leftIcon: K(() => [
            N(m.$slots, "leftIcon", {}, void 0, !0)
          ]),
          left: K(({ data: x }) => [
            N(m.$slots, "left", { data: x }, void 0, !0)
          ]),
          _: 3
        }, 8, ["data", "deep"])), [
          [Ct, r.data.expand]
        ])), 128)) : it("", !0)
      ], 2);
    };
  }
}), Zt = /* @__PURE__ */ j(Jt, [["__scopeId", "data-v-34e9c676"]]);
class st {
  constructor(t) {
    this.data = t.data ?? [], this.labelField = t.labelField, this.startTimeField = t.startTimeField, this.endTimeField = t.endTimeField, this.childrenField = t.childrenField, this.defaultExpandAll = t.defaultExpandAll, this.maxTime = 0, this.minTime = 0;
  }
  handleData(t = this.data) {
    return t.map((e) => (e.expand === void 0 && (e.expand = this.defaultExpandAll), e._startTime = this.getStartTime(e), e._endTime = this.getEndTime(e), this.minTime === 0 ? this.minTime = e._startTime : this.minTime > e._startTime && (this.minTime = e._startTime), this.maxTime < e._endTime && (this.maxTime = e._endTime), e.children && (e.children = this.handleData(e.children)), e));
  }
  getStartTime(t) {
    return this.parseTime(t[this.startTimeField]);
  }
  getEndTime(t) {
    return this.parseTime(t[this.endTimeField]);
  }
  getLabel(t) {
    return typeof this.labelField == "function" ? this.labelField(t) : t[this.labelField];
  }
  getChildren(t) {
    return t[this.childrenField];
  }
  parseTime(t) {
    return typeof t == "string" ? new Date(t).getTime() : t;
  }
  static getTime(t) {
    return typeof t == "string" ? new Date(t).getTime() : t;
  }
}
const Qt = {
  name: "GanttRight"
}, te = /* @__PURE__ */ O({
  ...Qt,
  props: {
    data: {
      required: !0,
      type: Object
    },
    deep: {
      type: Number,
      default: 0
    }
  },
  setup(r) {
    const t = r, { startTime: e, endTime: n, rangeDoubleClick: s, rightWidth: i, labelField: o, childrenField: a } = pt(), c = X(() => typeof o.value == "function" ? o.value(t.data) : t.data[o.value]), f = ft("gantt-right"), l = (d) => {
      const x = n.value - e.value, M = st.getTime(d) - st.getTime(e.value);
      return Math.round(M * i.value / x);
    }, m = X(() => l(t.data._startTime)), h = X(() => l(t.data._endTime) - m.value), v = X(() => ({
      transform: `translateX(${m.value + 1}px)`,
      width: h.value + "px"
    })), { handleContextmenu: w } = Bt(), S = (d) => {
      w(d, t.data);
    };
    return (d, x) => {
      const M = rt("right-node", !0);
      return Y(), D("div", {
        class: F(p(f).b())
      }, [
        L("div", {
          class: F(p(f).e("current"))
        }, [
          N(d.$slots, "range", {
            data: t.data,
            offset: m.value,
            width: h.value,
            updateRangeFn: l
          }, () => [
            L("div", {
              class: F([p(f).e("range")]),
              style: z(v.value),
              onDblclick: x[0] || (x[0] = tt((y) => p(s)(r.data), ["stop"])),
              onContextmenu: x[1] || (x[1] = (y) => S(y))
            }, [
              L("span", null, J(c.value), 1)
            ], 38)
          ], !0)
        ], 2),
        (Y(!0), D(W, null, Z(r.data[p(a)], (y, E) => Lt((Y(), Q(M, {
          key: E,
          data: y,
          deep: r.deep + 1
        }, {
          range: K(({ data: B, offset: T, width: C, updateRangeFn: P }) => [
            N(d.$slots, "range", {
              data: B,
              offset: T,
              width: C,
              updateRangeFn: P
            }, void 0, !0)
          ]),
          _: 3
        }, 8, ["data", "deep"])), [
          [Ct, r.data.expand]
        ])), 128))
      ], 2);
    };
  }
}), ee = /* @__PURE__ */ j(te, [["__scopeId", "data-v-548cdc42"]]), ie = { class: "gantt-time-line__text" }, lt = 6, ne = {
  __name: "time-line",
  props: { ...Yt() },
  setup(r) {
    const { updateCurrentTime: t, rangeDoubleClick: e } = pt(), n = k(), s = r, i = k(Number(s.startTime)), o = k(Number(s.endTime)), a = X(() => {
      const d = o.value - i.value, x = 24 * 60 * 60 * 1e3;
      return d >= 7 * x ? "YYYY/MM/DD" : d >= x ? "MM/DD HH:mm" : "HH:mm:ss";
    }), c = X(() => {
      const d = i.value, M = o.value - d || 1, y = [];
      for (let E = 0; E <= lt; E++) {
        const B = d + M * E / lt;
        y.push({
          time: bt(B).format(a.value),
          left: `${E / lt * 100}%`
        });
      }
      return y;
    }), f = X(() => {
      const d = i.value, M = o.value - d || 1, y = (Number(s.currentTime) - d) / M;
      return `calc(${Math.min(100, Math.max(0, y * 100))}% - 1px)`;
    }), l = (d) => {
      const x = n.value;
      if (!x) return;
      const M = x.getBoundingClientRect(), y = (d - M.left) / M.width, E = i.value + y * (o.value - i.value);
      t(E);
    }, m = (d) => {
      if (!s.setTimeEvent || (l(d.clientX), !n.value)) return;
      const M = (E) => l(E.clientX), y = () => {
        document.removeEventListener("mousemove", M), document.removeEventListener("mouseup", y);
      };
      document.addEventListener("mousemove", M), document.addEventListener("mouseup", y);
    }, h = () => {
      o.value <= i.value || e({
        _startTime: i.value,
        _endTime: o.value
      });
    }, v = Ht((d) => {
      const x = o.value - i.value, M = d > 0 ? 1.2 : 1 / 1.2, y = (i.value + o.value) / 2;
      let E = x * M;
      const B = Number(s.max) - Number(s.min);
      B > 0 && (E = Math.min(E, B)), E = Math.max(E, 1e3);
      const T = Math.max(Number(s.min), y - E / 2), C = Math.min(Number(s.max), y + E / 2);
      i.value = T, o.value = C;
    }, 30), w = (d) => {
      s.setMousewheel && v(d.deltaY);
    }, S = () => {
      i.value = Number(s.startTime), o.value = Number(s.endTime);
    };
    return V(
      () => [s.startTime, s.endTime],
      () => S()
    ), V(
      () => [s.max, s.min],
      () => {
        i.value = Math.max(Number(s.min), i.value), o.value = Math.min(Number(s.max), o.value);
      }
    ), ot(() => {
      S(), Pt(() => {
        var d;
        (d = n.value) == null || d.addEventListener("mousedown", m);
      });
    }), $t(() => {
      var d;
      (d = n.value) == null || d.removeEventListener("mousedown", m);
    }), (d, x) => (Y(), D("div", {
      ref_key: "timeLineRef",
      ref: n,
      class: "gantt-time-line",
      onWheel: tt(w, ["prevent"]),
      onDblclick: h
    }, [
      (Y(!0), D(W, null, Z(c.value, (M, y) => (Y(), D("div", {
        key: y,
        class: "gantt-time-line__tick",
        style: z({ left: `${y / lt * 100}%`, width: `${100 / (lt + 1)}%` })
      }, [
        L("span", ie, J(M.time), 1)
      ], 4))), 128)),
      x[0] || (x[0] = L("div", { class: "gantt-time-line__scale gantt-time-line__scale--short" }, null, -1)),
      x[1] || (x[1] = L("div", { class: "gantt-time-line__scale gantt-time-line__scale--long" }, null, -1)),
      s.showCurrentTime ? (Y(), D("div", {
        key: 0,
        class: "gantt-time-line__needle",
        style: z({ left: f.value })
      }, null, 4)) : it("", !0)
    ], 544));
  }
}, se = /* @__PURE__ */ j(ne, [["__scopeId", "data-v-ee5722d5"]]);
function re() {
  const r = k(), t = k(), e = k(6), n = () => {
    e.value += 1e3;
  }, s = () => {
    e.value -= 1e3;
  };
  return ot(() => {
    t.value = r.value.clientWidth, e.value = Math.floor(t.value / 200);
  }), {
    rightTag: r,
    rightWidth: t,
    timeRange: e,
    updateTimeRangeUp: n,
    updateTimeRangeDown: s
  };
}
function oe() {
  const r = k(), t = k(), e = () => {
    r.value.onmouseenter = () => {
      t.value.onscroll = null, r.value.onscroll = (s) => {
        t.value.scrollTop = s.target.scrollTop;
      };
    };
  }, n = () => {
    t.value.onmouseenter = () => {
      r.value.onscroll = null, t.value.onscroll = (s) => {
        r.value.scrollTop = s.target.scrollTop;
      };
    };
  };
  return ot(() => {
    e(), n();
  }), {
    leftContent: r,
    rightContent: t
  };
}
const ae = {
  name: "Gantt"
}, le = /* @__PURE__ */ O({
  ...ae,
  props: {
    ...Kt()
  },
  emits: ["update:startTime", "update:endTime", "update:currentTime", "contextmenu", "left-click", "update:mousewheel"],
  setup(r, { emit: t }) {
    const e = r, n = t, s = ft("gantt"), i = k(), { leftContent: o, rightContent: a } = oe(), c = new st(e), f = k(c.handleData());
    V(
      () => e.data,
      (T) => {
        const C = new st(e);
        f.value = C.handleData();
      }
    );
    const { rightTag: l, timeRange: m, rightWidth: h, updateTimeRangeUp: v, updateTimeRangeDown: w } = re(), S = X(() => {
      const T = st.getTime(e.startTime);
      return (st.getTime(e.endTime) - T) / m.value;
    }), d = (T) => {
      n("update:startTime", T._startTime), n("update:endTime", T._endTime);
    }, x = (T) => {
      n("update:currentTime", T);
    };
    ot(() => {
    });
    const M = (T) => {
      n("update:mousewheel", T);
    }, y = c;
    return vt(Rt, {
      leftProp: at(e, "leftProp"),
      labelField: at(e, "labelField"),
      childrenField: at(e, "childrenField"),
      ganttHandle: y,
      ganttData: f,
      startTime: at(e, "startTime"),
      endTime: at(e, "endTime"),
      interval: S.value,
      rightWidth: h,
      timeRange: m,
      // getPxFromSecond,
      rangeDoubleClick: d,
      updateCurrentTime: x
    }), vt(Mt, {
      handleContextmenu: (T, C) => {
        n("contextmenu", T, C);
      },
      handleClick: (T, C) => {
        n("left-click", T, C);
      },
      updateMouseWheel: M,
      updateTimeRangeUp: v,
      updateTimeRangeDown: w
    }), (T, C) => (Y(), D("div", {
      ref_key: "ganttRef",
      ref: i,
      class: F(p(s).b())
    }, [
      L("div", {
        class: F(p(s).e("left"))
      }, [
        L("div", {
          class: F(p(s).b("header"))
        }, [
          N(T.$slots, "leftHeaderText", {
            label: T.leftProp.label
          }, () => [
            L("span", null, J(T.leftProp.label), 1)
          ]),
          T.$slots.leftTool ? (Y(), D("div", {
            key: 0,
            class: F(p(s).be("header", "lefttool"))
          }, [
            N(T.$slots, "leftTool")
          ], 2)) : it("", !0)
        ], 2),
        L("div", {
          ref_key: "leftContent",
          ref: o,
          class: F(p(s).b("content"))
        }, [
          L("div", {
            class: F(p(s).b("scroll"))
          }, [
            (Y(!0), D(W, null, Z(f.value, (P, u) => (Y(), Q(Zt, {
              key: u,
              data: P
            }, {
              leftIcon: K(() => [
                N(T.$slots, "leftIcon", { data: P })
              ]),
              left: K(({ data: g }) => [
                N(T.$slots, "left", { data: g })
              ]),
              _: 2
            }, 1032, ["data"]))), 128))
          ], 2)
        ], 2)
      ], 2),
      L("div", {
        ref_key: "rightTag",
        ref: l,
        class: F(p(s).e("right"))
      }, [
        L("div", {
          class: F(p(s).b("header"))
        }, [
          N(T.$slots, "timeLine", {
            startTime: T.startTime,
            endTime: T.endTime
          }, () => [
            q(se, Ft(Gt(e)), null, 16)
          ])
        ], 2),
        L("div", {
          ref_key: "rightContent",
          ref: a,
          class: F(p(s).b("content"))
        }, [
          L("div", {
            class: F(p(s).b("scroll"))
          }, [
            (Y(!0), D(W, null, Z(f.value, (P, u) => (Y(), Q(ee, {
              key: u,
              data: P
            }, {
              range: K(({ data: g, offset: b, width: R, updateRangeFn: _ }) => [
                N(T.$slots, "range", {
                  data: g,
                  offset: b,
                  width: R,
                  updateRangeFn: _
                })
              ]),
              _: 3
            }, 8, ["data"]))), 128))
          ], 2)
        ], 2)
      ], 2)
    ], 2));
  }
}), dt = (r, t, e, n) => {
  const s = k(0);
  let i, o = 0, a = 0;
  const c = (v) => {
    i = v.clientX, o = r.parentRef.clientWidth, a = s.value, document.addEventListener("mousemove", l), document.addEventListener("mouseup", f);
  }, f = (v) => {
    document.removeEventListener("mousemove", l);
  }, l = (v) => {
    let w = v.clientX - i;
    w = a + 100 * w / o, w <= 0 && (w = 0), w >= 100 && (w = 100), n && (w = n(w)), s.value = w, m(), e();
  }, m = () => {
    t.value = (r.currentEndTime - r.currentStartTime) * (s.value / 100) + r.currentStartTime;
  }, h = () => {
    const v = (t.value - r.currentStartTime) / (r.currentEndTime - r.currentStartTime) * 100;
    s.value = v <= 0 ? 0 : v >= 100 ? 100 : v;
  };
  return V(
    () => t.value,
    () => {
      h();
    }
  ), h(), {
    sliderLeft: s,
    mouseDown: c,
    mouseUp: f,
    moveSlider: l,
    setCurrentTime: m
  };
}, ce = (r, t, e) => {
  const { startTimeLeft: n, endTimeLeft: s, setCurrentStartTime: i, setCurrentEndTime: o } = t;
  let a, c = 0, f = 0, l = 0;
  const m = (w) => {
    a = w.clientX, c = r.parentRef.clientWidth, f = n.value, l = s.value, document.addEventListener("mousemove", v), document.addEventListener("mouseup", h);
  }, h = (w) => {
    document.removeEventListener("mousemove", v);
  }, v = (w) => {
    const S = w.clientX - a;
    let d = f + 100 * S / c, x = l + 100 * S / c;
    d <= x ? (d < 0 && (d = 0, x = l - f), x > 100 && (x = 100, d = f + (100 - l))) : (x < 0 && (x = 0, d = f - l), d > 100 && (d = 100, x = l + (100 - f))), n.value = d, s.value = x, i(), o(), e();
  };
  return {
    mouseDownArea: m
  };
}, he = /* @__PURE__ */ O({
  name: "GanttSlider",
  __name: "gantt-slider",
  props: /* @__PURE__ */ U({
    parentRef: {
      type: Object,
      default: () => {
      }
    },
    currentStartTime: {
      type: Number,
      default: 0
    },
    currentEndTime: {
      type: Number,
      default: 0
    }
  }, {
    selectStartTime: { required: !0 },
    selectStartTimeModifiers: {},
    selectEndTime: { required: !0 },
    selectEndTimeModifiers: {},
    currentTime: { required: !0 },
    currentTimeModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["change"], ["update:selectStartTime", "update:selectEndTime", "update:currentTime"]),
  setup(r, { emit: t }) {
    const e = r, n = t, s = A(r, "selectStartTime"), i = A(r, "selectEndTime"), o = A(r, "currentTime"), a = () => {
      n("change");
    }, { sliderLeft: c, mouseDown: f } = dt(e, o, a), {
      sliderLeft: l,
      mouseDown: m,
      setCurrentTime: h
    } = dt(e, s, a, x), { sliderLeft: v, mouseDown: w, setCurrentTime: S } = dt(e, i, a, M), { mouseDownArea: d } = ce(
      e,
      {
        startTimeLeft: l,
        endTimeLeft: v,
        setCurrentStartTime: h,
        setCurrentEndTime: S
      },
      a
    );
    function x(E) {
      return E <= v.value ? E : v.value;
    }
    function M(E) {
      return E >= l.value ? E : l.value;
    }
    const y = (E) => {
      const B = E.deltaY, T = 0.5;
      if (B > 0) {
        let C = l.value + T, P = v.value - T;
        if (C >= P) {
          const u = (C + P) / 2;
          C = u, P = u;
        }
        l.value = C, v.value = P, h(), S(), a();
      }
      if (B < 0) {
        let C = l.value - T, P = v.value + T;
        C <= 0 && (C = 0), P >= 100 && (P = 100), l.value = C, v.value = P, h(), S(), a();
      }
    };
    return (E, B) => (Y(), D(W, null, [
      L("div", {
        class: "slider-select-area",
        style: z({
          left: `${p(l) < p(v) ? p(l) : p(v)}%`,
          width: `${Math.abs(p(v) - p(l))}%`
        }),
        onMousedown: B[0] || (B[0] = //@ts-ignore
        (...T) => p(d) && p(d)(...T)),
        onWheel: tt(y, ["ctrl", "prevent"])
      }, null, 36),
      L("div", {
        class: "slider",
        style: z({ left: `${p(l)}%` }),
        onMousedown: B[1] || (B[1] = //@ts-ignore
        (...T) => p(m) && p(m)(...T)),
        onWheel: y
      }, null, 36),
      L("div", {
        class: "slider",
        style: z({ left: `${p(v)}%` }),
        onMousedown: B[2] || (B[2] = //@ts-ignore
        (...T) => p(w) && p(w)(...T)),
        onWheel: y
      }, null, 36),
      L("div", {
        class: "slider-current",
        style: z({ left: `${p(c)}%` }),
        onMousedown: B[3] || (B[3] = //@ts-ignore
        (...T) => p(f) && p(f)(...T))
      }, null, 36)
    ], 64));
  }
}), de = /* @__PURE__ */ j(he, [["__scopeId", "data-v-493c4911"]]), ue = /* @__PURE__ */ O({
  name: "TimeLine",
  __name: "time-line",
  props: {
    minTime: {
      type: Number,
      default: 0
    },
    maxTime: {
      type: Number,
      default: 0
    },
    timeNumber: {
      type: Number,
      default: 7
    }
  },
  setup(r) {
    const t = r, e = t.timeNumber, n = k([]), s = () => {
      const i = [], o = t.maxTime - t.minTime;
      for (let a = 0; a <= e; a++) {
        const c = t.minTime + o * a / e, f = bt(c).format("YYYY/MM/DD HH:mm:ss");
        i.push({ timeSecond: c, time: f });
      }
      n.value = i;
    };
    return V(
      () => [t.minTime, t.maxTime],
      () => {
        s();
      },
      { immediate: !0 }
    ), (i, o) => (Y(), D(W, null, [
      (Y(!0), D(W, null, Z(n.value, (a, c) => (Y(), D("span", {
        class: "c-gantt-timeline__text",
        key: a.timeSecond,
        style: z({
          left: `${c * 100 / p(e)}%`
        })
      }, J(a.time), 5))), 128)),
      o[0] || (o[0] = L("div", { class: "c-gantt-timeline__tick c-gantt-timeline__long" }, null, -1)),
      o[1] || (o[1] = L("div", { class: "c-gantt-timeline__tick c-gantt-timeline__short" }, null, -1))
    ], 64));
  }
}), me = /* @__PURE__ */ j(ue, [["__scopeId", "data-v-fd249938"]]), fe = ({
  minTime: r,
  maxTime: t,
  currentStartTime: e,
  currentEndTime: n,
  deltaY: s
}) => {
  let i = (t - r) / 100;
  i = s > 0 ? i : -i;
  let o = e + i, a = n + i;
  return o < r && (a += r - o, o = r), a > t && (o -= t - a, a = t), {
    startTime: o,
    endTime: a
  };
}, wt = 7, pe = /* @__PURE__ */ O({
  name: "GanttTimelineNew",
  __name: "gantt-timeline-new",
  props: /* @__PURE__ */ U({
    sliderShow: {
      type: Boolean,
      default: !0
    },
    minTime: {
      type: Number,
      default: 0
    },
    maxTime: {
      type: Number,
      default: 0
    }
  }, {
    showStartTime: { default: 0 },
    showStartTimeModifiers: {},
    showEndTime: { default: 0 },
    showEndTimeModifiers: {},
    currentTime: { default: 0 },
    currentTimeModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["change"], ["update:showStartTime", "update:showEndTime", "update:currentTime"]),
  setup(r, { expose: t, emit: e }) {
    ut((v) => ({
      v6d4c4c14: 100 / wt
    }));
    const n = r, s = e, i = A(r, "showStartTime"), o = A(r, "showEndTime"), a = A(r, "currentTime");
    V(
      () => a.value,
      () => {
        c();
      }
    );
    const c = () => {
      s("change", { showStartTime: i.value, showEndTime: o.value, currentTime: a.value });
    }, f = () => {
      if (!i.value && !o.value) {
        i.value = n.minTime, o.value = n.maxTime, c();
        return;
      }
      if (!i.value) {
        i.value = n.minTime, c();
        return;
      }
      if (!o.value) {
        i.value = n.maxTime, c();
        return;
      }
    }, l = () => {
      if (!a.value) return a.value = i.value;
      (a.value < i.value || a.value > o.value) && (a.value = i.value);
    };
    f(), l();
    const m = k(), h = (v) => {
      const w = v.deltaY;
      if (w <= 0 && i.value == n.minTime || w >= 0 && o.value == n.maxTime) return;
      const { startTime: S, endTime: d } = fe({
        minTime: n.minTime,
        maxTime: n.maxTime,
        currentStartTime: i.value,
        currentEndTime: o.value,
        deltaY: w
      });
      i.value = S, o.value = d, c();
    };
    return t({
      setShowTime({ showStartTime: v, showEndTime: w }) {
        i.value = v, o.value = w;
      }
    }), (v, w) => (Y(), D("div", {
      class: "c-gantt-timeline",
      ref_key: "timelineRef",
      ref: m,
      onWheel: tt(h, ["shift", "prevent"])
    }, [
      q(me, {
        "min-time": r.minTime,
        "max-time": r.maxTime,
        "time-number": wt
      }, null, 8, ["min-time", "max-time"]),
      r.sliderShow ? (Y(), Q(de, {
        key: 0,
        "parent-ref": m.value,
        "current-start-time": r.minTime,
        "current-end-time": r.maxTime,
        selectStartTime: i.value,
        "onUpdate:selectStartTime": w[0] || (w[0] = (S) => i.value = S),
        selectEndTime: o.value,
        "onUpdate:selectEndTime": w[1] || (w[1] = (S) => o.value = S),
        currentTime: a.value,
        "onUpdate:currentTime": w[2] || (w[2] = (S) => a.value = S),
        onChange: c
      }, null, 8, ["parent-ref", "current-start-time", "current-end-time", "selectStartTime", "selectEndTime", "currentTime"])) : it("", !0)
    ], 544));
  }
}), ge = /* @__PURE__ */ j(pe, [["__scopeId", "data-v-49cdb0b6"]]);
class nt {
  constructor() {
    this.collectionMap = /* @__PURE__ */ new Map(), this.collectionSet = /* @__PURE__ */ new Set();
  }
  get size() {
    return this.collectionSet.size;
  }
  add(t) {
    this.collectionMap.set(t.id, t), this.collectionSet.add(t);
  }
  remove(t) {
    this.collectionMap.delete(t.id), this.collectionSet.delete(t);
  }
  getById(t) {
    const e = this.collectionMap.get(t);
    if (e)
      return e;
  }
  has(t) {
    return this.collectionMap.has(t);
  }
  removeAll() {
    this.collectionMap.clear(), this.collectionSet.clear();
  }
  values() {
    return [...this.collectionSet];
  }
  render() {
    this.collectionSet.forEach((t) => {
      t.render();
    });
  }
}
class ht {
  constructor(t) {
    this.options = t, this.options.showStartTime = this.options.showStartTime || this.options.minTime, this.options.showEndTime = this.options.showEndTime || this.options.maxTime, this.calculateInterval();
  }
  // 甘特图宽度
  get width() {
    return this.options.container.width;
  }
  // 开始时
  get minTime() {
    return this.options.minTime;
  }
  // 结束时间
  get maxTime() {
    return this.options.maxTime;
  }
  // 当前时间标记的时
  get currentTime() {
    return this.options.currentTime;
  }
  // 甘特图高度
  get height() {
    return this.options.container.height;
  }
  // 1px所占时间段毫秒
  get interval() {
    return this.options._interval;
  }
  // 节点高度
  get rowHeight() {
    return this.options.rowHeight * window.devicePixelRatio;
  }
  // 节点间间距
  get rowGap() {
    return this.options.rowGap * window.devicePixelRatio;
  }
  // 任务名称文字大小
  get fontSize() {
    return this.options.fontSize * window.devicePixelRatio;
  }
  // 开始时间的X轴位置
  get startX() {
    return this.options.startX;
  }
  set startX(t) {
    this.options.startX = t;
  }
  // 当前第一个节点的Y轴位置同样也是Y轴滚动的位置
  get startY() {
    return this.options.startY;
  }
  set startY(t) {
    this.options.startY = t;
  }
  /**
   * 显示的结束时间和开始时间之间的间隔
   */
  get distance() {
    return this.showEndTime - this.showStartTime;
  }
  // 展示区域的开始时
  get showStartTime() {
    return this.options.showStartTime;
  }
  set showStartTime(t) {
    t <= this.minTime && (t = this.minTime), this.options.showStartTime = t;
  }
  // 展示区域的结束时
  get showEndTime() {
    return this.options.showEndTime;
  }
  set showEndTime(t) {
    t >= this.maxTime && (t = this.maxTime), this.options.showEndTime = t;
  }
  // 是否展示分割
  get showSplitLine() {
    return this.options.splitLine;
  }
  get mode() {
    return this.options.mode;
  }
  get flatMode() {
    return this.options.flatMode;
  }
  // 鼠标滚动轴的滚动步长
  get scrollStep() {
    return this.options.scrollStep;
  }
  // 当前最小时间到最大时>所占宽度
  get currentWidth() {
    return this.width * (this.maxTime - this.minTime) / (this.showEndTime - this.showStartTime);
  }
  // 节点名称格式化函数
  get rowFormatLabel() {
    return this.options.rowFormatLabel;
  }
  // 计算当前minTime所处的X轴坐标
  calcStartX() {
    this.startX = this.currentWidth * (this.minTime - this.showStartTime) / (this.maxTime - this.minTime);
  }
  calculateInterval() {
    this.options._interval = (this.showEndTime - this.showStartTime) / this.width;
  }
  get connectLine() {
    return typeof this.options.connectLine == "boolean" ? {
      show: this.options.connectLine,
      type: "bezier"
    } : this.options.connectLine;
  }
}
class ve {
  constructor(t, e) {
    this.x = 0, this.y = 0, this.width = 1, this.id = t.id, this.data = t, this.row = e, this.gantt = e.gantt, this.calcWidth(), this.calcY(), this.height = e.gantt.rowHeight - e.gantt.rowGap;
  }
  // 是否在窗口内，是否需要展开
  get isShow() {
    const { height: t } = this.gantt, e = this.y * window.devicePixelRatio;
    return !(e <= -this.row.rowHeight * window.devicePixelRatio || e >= t * window.devicePixelRatio);
  }
  calcPos() {
    this.calcX(), this.calcY(), this.calcWidth();
  }
  pointInPath(t, e) {
    return t >= this.x && t <= this.x + this.width && e >= this.y && e <= this.y + this.height;
  }
  // 计算X轴开始位置
  calcX() {
    const { startX: t, currentWidth: e, minTime: n, maxTime: s } = this.gantt;
    this.x = t + e * (this.data.startTime - n) / (s - n);
  }
  // 计算Y轴开始位置
  calcY() {
    this.y = (this.row.rowHeight + this.row.rowGap) * this.row.index + this.row.startY;
  }
  // 计算宽度
  calcWidth() {
    const { currentWidth: t, minTime: e, maxTime: n } = this.gantt;
    this.width = t * (this.data.endTime - this.data.startTime) / (n - e);
  }
}
class I extends ve {
  constructor(t, e, n) {
    super(t, e), this.color = "#18576a", this.selectedColor = "#79b4f1", this.onLineColor = "#000", this.id = t.id, this.data = t, this.type = n ?? "range", this.color = (t == null ? void 0 : t.color) ?? "#18576a";
  }
  // 当前节点所需展示的颜色
  get currentColor() {
    var n;
    const t = this.gantt.selectedRowCollection.has(this.id) || ((n = this.data) == null ? void 0 : n.flatId) && this.gantt.selectedRowCollection.has(this.data.flatId);
    return this.gantt.online.isOnlineById(this.id) ? this.onLineColor : t ? this.selectedColor : this.color;
  }
  rangeRender() {
    const t = this.row.gantt.ctx;
    t.beginPath(), t.fillStyle = this.currentColor, this.calcPos(), t.beginPath(), t.roundRect(this.x, this.y + this.row.rowGap / 2, this.width, this.row.rowHeight, 3), t.fill(), t.fillStyle = "#fff", t.font = `${this.gantt.fontSize}px sans-serif`, t.textBaseline = "middle";
    const e = this.gantt.rowFormatLabel(this.data);
    t.fillText(e, this.x + 5, this.y + this.row.rowHeight / 2 + this.row.rowGap / 2);
  }
  pointRender() {
    const t = this.row.gantt.ctx;
    this.calcPos(), t.beginPath(), t.fillStyle = "#fff", t.font = `${this.gantt.fontSize}px sans-serif`, t.arc(this.x, this.y + this.row.rowHeight / 2, 3, 0, 2 * Math.PI), t.fill(), t.closePath();
  }
  rangePick(t, e) {
    return t >= this.x && t <= this.x + this.width && e >= this.y && e <= this.y + this.row.rowHeight;
  }
  pick(t, e) {
    if (this.type === "range")
      return this.rangePick(t, e);
  }
  render() {
    if (this.calcPos(), !!this.isShow) {
      if (this.type === "range") {
        this.rangeRender();
        return;
      }
      this.pointRender();
    }
  }
}
function Dt(r) {
  return function(t) {
    return t == r;
  };
}
const we = Dt("flat"), Te = Dt("both");
class xe {
  constructor(t, e) {
    this.ctx = t, this.row = e, this.id = this.row.id + "splintLine", this.x = 0, this.y = this.row.index * (this.row.rowHeight + this.row.rowGap) + this.row.rowHeight + this.row.rowGap + this.row.rowGap / 2, this.width = this.row.width, this.height = 0;
  }
  render() {
    const t = this.ctx;
    t.beginPath();
    const e = this.row.index * (this.row.rowHeight + this.row.rowGap) + this.row.rowHeight + this.row.rowGap + this.row.rowGap / 2;
    t.lineWidth = 1, t.moveTo(0, e), t.lineTo(this.row.width, e), t.fillStyle = "#000", t.stroke(), t.closePath();
  }
}
class ye extends ht {
  constructor(t, e) {
    super(e.options), this.graphicCollection = new nt(), this.data = t, this.id = t.id, this.gantt = e, this.index = e.rowCollection.size, this.gantt.rowCollection.add(this), this.setData(t), this.x = 0, this.y = 0, this.showSplitLine && (this.splitLineGraphic = new xe(this.gantt.ctx, this), this.gantt.graphicCollection.add(this.splitLineGraphic), this.graphicCollection.add(this.splitLineGraphic));
  }
  setData(t) {
    var e;
    if (Te(this.mode)) {
      this.gantt.graphicCollection.add(new I(t, this)), this.graphicCollection.add(new I(t, this)), (e = t.flatData) == null || e.forEach((n) => {
        this.gantt.graphicCollection.add(new I(n, this, "point")), this.graphicCollection.add(new I(n, this, "point"));
      });
      return;
    }
    if (we(this.mode) && t.flatData) {
      t.flatData.forEach((n) => {
        this.flatMode == "both" ? (this.gantt.graphicCollection.add(new I(n, this, "range")), this.graphicCollection.add(new I(n, this, "range")), this.gantt.graphicCollection.add(new I(n, this, "point")), this.graphicCollection.add(new I(n, this, "point"))) : (this.gantt.graphicCollection.add(new I(n, this, this.flatMode)), this.graphicCollection.add(new I(n, this, this.flatMode)));
      });
      return;
    }
    this.graphicCollection.add(new I(t, this)), this.gantt.graphicCollection.add(new I(t, this));
  }
  render() {
    var t;
    this.graphicCollection.render(), (t = this.splitLineGraphic) == null || t.render();
  }
}
class Se {
  constructor(t) {
    this.path = [];
    const { gantt: e, ctx: n, source: s, target: i, connectLine: o } = t;
    this.connectLine = o, this.gantt = e, this.ctx = n, this.source = s, this.target = i, this.x = s.x, this.y = s.y, this.width = s.width, this.height = s.height, this.name = "gantt-connect-line", this.id = (t == null ? void 0 : t.id) ?? Ut(), this.style = {
      fillStyle: "#62ADFD",
      // selectedFillStyle: '#79b4f1',
      selectedFillStyle: "#fff",
      lineWidth: 2
    };
  }
  get sourceStartX() {
    return this.source.x;
  }
  get sourceStartY() {
    return this.source.y;
  }
  get sourceStopX() {
    return this.source.type === "point" ? this.source.x : this.source.x + this.source.width;
  }
  get sourceStopY() {
    return this.source.type === "point" ? this.source.y : this.source.y + this.source.height / 2;
  }
  getTargetX(t) {
    return t.x;
  }
  getTargetY(t) {
    return t.type === "point" ? t.y : t.y + this.source.height / 2;
  }
  drawArrow(t, e, n = "fill") {
    t.save(), t.translate(this.getTargetX(e), this.getTargetY(e)), t.rotate(-(Math.PI / 180) * 45), t.beginPath(), n === "fill" ? (t.fillStyle = this.linColor, t.moveTo(0, 0), t.lineTo(0, -10), t.lineTo(-10, 0), t.fill()) : (t.strokeStyle = this.linColor, t.moveTo(-10, 0), t.lineTo(0, 0), t.lineTo(0, -10), t.stroke()), t.restore();
  }
  getCenterPoint(t, e) {
    return { x: (t.x + e.x) / 2, y: (t.y + e.y) / 2 };
  }
  bezierCurveRender(t) {
    const { ctx: e, stop: n, start: s } = t, i = this.getCenterPoint({ x: s.x, y: s.y }, { x: s.x + 80, y: s.y + 10 }), o = this.getCenterPoint({ x: n.x - 80, y: n.y - 5 }, { x: n.x, y: n.y });
    e.bezierCurveTo(i.x, i.y, o.x, o.y, n.x, n.y);
  }
  // 直线连线
  lineTo(t, e) {
    this.ctx.lineTo(t, e), this.path.push({ x: t, y: e });
  }
  lineRender(t) {
    const { start: e, stop: n, index: s } = t, i = e.x, o = e.y, a = n.x, c = n.y, f = 10 + 5 * s;
    this.lineTo(i + f, o), a - 2 > i ? this.lineTo(i + f, c) : (this.lineTo(i + f, o + this.source.height), this.lineTo(a - f, o + this.source.height), this.lineTo(a - f, c)), this.lineTo(a, c);
  }
  // 曲线的射线检测 -- 未实现
  bezierCurvePick(t, e) {
    return !1;
  }
  // 直线的射线检
  linePick(t, e) {
    const n = this.path.length - 1;
    for (let s = 0; s < n; s++) {
      const { x: i, y: o } = this.path[s], { x: a, y: c } = this.path[s + 1], f = this.style.lineWidth;
      if (i == a) {
        const l = Math.max(o, c), m = Math.min(o, c);
        if (t <= i + f && t >= i - f && e <= l + f && e >= m - f)
          return !0;
      }
      if (o == c) {
        const l = Math.max(i, a), m = Math.min(i, a);
        if (e <= o + f && e >= o - f && t <= l + f && t >= m - f)
          return !0;
      }
    }
    return !1;
  }
  pick(t, e) {
    return this.connectLine.type === "line" ? this.linePick(t, e) : this.bezierCurvePick(t, e);
  }
  get linColor() {
    return this.gantt.selectedConnectLineCollection.has(this.id) ? this.style.selectedFillStyle : this.style.fillStyle;
  }
  render() {
    this.path = [];
    const t = this.ctx, e = this.target, n = 1;
    t.lineJoin = "round", t.beginPath(), t.strokeStyle = this.linColor, t.lineWidth = this.style.lineWidth * window.devicePixelRatio;
    const s = this.sourceStopX, i = this.sourceStopY, o = this.getTargetX(e), a = this.getTargetY(e);
    t.moveTo(s, i), this.path.push({ x: s, y: i });
    const c = {
      ctx: this.ctx,
      index: n,
      start: { x: s, y: i },
      stop: { x: o, y: a }
    };
    this.connectLine.type === "bezier" ? this.bezierCurveRender(c) : this.lineRender(c), t.stroke(), t.closePath(), this.drawArrow(t, e, "fill");
  }
}
class Le extends ht {
  constructor(t) {
    super(t.options), this.scrollBarWidth = 7, this.scrollBarStartY = 0, this.scrollBarMinHeight = 30, this.isSelected = !1, this.graphic = t, this.ctx = t.ctx, this.style = {
      fillStyle: "#cbcbcb",
      selectedFillStyle: "#fff"
    };
  }
  get color() {
    return this.isSelected ? this.style.selectedFillStyle : this.style.fillStyle;
  }
  // 滚动条Y轴可移动最大位置
  get scrollBarMaxY() {
    return this.height - this.scrollBarHeight;
  }
  // 任务节点Y轴可移动的最大位置
  get maxY() {
    return this.totalHeight - this.height;
  }
  // 滚动条顶部的位置
  get scrollBarStartX() {
    return this.width - this.scrollBarWidth;
  }
  // 计算滚动条Y轴位置
  calcBarStartY() {
    let t = Math.abs(this.startY);
    t > this.maxY && (t = this.maxY), this.maxY < 0 && (t = 0), this.scrollBarStartY = t * this.scrollBarMaxY / this.maxY;
  }
  // 计算任务节点Y轴当前位置
  calcStartY() {
    const t = -(this.scrollBarStartY * this.maxY / this.scrollBarMaxY);
    this.startY = t;
  }
  // 滚动条底部的位置
  get scrollBarStopY() {
    return this.scrollBarStartY + this.scrollBarHeight;
  }
  get scrollBarStopX() {
    return this.width;
  }
  get length() {
    return this.graphic.rowCollection.size;
  }
  // 任务节点最大可移动高度
  get totalHeight() {
    return this.length * (this.rowHeight + this.rowGap);
  }
  // get height() {
  //   return (this.height / this.totalHeight) * this.height;
  // }
  // 滚动条当前高度
  get scrollBarHeight() {
    let t = this.height / this.totalHeight * this.height;
    return t = t >= this.scrollBarMinHeight ? t : this.scrollBarMinHeight, t;
  }
}
class Tt extends Le {
  constructor(t) {
    super(t), this.scrollEvent = [], this.registerDragEvent();
  }
  checkStartY() {
    Math.abs(this.startY) >= this.maxY && (this.startY = -this.maxY), this.startY > 0 && (this.startY = 0), this.calcBarStartY();
  }
  scrollTo(t) {
    if (!(this.scrollBarMaxY <= 0)) {
      if (t) {
        this.startY -= this.scrollStep, Math.abs(this.startY) >= this.maxY && (this.startY = -this.maxY), this.calcBarStartY();
        return;
      }
      this.startY += this.scrollStep, this.startY > 0 && (this.startY = 0), this.calcBarStartY();
    }
  }
  setScrollY(t) {
    t < 0 && (t = 0), t > this.scrollBarMaxY && (t = this.scrollBarMaxY), this.scrollBarStartY !== t && (this.scrollBarStartY = t, this.calcStartY());
  }
  scrollToByRowIndex(t) {
    if (this.scrollBarMaxY <= 0) return;
    const e = t * this.height / this.graphic.rowCollection.size;
    this.setScrollY(e);
  }
  onScroll(t) {
    this.scrollEvent.push(t);
  }
  emitScroll() {
    const t = this.height - this.scrollBarHeight, e = this.startY / t;
    this.scrollEvent.forEach((n) => {
      n(this.startY, e);
    });
  }
  pick(t, e) {
    return t *= window.devicePixelRatio, e *= window.devicePixelRatio, t <= this.scrollBarStopX && t >= this.scrollBarStartX && e >= this.scrollBarStartY && e <= this.scrollBarStopY;
  }
  // 注册拖动滚动条事件
  registerDragEvent() {
    const t = this.graphic.canvas;
    let e = 0, n = 0, s = !1;
    t.addEventListener("mousedown", (a) => {
      this.pick(a.offsetX, a.offsetY) && (this.scrollBarMaxY <= 0 || (n = this.scrollBarStartY, e = a.clientY, s = !0));
    });
    const i = (a) => {
      if (this.pick(a.offsetX, a.offsetY) ? (this.isSelected = !0, this.render()) : !s && this.isSelected && (this.isSelected = !1, this.render()), !s) return;
      const c = a.clientY - e;
      this.setScrollY(n + c * window.devicePixelRatio), this.graphic.render();
    }, o = (a) => {
      s = !1;
    };
    document.addEventListener("mousemove", i), document.addEventListener("mouseup", o);
  }
  // 缩放时，先计算滚动页面高度，再计算滚动条高度
  resize() {
    this.calcStartY(), this.checkStartY();
  }
  render() {
    const t = this.ctx;
    t.fillStyle = this.color, t.fillRect(this.scrollBarStartX, this.scrollBarStartY, this.width, this.scrollBarHeight), this.emitScroll();
  }
}
class Ce extends ht {
  constructor(t) {
    super(t.options), this.lineWidth = 4, this.left = 0, this.graphic = t, this.calcLeft();
  }
  calcLeft() {
    this.left = this.startX + this.currentWidth * (this.currentTime - this.minTime) / (this.maxTime - this.minTime);
  }
  get lineStartX() {
    return this.left - this.lineWidth / 2;
  }
  get lineStopX() {
    return this.left + this.lineWidth / 2;
  }
  clear() {
    const t = this.graphic.ctx, e = this.lineWidth / 2;
    t.clearRect(this.left - e, 0, this.lineWidth, this.height);
  }
  render() {
    const t = this.graphic.ctx, e = this.lineWidth / 2;
    this.calcLeft(), t.fillStyle = "red", t.fillRect(this.left - e, 0, this.lineWidth, this.height);
  }
}
class be {
  constructor(t) {
    this.onlineRowList = [], this.eventList = [], this.gantt = t, this.canvas = t.canvas, this.registerEvent();
  }
  //   注册事件
  registerEvent() {
    let t = !1;
    document.addEventListener("keydown", (e) => {
      (e.key === "A" || e.key === "a") && (t = !0);
    }), document.addEventListener("keyup", (e) => {
      t = !1;
    }), this.canvas.addEventListener("click", (e) => {
    });
  }
  push(t) {
    if (this.isOnlineById(t.id)) {
      this.onlineRowList = this.onlineRowList.filter((e) => e.id !== t.id), this.gantt.render();
      return;
    }
    if (this.onlineRowList.length == 0) {
      this.onlineRowList.push(t), this.gantt.render();
      return;
    }
    this.onlineRowList.push(t), this.emitCreateEdge(), this.gantt.render();
  }
  //   注册创建连线的回
  onCreateEdge(t) {
    this.eventList.push(t);
  }
  //   创建连线的回
  emitCreateEdge() {
    this.eventList.forEach((t) => t(this.onlineRowList)), this.clear();
  }
  isOnlineById(t) {
    return this.onlineRowList.some((e) => e.id === t);
  }
  clear() {
    this.onlineRowList = [];
  }
}
const ke = {
  rowHeight: 30,
  rowGap: 6,
  fontSize: 16,
  splitLine: !1,
  connectLine: !0,
  startX: 0,
  startY: 0,
  mode: "default",
  scrollStep: 10
};
class Ee extends ht {
  //当前时间标线
  constructor(t) {
    const { container: e } = t;
    super(Object.assign({}, ke, t)), this.graphicCollection = new nt(), this.rowCollection = new nt(), this.connectLineCollection = new nt(), this.selectedRowCollection = new nt(), this.selectedConnectLineCollection = new nt(), this.canvas = e, this.ctx = this.canvas.getContext("2d"), this.scrollBar = new Tt(this), this.currentTimeLine = new Ce(this), this.online = new be(this);
  }
  setData(t) {
    const e = /* @__PURE__ */ new Map();
    this.graphicCollection.removeAll(), this.rowCollection.removeAll(), t.forEach((n) => {
      var s;
      this.connectLine.show && ((s = n.target) != null && s.length) && e.set(n.id, n.target), this.addData(n);
    }), this.connectLine.show && (this.connectLineCollection.removeAll(), Array.from(e.entries()).forEach(([n, s]) => {
      const i = this.graphicCollection.getById(n);
      i && s.forEach((o) => {
        const a = this.graphicCollection.getById(o);
        this.connectLineCollection.add(
          new Se({
            gantt: this,
            ctx: this.ctx,
            source: i,
            connectLine: this.connectLine,
            target: a
          })
        );
      });
    })), this.scrollBar || (this.scrollBar = new Tt(this)), this.scrollBar.calcBarStartY(), this.scrollBar.checkStartY(), this.render();
  }
  zoom(t, e) {
    this.showStartTime = t, this.showEndTime = e, this.calcStartX(), this.calculateInterval(), this.currentTimeLine.calcLeft(), this.render();
  }
  horizonScroll(t) {
    const e = (this.showEndTime - this.showStartTime) / 100;
    if (t) {
      if (this.showEndTime >= this.maxTime) return;
      this.showStartTime += e, this.showEndTime += e, this.calcStartX(), this.calculateInterval(), this.currentTimeLine.calcLeft(), this.render();
      return;
    }
    this.showStartTime <= this.minTime || (this.showStartTime -= e, this.showEndTime -= e, this.calcStartX(), this.calculateInterval(), this.currentTimeLine.calcLeft(), this.render());
  }
  verticalScroll(t) {
    this.scrollBar.scrollTo(t), this.render();
  }
  addData(t) {
    if (this.graphicCollection.has(t.id)) {
      console.warn(`${t.id} 已经存在`);
      return;
    }
    this.rowCollection.add(new ye(t, this));
  }
  pickNode(t, e) {
    t *= window.devicePixelRatio, e *= window.devicePixelRatio;
    const s = this.graphicCollection.values().filter((i) => i.pick(t, e)).map((i) => i.row);
    return [...new Set(s)];
  }
  pickEdge(t, e) {
    t *= window.devicePixelRatio, e *= window.devicePixelRatio;
    const s = this.connectLineCollection.values().filter((i) => i.pick(t, e));
    return [...new Set(s)];
  }
  setSelectedtRow(t) {
    this.selectedRowCollection.removeAll(), t.forEach((e) => {
      this.selectedRowCollection.add(e);
    }), this.render();
  }
  setSelectedtRowByIdList(t) {
    const e = this.rowCollection.values().filter((n) => t.includes(n.id));
    this.setSelectedtRow(e);
  }
  addSelectedRowById(t) {
    const e = this.rowCollection.values().find((n) => n.id == t);
    e && this.selectedRowCollection.add(e);
  }
  setSelectedConnectLine(t) {
    this.clearSelectedConnectLine(), this.selectedConnectLineCollection.add(t);
  }
  clearSelectedConnectLine() {
    this.selectedConnectLineCollection.removeAll();
  }
  setCurrentTime(t) {
    this.options.currentTime = t, this.currentTimeLine.render();
  }
  clearRect() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
  render() {
    this.clearRect(), this.graphicCollection.render(), this.connectLine.show && this.connectLineCollection.render(), this.scrollBar.render(), this.currentTimeLine.render();
  }
}
function xt(r, t) {
  const { wheelEvent: e, mouseEnter: n } = t ?? {}, s = (a) => {
    a.preventDefault(), e == null || e(a);
  }, i = () => {
    $(r).removeEventListener("wheel", s), $(r).removeEventListener("mouseleave", i);
  }, o = (a) => {
    n == null || n(a), $(r).addEventListener("wheel", s), $(r).addEventListener("mouseleave", i);
  };
  ot(() => {
    $(r).addEventListener("mouseenter", o);
  }), Nt(() => {
    $(r).removeEventListener("mouseenter", o);
  });
}
const Re = (r, t) => {
  let e = !1;
  const { keyDownAndClick: n } = t;
  ct(document, "keydown", (s) => {
    n.keys.includes(s.key) && (e = !0);
  }), ct(document, "keyup", (s) => {
    e = !1;
  }), ct(r, "click", (s) => {
    var i;
    if (e) return n.click(s);
    (i = t.clickEvent) == null || i.call(t, s);
  });
}, Ye = () => {
  const r = k(), t = k(), e = k(!1), n = k();
  return {
    targetRef: r,
    tooltipRef: t,
    visible: e,
    currentTask: n,
    handleMouseover: (o, a) => {
      r.value = o.currentTarget, n.value = a, e.value = !0;
    },
    handleMouseout: (o) => {
      e.value = !1;
    }
  };
}, Me = ["onClick", "onDblclick", "onMouseover"], Be = { class: "pre" }, De = /* @__PURE__ */ O({
  name: "GanttLefTree",
  __name: "gantt-lef-tree",
  props: /* @__PURE__ */ U({
    height: {
      type: Number,
      default: 100
    },
    gap: {
      type: Number,
      default: 10
    },
    rowTextFormat: {
      type: Function,
      default: (r) => r.label
    },
    showList: {
      type: Array,
      default: () => []
    },
    dataList: {
      type: Array,
      default: () => []
    }
  }, {
    excludeList: {
      default: () => /* @__PURE__ */ new Set()
    },
    excludeListModifiers: {},
    selectedRowList: {
      default: () => []
    },
    selectedRowListModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["node-dbclick"], ["update:excludeList", "update:selectedRowList"]),
  setup(r, { emit: t }) {
    const e = t, n = r, s = A(r, "excludeList"), i = A(r, "selectedRowList"), o = X(() => i.value.map((y) => y.id)), { targetRef: a, tooltipRef: c, visible: f, currentTask: l, handleMouseover: m, handleMouseout: h } = Ye(), v = k(), w = X(() => n.height + n.gap), S = (y) => {
      s.value.has(y.id) ? s.value.delete(y.id) : s.value.add(y.id);
    }, d = (y) => {
      i.value = [y];
    }, x = (y) => {
      e("node-dbclick", y);
    }, M = (y) => o.value.includes(y.id);
    return (y, E) => {
      const B = rt("c-icon"), T = rt("el-tooltip");
      return Y(), D(W, null, [
        L("div", {
          class: "gantt-lef-tree",
          ref_key: "ganttTreeRef",
          ref: v
        }, [
          (Y(!0), D(W, null, Z(r.showList, (C) => {
            var P;
            return Y(), D("div", {
              class: "gantt-lef-tree-item",
              key: C.id,
              style: z({
                top: `${C.top}px`,
                paddingLeft: `calc(${C.level - 1}em)`,
                height: w.value + "px",
                backgroundColor: M(C) ? "#79b4f1" : ""
              }),
              onClick: (u) => d(C),
              onDblclick: (u) => x(C),
              onMouseover: (u) => p(m)(u, C),
              onMouseout: E[0] || (E[0] = //@ts-ignore
              (...u) => p(h) && p(h)(...u))
            }, [
              L("div", Be, [
                (P = C == null ? void 0 : C.children) != null && P.length ? (Y(), Q(B, {
                  key: 0,
                  name: "right-fill",
                  color: "#fff",
                  class: F({ "pre-icon": !s.value.has(C.id) }),
                  onClick: tt((u) => S(C), ["stop"])
                }, null, 8, ["class", "onClick"])) : it("", !0)
              ]),
              L("span", null, J(r.rowTextFormat(C)), 1)
            ], 44, Me);
          }), 128))
        ], 512),
        q(T, {
          placement: "top",
          ref_key: "tooltipRef",
          ref: c,
          visible: p(f),
          "virtual-ref": p(a),
          "virtual-triggering": ""
        }, {
          content: K(() => [
            L("span", null, J(r.rowTextFormat(p(l))), 1)
          ]),
          _: 1
        }, 8, ["visible", "virtual-ref"])
      ], 64);
    };
  }
}), _e = /* @__PURE__ */ j(De, [["__scopeId", "data-v-b387f931"]]), Pe = (r, t) => (V(
  () => t.connectLine,
  (e) => {
    const n = $(r);
    n.options.connectLine = e, n.render();
  }
), {}), $e = ["onClick"], Fe = /* @__PURE__ */ O({
  name: "SearchModal",
  __name: "search-modal",
  props: /* @__PURE__ */ U({
    data: {
      type: Object,
      default: () => []
    }
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["change"], ["update:modelValue"]),
  setup(r, { emit: t }) {
    const e = r, n = t, s = A(r, "modelValue"), i = k(), o = k(), a = k(""), c = k(0), f = X(() => mt(e.data)), l = X(() => {
      let h = f.value;
      return a.value && (h = h.filter((v) => v.label.includes(a.value))), c.value = 0, h;
    }), m = () => {
      const h = l.value[c.value];
      h && n("change", h);
    };
    return zt(i, (h) => {
      h.stopPropagation(), s.value = !1;
    }), ct(document, "keydown", (h) => {
      if (!s.value) return;
      const v = $(o);
      if (h.key == "ArrowDown") {
        if (h.preventDefault(), c.value >= l.value.length - 1) return;
        c.value++, v.scrollTop = 30 * c.value;
      }
      if (h.key == "ArrowUp") {
        if (h.preventDefault(), c.value == 0) return;
        c.value--, v.scrollTop = 30 * c.value;
      }
      h.key == "Enter" && (h.preventDefault(), m());
    }), (h, v) => {
      const w = rt("el-input");
      return s.value ? (Y(), Q(Xt, {
        key: 0,
        to: "body"
      }, [
        L("div", {
          class: "search-mask",
          ref_key: "boxRef",
          ref: i
        }, [
          q(w, {
            class: "search-input",
            modelValue: a.value,
            "onUpdate:modelValue": v[0] || (v[0] = (S) => a.value = S),
            placeholder: "请输入名称",
            onKeydown: It(m, ["enter"])
          }, null, 8, ["modelValue"]),
          L("div", {
            class: "search-list",
            ref_key: "searchListRef",
            ref: o
          }, [
            (Y(!0), D(W, null, Z(l.value, (S, d) => (Y(), D("div", {
              class: F(["search-item", { "search-item-active": d === c.value }]),
              key: S.id,
              onClick: (x) => c.value = d,
              onDblclick: m
            }, J(S.label), 43, $e))), 128))
          ], 512)
        ], 512)
      ])) : it("", !0);
    };
  }
}), Ge = /* @__PURE__ */ j(Fe, [["__scopeId", "data-v-687b4c0c"]]), Ne = /* @__PURE__ */ O({
  name: "SearchButton",
  __name: "search-button",
  props: {
    data: {
      type: Object,
      default: () => []
    }
  },
  emits: ["change"],
  setup(r, { emit: t }) {
    const e = t, n = k(!1);
    return (s, i) => {
      const o = rt("c-button");
      return Y(), D(W, null, [
        q(o, {
          size: "small",
          onClick: i[0] || (i[0] = tt((a) => n.value = !0, ["prevent", "stop"]))
        }, {
          default: K(() => [...i[3] || (i[3] = [
            St("搜索", -1)
          ])]),
          _: 1
        }),
        n.value ? (Y(), Q(Ge, {
          key: 0,
          modelValue: n.value,
          "onUpdate:modelValue": i[1] || (i[1] = (a) => n.value = a),
          data: r.data,
          onChange: i[2] || (i[2] = (a) => e("change", a))
        }, null, 8, ["modelValue", "data"])) : it("", !0)
      ], 64);
    };
  }
}), Xe = { class: "c-gantt2" }, Ie = { class: "c-gantt2__left" }, We = { class: "c-gantt2-left__head" }, He = { class: "c-gantt2__right c-gantt2-right" }, ze = { class: "c-gantt2-right__timeline" }, Ae = { class: "c-gantt2-right__content" }, Ue = /* @__PURE__ */ O({
  name: "CGanttContent",
  __name: "gantt",
  props: /* @__PURE__ */ U({
    // 任务树形数据
    data: {
      type: Object,
      default: () => []
    },
    // 甘特图任务节点高度
    rowHeight: {
      type: Number,
      default: 24
    },
    // 甘特图任务节点间距
    rowGap: {
      type: Number,
      default: 6
    },
    mode: {
      type: String,
      default: "default"
    },
    flatMode: {
      type: String,
      default: "range"
    },
    splitLine: {
      type: Boolean,
      default: !1
    },
    // 时间轴开始时
    minTime: {
      type: Number
    },
    // 时间轴结束时
    maxTime: {
      type: Number
    },
    // 左侧树任务名称格式化
    leftRowTextFormat: {
      type: Function,
      default: (r) => r.label
    },
    // 甘特图任务名称格式化
    taskTextFormat: {
      type: Function,
      default: (r) => r.label
    },
    // 是否显示连线
    connectLine: {
      type: Boolean,
      default: !0
    }
    // // 关键
    // showKeyframe: {
    //   type: Boolean,
    //   default: false
    // },
    // keyframes: {
    //   type: Object,
    //   default: () => {
    //     return [];
    //   }
    // },
  }, {
    currentTime: {},
    currentTimeModifiers: {}
  }),
  emits: /* @__PURE__ */ U(["node-click", "node-dbclick"], ["update:currentTime"]),
  setup(r, { expose: t, emit: e }) {
    ut((u) => ({
      bf887fa0: i.rowHeight,
      v28723726: i.rowGap
    }));
    const n = e, s = (u) => {
      n("node-dbclick", u);
    }, i = r, o = A(r, "currentTime"), a = k(i.minTime), c = k(i.maxTime), f = k(), l = k(), m = k(), h = Wt(), v = k(), w = k(/* @__PURE__ */ new Set()), S = X(() => {
      const u = JSON.parse(JSON.stringify(i.data));
      return mt(u, [...w.value]);
    });
    V(
      () => S.value,
      async () => {
        $(h).setData(S.value);
      },
      { deep: !0 }
    );
    const d = k([]);
    V(
      () => d.value,
      (u) => {
        $(h).setSelectedtRowByIdList(
          u.map((b) => b.flatId ? b.flatId : b.id)
        ), n("node-click", d.value);
      }
    ), k([]);
    const x = {
      wheelEvent: (u) => {
        u.preventDefault();
        const g = $(h);
        let b = (g.maxTime - g.minTime) / 100;
        if (u.deltaY < 0 && (b = -b), u.shiftKey) {
          g.horizonScroll(u.deltaY > 0), f.value.setShowTime({
            showStartTime: g.showStartTime,
            showEndTime: g.showEndTime
          });
          return;
        }
        if (u.ctrlKey) {
          let R = g.showStartTime += b, _ = g.showEndTime -= b;
          if (R > _) {
            const H = g.showStartTime + (g.showEndTime - g.showStartTime) / 2;
            R = H, _ = H;
          }
          g.zoom(R, _), f.value.setShowTime({
            showStartTime: g.showStartTime,
            showEndTime: g.showEndTime
          });
          return;
        }
        if (u.altKey) {
          o.value += b;
          return;
        }
        g.verticalScroll(u.deltaY > 0);
      }
    };
    xt(l, x), xt(m, x);
    const M = ({ showStartTime: u, showEndTime: g, currentTime: b }) => {
      const R = $(h);
      R && (R.setCurrentTime(b), R.zoom(u, g));
    }, y = k([]), E = (u, g) => {
      const R = $(h).graphicCollection.values().filter((G) => G.isShow).map((G) => ({
        ...G.data,
        top: G.y / window.devicePixelRatio
      })), _ = [], H = [];
      R.forEach((G) => {
        if (!G.flatId) {
          H.push(G);
          return;
        }
        if (!_.includes(G.flatId)) {
          _.push(G.flatId);
          const { current: gt } = Et(S.value, (_t) => _t.id == G.flatId);
          gt && H.push({ ...gt, top: G.top });
        }
      }), y.value = H;
    }, B = (u) => {
      const g = $(h);
      Ot(i.data, u.id).map((R) => R.id).forEach((R) => {
        w.value.has(R) && w.value.delete(R);
      }), d.value = [u], setTimeout(() => {
        const R = g.graphicCollection.getById(u.id);
        R && (g.scrollBar.scrollToByRowIndex(R.row.index), g.render());
      });
    };
    t({
      scrollTo: B
    }), Re(l, {
      clickEvent: (u) => {
        const g = $(h), b = g.pickEdge(u.offsetX, u.offsetY);
        if (b.length) {
          const _ = b[b.length - 1], { source: H, target: G } = _;
          g.setSelectedConnectLine(_), d.value = [H.data, G.data];
          return;
        }
        g.clearSelectedConnectLine();
        const R = g.pickNode(u.offsetX, u.offsetY);
        d.value = R.map((_) => _.data);
      },
      keyDownAndClick: {
        keys: ["A", "a"],
        click: (u) => {
          const g = $(h), R = g.pickNode(u.offsetX, u.offsetY)[0];
          R && g.online.push(R);
        }
      }
    });
    const P = (u) => {
      var H;
      const g = $(h), b = u[0], R = u[1], _ = S.value.find((G) => G.id === b.id);
      !_ || (H = _ == null ? void 0 : _.target) != null && H.includes(R.id) || (_.target || (_.target = []), _.target.push(R.id), g.setData(S.value));
    };
    return At(l, () => {
      const u = $(l), g = $(h);
      u.width = u.offsetWidth * window.devicePixelRatio, u.height = u.offsetHeight * window.devicePixelRatio, g.scrollBar.resize(), g.render();
    }), Pe(h, i), ot(() => {
      const u = $(l), g = u.parentNode;
      u.width = g.clientWidth, u.height = g.clientHeight;
      const b = l.value.getContext("2d"), R = new Ee({
        container: u,
        minTime: i.minTime ?? 0,
        maxTime: i.maxTime ?? 0,
        currentTime: i.minTime ?? 0,
        // width: 600,
        // height: 500,
        startX: 0,
        mode: i.mode,
        flatMode: i.flatMode,
        rowHeight: 24,
        rowGap: 6,
        rowFormatLabel: i.taskTextFormat,
        fontSize: 16,
        connectLine: {
          show: i.connectLine,
          type: "line"
        }
      });
      R.setData(S.value), R.scrollBar.onScroll(E), R.online.onCreateEdge(P), h.value = R, v.value = b;
    }), (u, g) => (Y(), D("div", Xe, [
      L("div", Ie, [
        L("div", We, [
          N(u.$slots, "left-head", {}, () => [
            q(Ne, {
              data: r.data,
              onChange: B
            }, null, 8, ["data"])
          ], !0)
        ]),
        L("div", {
          class: "c-gantt2-left__content",
          ref_key: "leftTreeRef",
          ref: m
        }, [
          q(_e, {
            "exclude-list": w.value,
            "onUpdate:excludeList": g[0] || (g[0] = (b) => w.value = b),
            "selected-row-list": d.value,
            "onUpdate:selectedRowList": g[1] || (g[1] = (b) => d.value = b),
            height: i.rowHeight,
            gap: i.rowGap,
            "row-text-format": r.leftRowTextFormat,
            "show-list": y.value,
            "data-list": S.value,
            onNodeDbclick: s
          }, null, 8, ["exclude-list", "selected-row-list", "height", "gap", "row-text-format", "show-list", "data-list"])
        ], 512)
      ]),
      L("div", He, [
        L("div", ze, [
          N(u.$slots, "timeline", {}, () => [
            q(ge, {
              "min-time": r.minTime,
              "max-time": r.maxTime,
              currentTime: o.value,
              "onUpdate:currentTime": g[2] || (g[2] = (b) => o.value = b),
              showStartTime: a.value,
              "onUpdate:showStartTime": g[3] || (g[3] = (b) => a.value = b),
              showEndTime: c.value,
              "onUpdate:showEndTime": g[4] || (g[4] = (b) => c.value = b),
              onChange: M,
              ref_key: "timeRef",
              ref: f,
              onWheel: tt(x.wheelEvent, ["prevent"])
            }, null, 8, ["min-time", "max-time", "currentTime", "showStartTime", "showEndTime", "onWheel"])
          ], !0),
          N(u.$slots, "keyframe", {}, void 0, !0)
        ]),
        L("div", Ae, [
          L("canvas", {
            ref_key: "canvasRef",
            ref: l,
            width: "100%",
            height: "100%"
          }, null, 512)
        ])
      ])
    ]));
  }
}), Oe = /* @__PURE__ */ j(Ue, [["__scopeId", "data-v-12458e5c"]]), Ze = kt(le), Qe = kt(Oe);
export {
  Ze as CGantt,
  Qe as CGanttContent
};
