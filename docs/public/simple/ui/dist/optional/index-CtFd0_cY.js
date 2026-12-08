import { defineComponent as x, computed as y, resolveComponent as f, openBlock as w, createElementBlock as G, normalizeStyle as Y, createVNode as p, createElementVNode as B, inject as ye, reactive as ee, watch as Q, createCommentVNode as W, ref as E, provide as we, renderSlot as Z, createBlock as V, useSlots as fe, withCtx as m, toDisplayString as X, mergeProps as be, createTextVNode as O, toRefs as ne, unref as q, nextTick as oe } from "vue";
import { _ as pe } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import ce from "moment";
import { ElMessage as ve } from "element-plus";
import { message as se } from "ant-design-vue";
import { w as _ } from "./with-install-DHeMuzV3.js";
const _e = ["title"], Ce = ["value"], xe = /* @__PURE__ */ x({
  name: "ColorPicker",
  __name: "color-picker",
  props: {
    modelValue: { default: "" },
    options: { default: () => [] },
    record: { default: void 0 },
    placeholder: { default: "颜色值" },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change", "input"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.exec(String(l.modelValue || "")) ? l.modelValue : "#000000");
    function u(o) {
      return o ? typeof o == "string" ? o : typeof o.toHexString == "function" ? o.toHexString() : String(o) : "";
    }
    function e(o) {
      const r = u(o && o.target ? o.target.value : o);
      a("update:modelValue", r), a("change", r), a("input", r);
    }
    function s(o) {
      const r = u(o && o.target ? o.target.value : o);
      a("update:modelValue", r), a("change", r), a("input", r);
    }
    return (o, r) => {
      const C = f("a-input");
      return w(), G("span", {
        class: "k-color-picker",
        style: Y(t.style)
      }, [
        p(C, {
          class: "k-color-picker-text",
          size: "small",
          value: t.modelValue,
          placeholder: t.placeholder,
          onChange: e
        }, null, 8, ["value", "placeholder"]),
        B("span", {
          class: "k-color-swatch",
          style: Y({ background: t.modelValue || "#fff" }),
          title: String(t.modelValue || "")
        }, [
          B("input", {
            type: "color",
            class: "k-color-input",
            value: n.value,
            onInput: s
          }, null, 40, Ce)
        ], 12, _e)
      ], 4);
    };
  }
}), ke = /* @__PURE__ */ pe(xe, [["__scopeId", "data-v-2bb191bb"]]), Se = {
  key: 0,
  viewBox: "0 0 1024 1024",
  width: "14",
  height: "14"
}, Re = /* @__PURE__ */ Object.assign({ name: "ColorCheckbox" }, {
  __name: "color-checkbox",
  props: {
    color: {
      type: String,
      required: !0
    },
    value: {
      type: [String, Number],
      required: !0
    },
    checked: {
      type: Boolean,
      required: !1,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = ye("groupContext", null), u = ee({
      sChecked: !!e()
    });
    function e() {
      return n ? n.multiple ? n.defaultValues.indexOf(l.value) > -1 : n.defaultValues[0] == l.value : l.checked;
    }
    n && n.options.push(u), Q(
      () => u.sChecked,
      (r) => {
        const C = {
          value: l.value,
          color: l.color,
          checked: r
        };
        a("change", C), n && n.handleChange(C);
      }
    );
    function s() {
      (n.multiple || !u.sChecked) && (l.disabled || (u.sChecked = !u.sChecked));
    }
    const o = y(() => u.sChecked);
    return (r, C) => (w(), G("div", {
      class: "theme-color",
      style: Y({ backgroundColor: t.color }),
      onClick: s
    }, [
      o.value ? (w(), G("svg", Se, [...C[0] || (C[0] = [
        B("path", {
          d: "M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474a32 32 0 0 0-25.1-12.2H112c-6.7 0-12.9 4.3-15.2 10.7-2.3 6.5-.9 13.9 3.8 19.2l205.3 276.9c7.8 10.5 19.7 16.4 32.2 16.4s24.4-5.9 32.2-16.4L912 224.1c4.6-5.3 6.1-12.7 3.8-19.2-2.3-6.4-8.5-10.9-15.2-10.7z",
          fill: "currentColor"
        }, null, -1)
      ])])) : W("", !0)
    ], 4));
  }
}), Ve = /* @__PURE__ */ pe(Re, [["__scopeId", "data-v-a1a23d9b"]]), Be = /* @__PURE__ */ Object.assign({ name: "ColorCheckboxGroup" }, {
  __name: "color-checkbox-group",
  props: {
    defaultValues: {
      type: Array,
      required: !1,
      default: () => []
    },
    multiple: {
      type: Boolean,
      required: !1,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = E([]), u = E([]), e = y(() => {
      let o = [];
      return u.value.forEach((r) => {
        r.sChecked && o.push(r.color);
      }), o;
    }), s = {
      multiple: l.multiple,
      defaultValues: l.defaultValues,
      options: u.value,
      handleChange(o) {
        o.checked ? l.multiple ? n.value.push(o.value) : (n.value = [o.value], s.options.forEach((r) => {
          r.value != o.value && (r.sChecked = !1);
        })) : n.value.indexOf(o.value) > -1 && (n.value = n.value.filter((r) => r != o.value));
      }
    };
    return we("groupContext", s), Q(
      n,
      (o) => {
        a("change", o, e.value);
      },
      { deep: !0 }
    ), (o, r) => (w(), G("div", null, [
      Z(o.$slots, "default"),
      r[0] || (r[0] = B("div", { style: { clear: "both" } }, null, -1))
    ]));
  }
}), Pe = /* @__PURE__ */ x({
  name: "YDate",
  __name: "date",
  props: {
    placeholder: { default: void 0 },
    modelValue: { default: void 0 },
    value: { default: void 0 },
    dateFormat: { default: "YYYY-MM-DD" },
    readOnly: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    showTime: { type: Boolean, default: !1 },
    type: { default: "date" }
  },
  emits: ["change", "update:modelValue", "ok"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = E(null), u = l.modelValue ?? l.value;
    u && (n.value = ce(u, l.dateFormat)), Q(
      () => l.modelValue,
      (o) => {
        o ? n.value = ce(o, l.dateFormat) : n.value = null;
      },
      { deep: !0, immediate: !0 }
    ), Q(
      () => l.value,
      (o) => {
        o !== void 0 && l.modelValue === void 0 && (o ? n.value = ce(o, l.dateFormat) : n.value = null);
      },
      { deep: !0, immediate: !0 }
    );
    function e(o, r) {
      a("change", r), a("update:modelValue", r);
    }
    function s(o) {
      a("ok", o._i);
    }
    return (o, r) => {
      const C = f("a-date-picker");
      return w(), V(C, {
        disabled: t.disabled || t.readOnly,
        placeholder: t.placeholder,
        onChange: e,
        modelValue: n.value,
        "onUpdate:modelValue": r[0] || (r[0] = (K) => n.value = K),
        showTime: t.showTime,
        format: t.dateFormat,
        onOk: s
      }, null, 8, ["disabled", "placeholder", "modelValue", "showTime", "format"]);
    };
  }
}), Ne = /* @__PURE__ */ x({
  name: "YEditor",
  __name: "editor",
  props: {
    modelValue: { default: "" },
    disabled: { type: Boolean, default: !1 },
    parentDisabled: { type: Boolean, default: !1 },
    placeholder: { default: "富文本（精简实现）" }
  },
  emits: ["update:modelValue", "change", "input"],
  setup(t, { emit: c }) {
    const l = c;
    function a(n) {
      const u = n && n.target ? n.target.value : n;
      l("update:modelValue", u), l("change", u), l("input", u);
    }
    return (n, u) => {
      const e = f("a-textarea");
      return w(), V(e, {
        value: t.modelValue,
        disabled: t.disabled || t.parentDisabled,
        placeholder: t.placeholder,
        autoSize: { minRows: 3, maxRows: 12 },
        onChange: a
      }, null, 8, ["value", "disabled", "placeholder"]);
    };
  }
});
function $e(t, c) {
  const l = (a, n) => Math.floor(Math.random() * (n - a + 1) + a);
  if (c === void 0) {
    const a = t, n = Array.from({ length: a }, (u, e) => e > 0 ? l(0, 9) : l(1, 9));
    return parseInt(n.join(""));
  }
  return l(t, c);
}
function Te(t, c) {
  let l = "";
  for (let a = 0; a < t; a++) {
    const n = $e(0, c.length - 1);
    l += c[n];
  }
  return l;
}
function $t() {
  return Te(32, "0123456789abcdef");
}
function Ie(t = "") {
  return t.split("").reduce((c, l) => {
    const a = l.charCodeAt(0);
    return a >= 0 && a <= 128 ? c + 1 : c + 2;
  }, 0);
}
function Ke(t = "", c) {
  let l = 0;
  return t.split("").reduce((a, n) => {
    const u = n.charCodeAt(0);
    return u >= 0 && u <= 128 ? l += 1 : l += 2, l <= c ? a + n : a;
  }, "");
}
const ze = { key: 1 }, Fe = /* @__PURE__ */ x({
  name: "YEllipsis",
  __name: "ellipsis",
  props: {
    prefixCls: { default: "ant-pro-ellipsis" },
    tooltip: { type: Boolean, default: !1 },
    length: {},
    lines: { default: 1 },
    fullWidthRecognition: { type: Boolean, default: !1 }
  },
  setup(t) {
    const c = t, l = fe(), a = y(() => (l.default ? l.default() : []).map((o) => o && o.text || "").join("")), n = y(() => Ie(a.value)), u = y(() => Ke(a.value, c.length) + (n.value > c.length ? "..." : "")), e = y(() => c.tooltip && n.value > c.length);
    return (s, o) => {
      const r = f("a-tooltip");
      return e.value ? (w(), V(r, {
        key: 0,
        title: a.value
      }, {
        default: m(() => [
          B("span", null, X(u.value), 1)
        ]),
        _: 1
      }, 8, ["title"])) : (w(), G("span", ze, X(u.value), 1));
    };
  }
}), ue = /* @__PURE__ */ x({
  name: "YModal",
  inheritAttrs: !1,
  __name: "modal",
  props: {
    title: { default: "" },
    visible: { type: Boolean, default: !1 },
    width: { default: 520 },
    confirmLoading: { type: Boolean, default: !1 },
    okText: { default: "确定" },
    cancelText: { default: "取消" },
    okClose: { type: Boolean, default: !0 }
  },
  emits: ["update:visible", "ok", "cancel"],
  setup(t, { emit: c }) {
    const l = t, a = c;
    function n(s) {
      a("update:visible", s);
    }
    function u() {
      a("ok"), l.okClose && a("update:visible", !1);
    }
    function e() {
      a("cancel"), a("update:visible", !1);
    }
    return (s, o) => {
      const r = f("a-modal");
      return w(), V(r, be({
        title: t.title,
        open: t.visible,
        width: t.width,
        "confirm-loading": t.confirmLoading,
        "mask-closable": !1,
        "ok-text": t.okText,
        "cancel-text": t.cancelText
      }, s.$attrs, {
        "onUpdate:visible": n,
        onOk: u,
        onCancel: e
      }), {
        default: m(() => [
          Z(s.$slots, "default")
        ]),
        _: 3
      }, 16, ["title", "open", "width", "confirm-loading", "ok-text", "cancel-text"]);
    };
  }
}), qe = {
  key: 0,
  class: "toolbar flex justify-between flex-wrap",
  style: { width: "100%" }
}, Oe = { class: "table-operator" }, Le = {
  key: 0,
  class: "table-page-search-wrapper"
}, De = { class: "flex justify-start flex-wrap" }, He = { class: "table-page-search-submitButtons flex" }, je = /* @__PURE__ */ x({
  name: "ToolBar",
  __name: "tool-bar",
  props: {
    collapse: { type: Boolean },
    isViewButtonShow: { type: Boolean },
    disa: { type: Boolean }
  },
  emits: ["search", "reset", "view"],
  setup(t, { expose: c, emit: l }) {
    const a = fe(), n = y(() => !!a.toolForm);
    return c({ hasToolForm: n }), (u, e) => {
      const s = f("a-button"), o = f("a-form");
      return t.collapse ? W("", !0) : (w(), G("div", qe, [
        B("div", Oe, [
          Z(u.$slots, "toolBtn")
        ]),
        n.value ? (w(), G("div", Le, [
          p(o, { layout: "inline" }, {
            default: m(() => [
              B("div", De, [
                Z(u.$slots, "toolForm"),
                B("div", He, [
                  p(s, {
                    class: "cu-btn-primary",
                    onClick: e[0] || (e[0] = (r) => u.$emit("search"))
                  }, {
                    default: m(() => [...e[2] || (e[2] = [
                      O("查询", -1)
                    ])]),
                    _: 1
                  }),
                  p(s, {
                    class: "cu-btn-filter",
                    onClick: e[1] || (e[1] = (r) => u.$emit("reset"))
                  }, {
                    default: m(() => [...e[3] || (e[3] = [
                      O("重置", -1)
                    ])]),
                    _: 1
                  })
                ])
              ])
            ]),
            _: 3
          })
        ])) : W("", !0)
      ]));
    };
  }
}), Ee = /* @__PURE__ */ x({
  name: "AreaLinkage",
  __name: "area-linkage",
  props: {
    modelValue: { default: void 0 },
    type: { default: "province" },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "请选择地区" },
    record: { default: void 0 },
    options: { default: () => [] },
    allowClear: { type: Boolean, default: !1 },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => (l.options && l.options.length ? l.options : []).map((s) => ({ value: s.value ?? s.id, label: s.label ?? s.name, children: s.children })));
    function u(e) {
      a("update:modelValue", e), a("change", e);
    }
    return (e, s) => {
      const o = f("a-cascader");
      return w(), V(o, {
        value: t.modelValue,
        options: n.value,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        style: Y(t.style),
        onChange: u
      }, null, 8, ["value", "options", "placeholder", "allowClear", "style"]);
    };
  }
}), Ye = /* @__PURE__ */ x({
  name: "SelectDepart",
  __name: "select-depart",
  props: {
    modelValue: { default: void 0 },
    multi: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "请选择部门" },
    record: { default: void 0 },
    options: { default: () => [] },
    allowClear: { type: Boolean, default: !1 },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => (l.options && l.options.length ? l.options : []).map((s) => ({ value: s.value ?? s.id, label: s.label ?? s.title })));
    function u(e) {
      a("update:modelValue", e), a("change", e);
    }
    return (e, s) => {
      const o = f("a-select");
      return w(), V(o, {
        mode: t.multi ? "multiple" : void 0,
        value: t.modelValue,
        options: n.value,
        disabled: t.disabled,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        style: Y(t.style),
        onChange: u
      }, null, 8, ["mode", "value", "options", "disabled", "placeholder", "allowClear", "style"]);
    };
  }
}), Me = /* @__PURE__ */ x({
  name: "SelectUserByDep",
  __name: "select-user-by-dep",
  props: {
    modelValue: { default: void 0 },
    multiple: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "请选择用户" },
    record: { default: void 0 },
    options: { default: () => [] },
    allowClear: { type: Boolean, default: !1 },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => (l.options && l.options.length ? l.options : []).map((s) => ({ value: s.value ?? s.id, label: s.label ?? s.name })));
    function u(e) {
      a("update:modelValue", e), a("change", e);
    }
    return (e, s) => {
      const o = f("a-select");
      return w(), V(o, {
        mode: t.multiple ? "multiple" : void 0,
        value: t.modelValue,
        options: n.value,
        disabled: t.disabled,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        style: Y(t.style),
        onChange: u
      }, null, 8, ["mode", "value", "options", "disabled", "placeholder", "allowClear", "style"]);
    };
  }
}), Ue = { class: "table-wrapper" }, Ae = { style: { "margin-right": "12px" } }, Ge = { style: { "font-weight": "600" } }, te = /* @__PURE__ */ x({
  name: "STable",
  __name: "s-table",
  props: {
    columns: {},
    data: {},
    rowKey: { type: [String, Function], default: "key" },
    showPagination: { type: [String, Boolean], default: "auto" },
    showSizeChanger: { type: Boolean, default: !0 },
    pageSizeOptions: { default: () => ["10", "20", "50", "100", "200"] },
    pageNum: { default: 1 },
    pageSize: { default: 20 },
    size: { default: "small" },
    bordered: { type: Boolean, default: !1 },
    scroll: { type: [Object, Boolean, null], default: null },
    rowSelection: { default: null },
    alert: { type: [Object, Boolean, null], default: null },
    showTotal: { type: Boolean, default: !0 }
  },
  emits: ["rowClick", "select", "change"],
  setup(t, { expose: c, emit: l }) {
    const a = t, n = l;
    function u(d, v) {
      return typeof d == "function" ? d(v) : v == null ? void 0 : v[d];
    }
    const e = ee({
      dataSource: [],
      loading: !1,
      selectedRowKeys: [],
      selectedRows: [],
      localPagination: {}
    }), { dataSource: s, loading: o, selectedRowKeys: r, selectedRows: C } = ne(e), K = y(() => {
      const d = a.alert;
      return typeof d == "object" && d !== null && d.show || d === !0;
    }), b = y(
      () => (a.columns || []).map((d) => ({ ...d }))
    );
    function N(d) {
      var v;
      return (v = d == null ? void 0 : d.scopedSlots) == null ? void 0 : v.customRender;
    }
    async function $(d, v, R) {
      e.loading = !0;
      let L = "";
      R != null && R.order && (L = R.order === "ascend" ? "asc" : "desc");
      const P = {
        pageNo: d && d.current || e.localPagination.current || a.pageNum,
        pageSize: d && d.pageSize || e.localPagination.pageSize || a.pageSize
      };
      R != null && R.field && (P.sort = R.field), L && (P.order = L);
      try {
        const U = await a.data(P), i = U && typeof U.then == "function" ? await U : U;
        i && (typeof i.rows > "u" && !i.totalCount ? e.dataSource = i : e.dataSource = i.rows || [], e.localPagination = {
          current: i.pageNo || 1,
          total: i.totalCount || 0,
          pageSize: i.pageSize || a.pageSize
        });
      } finally {
        e.loading = !1;
      }
    }
    function I(d = !1) {
      d && (e.localPagination = { ...e.localPagination, current: 1 }), $();
    }
    function D() {
      e.selectedRowKeys = [], e.selectedRows = [], a.rowSelection && typeof a.rowSelection.onChange == "function" && a.rowSelection.onChange([], []);
    }
    const H = y(() => {
      const d = a.rowSelection;
      return d ? {
        selectedRowKeys: e.selectedRowKeys,
        onChange: (v, R) => {
          e.selectedRowKeys = v, e.selectedRows = R, n("select", v, R), typeof d.onChange == "function" && d.onChange(v, R);
        }
      } : null;
    }), M = y(() => a.showPagination === !1 ? !1 : a.showPagination === "auto" && e.localPagination.total > 0 ? {
      ...e.localPagination,
      showSizeChanger: a.showSizeChanger,
      pageSizeOptions: a.pageSizeOptions,
      showTotal: (d) => a.showTotal ? `共 ${d} 条` : "",
      showQuickJumper: !0,
      hideOnSinglePage: !1
    } : e.localPagination);
    function k(d) {
      return {
        onClick: () => {
          n("rowClick", d, e.dataSource.indexOf(d), u(a.rowKey, d));
        }
      };
    }
    function h() {
      return "";
    }
    function S(d, v, R) {
      e.localPagination = { ...e.localPagination, ...d }, $(d, v, R);
    }
    function z(d, v) {
      e.selectedRowKeys = d, e.selectedRows = v;
    }
    return $(), c({ refresh: I, clearSelected: D, setSelected: z }), (d, v) => {
      const R = f("a-alert"), L = f("a-table");
      return w(), G("div", Ue, [
        K.value ? (w(), V(R, {
          key: 0,
          class: "ant-alert",
          type: "info",
          "show-icon": ""
        }, {
          message: m(() => [
            B("span", Ae, [
              v[0] || (v[0] = O("已选择: ", -1)),
              B("a", Ge, X(q(C).length), 1)
            ])
          ]),
          _: 1
        })) : W("", !0),
        p(L, {
          "data-source": q(s),
          columns: b.value,
          bordered: t.bordered,
          size: t.size,
          "row-key": t.rowKey,
          "row-selection": H.value,
          "custom-row": k,
          "row-class-name": h,
          pagination: M.value,
          loading: q(o),
          scroll: t.scroll,
          onChange: S
        }, {
          bodyCell: m(({ column: P, text: U, record: i, index: g }) => [
            N(P) ? Z(d.$slots, N(P), {
              record: i,
              text: U,
              index: g,
              column: P
            }, void 0, void 0, 0) : W("", !0)
          ]),
          _: 3
        }, 8, ["data-source", "columns", "bordered", "size", "row-key", "row-selection", "pagination", "loading", "scroll"])
      ]);
    };
  }
}), me = {};
function Xe(t) {
  me[t] || (me[t] = !0, ve.warning(`未配置请求服务，接口未真实调用：${t}`));
}
function ae(t, c, l, a) {
  return Xe(c), Promise.resolve(a);
}
function J(t, c) {
  return ae("post", t, c, void 0);
}
function Tt(t, c) {
  return ae("get", t, c, void 0);
}
const he = (t, c, l) => ae(t, c, l, []);
he.post = (t, c) => ae("post", t, c, []);
he.get = (t, c) => ae("get", t, c, []);
const Je = {
  ref: "table",
  class: "advanced-table"
}, Qe = /* @__PURE__ */ x({
  name: "DataGrid",
  __name: "data-grid",
  props: {
    url: { default: () => ({}) },
    columns: { default: () => [] },
    type: { default: "" },
    queryParam: { default: () => ({}) },
    rowKey: { type: [String, Function], default: "key" },
    size: { default: "small" },
    bordered: { type: Boolean, default: !1 },
    showPagination: { type: [String, Boolean], default: "auto" },
    showSizeChanger: { type: Boolean, default: !0 },
    pageSize: { default: 20 },
    scroll: { type: [Object, Boolean, null], default: null },
    showTotal: { type: Boolean, default: !0 },
    rowSelectionType: { default: "checkbox" },
    rownumbers: { type: Boolean, default: !1 }
  },
  emits: ["rowClick", "change", "reset"],
  setup(t, { expose: c, emit: l }) {
    const a = t, n = l, u = E(null), e = ee({
      rows: null,
      rowKeys: "",
      selectedRowKeys: [],
      selectedRows: [],
      queryParamObj: {}
    });
    Q(
      () => a.queryParam,
      (b) => {
        e.queryParamObj = b || {};
      },
      { immediate: !0, deep: !0 }
    );
    const s = y(() => ({
      columnWidth: 50,
      selectedRowKeys: e.selectedRowKeys,
      type: a.rowSelectionType,
      onChange: (b, N) => {
        e.selectedRowKeys = b, e.selectedRows = N;
      }
    })), o = async (b) => {
      const N = a.type ? a.type === "master" ? a.url.masterList : a.url.subList : a.url.getPageSet, $ = Object.assign({}, b, e.queryParamObj);
      return await J(N, $);
    };
    function r(b) {
      e.selectedRowKeys = [], e.selectedRows = [], e.rows = null, e.rowKeys = "", u.value && u.value.refresh(b);
    }
    function C(b, N, $) {
      e.rowKeys = b[a.rowKey], e.rows = b, n("rowClick", b, N, $);
    }
    function K() {
      return e.selectedRows;
    }
    return c({ refresh: r, getSelected: K }), (b, N) => (w(), G("div", Je, [
      p(te, {
        ref_key: "advanceTable",
        ref: u,
        columns: t.columns,
        data: o,
        size: t.size,
        bordered: t.bordered,
        "row-selection": s.value,
        "row-key": t.rowKey,
        "show-pagination": t.showPagination,
        "show-size-changer": t.showSizeChanger,
        "page-size": t.pageSize,
        scroll: t.scroll,
        "show-total": t.showTotal,
        onRowClick: C
      }, {
        bodyCell: m(({ column: $, text: I, record: D, index: H }) => [
          Z(b.$slots, $.key || $.dataIndex, {
            text: I,
            record: D,
            index: H
          })
        ]),
        _: 3
      }, 8, ["columns", "size", "bordered", "row-selection", "row-key", "show-pagination", "show-size-changer", "page-size", "scroll", "show-total"])
    ], 512));
  }
}), We = {
  class: "page-common-sub-box",
  style: { overflow: "auto" }
}, Ze = { class: "toolbar table-page-search-wrapper" }, et = { class: "table-page-search-submitButtons" }, tt = {
  class: "page-common-sub-box",
  ref: "box"
}, at = /* @__PURE__ */ x({
  name: "userPopup",
  __name: "user-popup",
  props: {
    visible: { type: Boolean, default: !1 },
    typeNum: { default: 0 },
    userList: { default: "" },
    hrUrl: { default: "/mdata/user/getPageSet" },
    userNameId: { default: "userNameId" },
    userName: { default: "userName" },
    typeForm: { type: Boolean, default: !1 }
  },
  emits: ["change", "close"],
  setup(t, { expose: c, emit: l }) {
    const a = t, n = l, u = E(null), e = ee({
      queryParam: {},
      columns: [],
      orgTree: [],
      selectedRowKeys: [],
      selectedRows: [],
      orgName: "",
      orgId: "",
      subHeight: 0
    }), { queryParam: s, columns: o, orgTree: r, selectedRowKeys: C, selectedRows: K, orgName: b, orgId: N, subHeight: $ } = ne(e), I = {
      getUserList: a.hrUrl,
      getOrgTree: "/mdata/organization/getListByLevelId?levelId=1",
      getTreeListByPid: "/mdata/organization/getListByPid"
    };
    e.columns = [
      { title: "#", align: "center", width: 50, key: "serial", scopedSlots: { customRender: "serial" }, fixed: "left" },
      { title: "员工姓名", align: "center", width: 300, dataIndex: a.userNameId, sorter: !0 },
      { title: "姓名", align: "center", dataIndex: a.userName },
      { title: "状态", align: "center", dataIndex: "status", key: "status", scopedSlots: { customRender: "status" }, sorter: !0 }
    ], Q(
      () => a.visible,
      (i) => {
        i && (a.userList ? (e.selectedRowKeys = a.userList.split(","), e.selectedRows = e.selectedRowKeys) : (e.selectedRowKeys = [], e.selectedRows = []));
      }
    );
    const D = y(() => ({
      selectedRowKeys: e.selectedRowKeys,
      type: a.typeNum === 1 ? "radio" : "checkbox",
      onChange: (i, g) => {
        e.selectedRowKeys = i, e.selectedRows = g;
      }
    })), H = y(() => ({ y: (e.subHeight ? e.subHeight : 500) - 80 })), M = async (i) => {
      const g = Object.assign({}, i, e.queryParam);
      return await J(I.getUserList, g);
    };
    function k(i) {
      return { 1: "男", 2: "女" }[i] || "";
    }
    function h(i) {
      return { 0: "禁用", 1: "启用" }[i] || "";
    }
    async function S() {
      const i = await J(I.getOrgTree);
      e.orgTree = (i || []).map((g, F) => ({
        title: g.text,
        label: g.text,
        index: F,
        key: g.id,
        levelId: g.levelId,
        id: g.id,
        isLeaf: g.state === "open"
      }));
    }
    function z(i) {
      return new Promise((g) => {
        if (i.dataRef.children) {
          g();
          return;
        }
        J(I.getTreeListByPid, { pid: i.dataRef.id }).then((F) => {
          const j = (F || []).map((T, le) => ({
            title: T.text,
            label: T.text,
            index: le,
            key: T.id,
            id: T.id,
            levelId: T.levelId,
            isLeaf: T.state === "open"
          }));
          i.dataRef.children = j, e.orgTree = [...e.orgTree], g();
        }).catch((F) => {
          g();
        });
      });
    }
    function d(i, g) {
      const F = g.node.dataRef;
      e.queryParam = {}, oe(() => {
        e.queryParam.pageNo = 1, a.userName && a.userName != "userName" ? e.queryParam.deptId = F.id : a.typeForm ? e.queryParam.orgId = F.id : e.queryParam.id = F.id, e.orgName = F.text, u.value && u.value.refresh();
      });
    }
    function v(i) {
      e.selectedRows = [i], e.selectedRowKeys = [i[a.userNameId]];
    }
    function R() {
      if (!e.selectedRows || e.selectedRows.length === 0)
        return se.warning("请选择一条数据"), !1;
      if (a.typeNum === 1)
        n("change", e.selectedRows[0]);
      else {
        const i = {};
        e.selectedRows.forEach((g, F) => {
          const j = F === 0 ? "" : ",";
          if (g.userNameId)
            i.userNameId = (i.userNameId || "") + j + g.userNameId, i.userName = (i.userName || "") + j + g.userName, i.orgName = (i.orgName || "") + j + g.orgName, i.orgId = (i.orgId || "") + j + g.orgId;
          else
            for (const T of ["employeeId", "employeeName", "sex", "department", "departmentId", "post", "postId", "entryDate"])
              g[T] !== void 0 && (i[T] = (i[T] || "") + j + g[T]);
        }), n("change", i);
      }
      n("close");
    }
    function L() {
      n("close");
    }
    function P() {
      u.value && u.value.refresh(!0);
    }
    function U() {
      const i = a.typeForm ? e.queryParam.orgId : e.queryParam.id;
      e.queryParam = {}, a.typeForm ? e.queryParam.orgId = i : e.queryParam.id = i, u.value && u.value.refresh();
    }
    return oe(() => {
      var i;
      e.subHeight = ((i = document.getElementsByClassName("page-common-sub-box")[1]) == null ? void 0 : i.clientHeight) || 0;
    }), S(), c({ searchForm: P, resetSearchForm: U, handleSubmit: R, handleCancel: L }), (i, g) => {
      const F = f("a-tree"), j = f("a-card"), T = f("a-col"), le = f("a-input"), re = f("a-form-item"), ie = f("a-button"), de = f("a-row"), ge = f("a-form");
      return w(), V(ue, {
        title: "用户信息",
        width: 1e3,
        visible: t.visible,
        wrapClassName: "t-popup-modal",
        onOk: R,
        onCancel: L,
        "cancel-text": "关闭"
      }, {
        default: m(() => [
          p(de, { gutter: 10 }, {
            default: m(() => [
              p(T, {
                md: 6,
                sm: 24
              }, {
                default: m(() => [
                  p(j, { bordered: !1 }, {
                    default: m(() => [
                      B("div", We, [
                        q(r).length ? (w(), V(F, {
                          key: 0,
                          showLine: "",
                          "load-data": z,
                          "tree-data": q(r),
                          onSelect: d,
                          "default-expand-all": ""
                        }, null, 8, ["tree-data"])) : W("", !0)
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              p(T, {
                md: 18,
                sm: 24
              }, {
                default: m(() => [
                  p(j, { bordered: !1 }, {
                    default: m(() => [
                      B("div", Ze, [
                        p(ge, { layout: "inline" }, {
                          default: m(() => [
                            p(de, {
                              gutter: 12,
                              justify: "start"
                            }, {
                              default: m(() => [
                                p(T, {
                                  md: 6,
                                  sm: 24
                                }, {
                                  default: m(() => [
                                    p(re, { label: "" }, {
                                      default: m(() => [
                                        p(le, {
                                          modelValue: q(s).userNameId,
                                          "onUpdate:modelValue": g[0] || (g[0] = (A) => q(s).userNameId = A),
                                          placeholder: "员工姓名"
                                        }, null, 8, ["modelValue"])
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                p(T, {
                                  md: 6,
                                  sm: 24
                                }, {
                                  default: m(() => [
                                    p(re, { label: "" }, {
                                      default: m(() => [
                                        p(le, {
                                          modelValue: q(s).userName,
                                          "onUpdate:modelValue": g[1] || (g[1] = (A) => q(s).userName = A),
                                          placeholder: "姓名"
                                        }, null, 8, ["modelValue"])
                                      ]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }),
                                p(T, {
                                  md: 6,
                                  sm: 24
                                }, {
                                  default: m(() => [
                                    B("span", et, [
                                      p(ie, {
                                        type: "primary",
                                        class: "cu-btn-primary",
                                        onClick: P
                                      }, {
                                        default: m(() => [...g[2] || (g[2] = [
                                          O("查询", -1)
                                        ])]),
                                        _: 1
                                      }),
                                      p(ie, {
                                        class: "cu-btn-filter",
                                        onClick: U
                                      }, {
                                        default: m(() => [...g[3] || (g[3] = [
                                          O("重置", -1)
                                        ])]),
                                        _: 1
                                      })
                                    ])
                                  ]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      B("div", tt, [
                        p(te, {
                          ref: "table",
                          columns: q(o),
                          bordered: "",
                          "row-key": "uuid",
                          data: M,
                          "page-size": 10,
                          "row-selection": D.value,
                          onRowClick: v,
                          scroll: H.value
                        }, {
                          serial: m(({ index: A }) => [
                            O(X(A + 1), 1)
                          ]),
                          sex: m(({ text: A }) => [
                            O(X(k(A)), 1)
                          ]),
                          status: m(({ text: A }) => [
                            O(X(h(A)), 1)
                          ]),
                          _: 1
                        }, 8, ["columns", "row-selection", "scroll"])
                      ], 512)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["visible"]);
    };
  }
}), lt = { class: "table-page-search-wrapper" }, ot = { class: "table-page-search-submitButtons" }, nt = {
  class: "page-common-sub-box",
  ref: "box"
}, st = /* @__PURE__ */ x({
  name: "rolePopup",
  __name: "role-popup",
  props: {
    visible: { type: Boolean, default: !1 },
    typeNum: { default: 0 },
    userList: { default: "" }
  },
  emits: ["change", "close"],
  setup(t, { expose: c, emit: l }) {
    const a = t, n = l, u = E(null), e = ee({
      queryParam: {},
      selectedRowKeys: [],
      selectedRows: [],
      subHeight: 0
    }), { queryParam: s, selectedRowKeys: o, selectedRows: r } = ne(e), C = [
      { title: "#", align: "center", width: 50, key: "serial", scopedSlots: { customRender: "serial" }, fixed: "left" },
      { title: "角色", align: "center", width: 300, dataIndex: "text" },
      { title: "状态", align: "center", dataIndex: "status", key: "status", scopedSlots: { customRender: "status" } }
    ], K = y(() => ({
      selectedRowKeys: e.selectedRowKeys,
      type: a.typeNum === 1 ? "radio" : "checkbox",
      onChange: (k, h) => {
        e.selectedRowKeys = k, e.selectedRows = h;
      }
    })), b = y(() => ({ y: (e.subHeight ? e.subHeight : 500) - 80 })), N = async (k) => {
      const h = Object.assign({}, k, e.queryParam);
      return J("/system/authGroup/getPageSetData", h);
    };
    function $(k) {
      e.selectedRows = [k], e.selectedRowKeys = [k.id];
    }
    function I() {
      if (!e.selectedRows || e.selectedRows.length === 0)
        return se.warning("请选择一条数据"), !1;
      if (a.typeNum === 1)
        n("change", e.selectedRows[0]);
      else {
        const k = { userNameId: "", userName: "", id: "", uuid: "" };
        e.selectedRows.forEach((h, S) => {
          const z = S === 0 ? "" : ",";
          k.userNameId += z + h.userNameId, k.uuid += z + h.uuid, k.userName += z + h.text, k.id += z + h.id;
        }), n("change", k);
      }
      n("close");
    }
    function D() {
      n("close");
    }
    function H() {
      u.value && u.value.refresh(!0);
    }
    function M() {
      e.queryParam = {}, u.value && u.value.refresh();
    }
    return oe(() => {
      var k;
      e.subHeight = ((k = document.getElementsByClassName("page-common-sub-box")[0]) == null ? void 0 : k.clientHeight) || 0;
    }), c({ searchForm: H, resetSearchForm: M, handleSubmit: I, handleCancel: D }), (k, h) => {
      const S = f("a-input"), z = f("a-form-item"), d = f("a-col"), v = f("a-button"), R = f("a-row"), L = f("a-form");
      return w(), V(ue, {
        title: "角色权限",
        width: 800,
        visible: t.visible,
        wrapClassName: "t-popup-modal",
        onOk: I,
        onCancel: D,
        "cancel-text": "关闭"
      }, {
        default: m(() => [
          B("div", lt, [
            p(L, { layout: "inline" }, {
              default: m(() => [
                p(R, {
                  gutter: 12,
                  justify: "end"
                }, {
                  default: m(() => [
                    p(d, {
                      md: 6,
                      sm: 24
                    }, {
                      default: m(() => [
                        p(z, { label: "" }, {
                          default: m(() => [
                            p(S, {
                              modelValue: q(s).roleName,
                              "onUpdate:modelValue": h[0] || (h[0] = (P) => q(s).roleName = P),
                              placeholder: "请输入角色名称"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    p(d, {
                      md: 6,
                      sm: 24
                    }, {
                      default: m(() => [
                        B("span", ot, [
                          p(v, {
                            type: "primary",
                            class: "cu-btn-primary",
                            onClick: H
                          }, {
                            default: m(() => [...h[1] || (h[1] = [
                              O("查询", -1)
                            ])]),
                            _: 1
                          }),
                          p(v, {
                            class: "cu-btn-filter",
                            onClick: M
                          }, {
                            default: m(() => [...h[2] || (h[2] = [
                              O("重置", -1)
                            ])]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          B("div", nt, [
            p(te, {
              ref: "table",
              columns: C,
              bordered: "",
              "row-key": "uuid",
              data: N,
              "page-size": 10,
              "row-selection": K.value,
              onRowClick: $,
              scroll: b.value
            }, {
              serial: m(({ index: P }) => [
                O(X(P + 1), 1)
              ]),
              _: 1
            }, 8, ["row-selection", "scroll"])
          ], 512)
        ]),
        _: 1
      }, 8, ["visible"]);
    };
  }
}), ut = { class: "toolbar flex justify-between flex-wrap" }, ct = { class: "table-page-search-wrapper" }, rt = { class: "flex justify-between flex-wrap" }, it = { class: "table-page-search-submitButtons flex" }, dt = {
  class: "page-common-sub-box",
  ref: "box"
}, mt = /* @__PURE__ */ x({
  name: "TDepartment",
  __name: "t-department",
  props: {
    visible: { type: Boolean, default: !1 }
  },
  emits: ["change", "close"],
  setup(t, { expose: c, emit: l }) {
    const a = l, n = [
      {
        title: "#",
        width: 50,
        align: "center",
        key: "serial",
        scopedSlots: { customRender: "serial" }
      },
      { title: "岗位名称", dataIndex: "text", align: "center" },
      { title: "岗位编号", dataIndex: "value", align: "center", sorter: !0 }
    ], u = E(null), e = ee({
      queryParam: {},
      selectedRowKeys: [],
      selectedRows: [],
      rows: "",
      subHeight: 0
    }), { queryParam: s, selectedRowKeys: o, selectedRows: r, rows: C } = ne(e), K = y(() => ({ y: (e.subHeight ? e.subHeight : 500) - 40 - 40 })), b = y(() => ({
      selectedRowKeys: e.selectedRowKeys,
      onChange: (h, S) => {
        e.selectedRowKeys = h, e.selectedRows = S;
      }
    })), N = async (h) => {
      e.queryParam.puuid = "4028804863ede3960163ee2cc35301fe";
      const S = Object.assign({}, h, e.queryParam);
      return J("/system/dicItem/getPageSet", S);
    };
    function $(h) {
      return h.uuid === e.rows ? "bg-bray" : "";
    }
    function I(h) {
      e.selectedRows = [h], e.selectedRowKeys = [h.uuid];
    }
    function D() {
      e.queryParam = {}, u.value && u.value.refresh();
    }
    function H() {
      u.value && u.value.refresh(!0);
    }
    function M() {
      if (!e.selectedRows || e.selectedRows.length === 0)
        return se.warning("请选择一条数据"), !1;
      let h = { value: "", text: "" };
      e.selectedRows.forEach((S, z) => {
        z === 0 ? (h.value += S.uuid, h.text += S.text) : (h.value += "," + S.uuid, h.text += "," + S.text);
      }), a("change", h), a("close");
    }
    function k() {
      a("close");
    }
    return oe(() => {
      var h;
      e.subHeight = ((h = document.getElementsByClassName("page-common-sub-box")[0]) == null ? void 0 : h.clientHeight) || 0;
    }), c({ search: H, resetForm: D, handleSubmit: M, handleCancel: k }), (h, S) => {
      const z = f("a-input"), d = f("a-form-item"), v = f("a-button"), R = f("a-form"), L = f("a-card");
      return w(), V(ue, {
        title: "岗位",
        width: 1e3,
        visible: t.visible,
        wrapClassName: "t-popup-modal",
        onOk: M,
        onCancel: k,
        "cancel-text": "关闭"
      }, {
        default: m(() => [
          p(L, { bordered: !1 }, {
            default: m(() => [
              B("div", ut, [
                B("div", ct, [
                  p(R, { layout: "inline" }, {
                    default: m(() => [
                      B("div", rt, [
                        p(d, { label: "" }, {
                          default: m(() => [
                            p(z, {
                              modelValue: q(s).text,
                              "onUpdate:modelValue": S[0] || (S[0] = (P) => q(s).text = P),
                              placeholder: "岗位名称"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        B("div", it, [
                          p(v, {
                            type: "primary",
                            class: "cu-btn-primary",
                            onClick: H
                          }, {
                            default: m(() => [...S[1] || (S[1] = [
                              O("查询", -1)
                            ])]),
                            _: 1
                          }),
                          p(v, {
                            class: "cu-btn-filter",
                            onClick: D
                          }, {
                            default: m(() => [...S[2] || (S[2] = [
                              O("重置", -1)
                            ])]),
                            _: 1
                          })
                        ])
                      ])
                    ]),
                    _: 1
                  })
                ])
              ]),
              B("div", dt, [
                p(te, {
                  ref: "table",
                  size: "small",
                  columns: n,
                  data: N,
                  bordered: "",
                  "page-size": 10,
                  "row-selection": b.value,
                  "row-key": "uuid",
                  "show-pagination": "auto",
                  "row-class-name": $,
                  onRowClick: I,
                  scroll: K.value
                }, {
                  serial: m(({ index: P }) => [
                    O(X(P + 1), 1)
                  ]),
                  _: 1
                }, 8, ["row-selection", "scroll"])
              ], 512)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["visible"]);
    };
  }
}), ft = /* @__PURE__ */ x({
  name: "FormModule",
  __name: "form-module",
  props: {
    visible: { type: Boolean }
  },
  emits: ["ok", "cancel"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = [
      { title: "表单名称", dataIndex: "tableDesc", key: "tableDesc" },
      { title: "表名", dataIndex: "tableName", key: "tableName" },
      { title: "备注", dataIndex: "remark", key: "remark" }
    ], u = E([]), e = E([]), s = E([]), o = {
      type: "radio",
      selectedRowKeys: e,
      onChange: (b, N) => {
        e.value = b, s.value = N;
      }
    };
    async function r() {
      const b = await J("/form/formTable/getPageSetData", {});
      u.value = (b == null ? void 0 : b.rows) || [], e.value = [], s.value = [];
    }
    function C() {
      if (!s.value.length) {
        se.warning("请选择一条数据");
        return;
      }
      a("ok", s.value[0]);
    }
    function K() {
      a("cancel");
    }
    return Q(
      () => l.visible,
      (b) => {
        b && r();
      }
    ), (b, N) => {
      const $ = f("a-table"), I = f("a-modal");
      return w(), V(I, {
        title: "选择表单",
        width: 800,
        open: t.visible,
        onOk: C,
        onCancel: K,
        maskClosable: !1
      }, {
        default: m(() => [
          p($, {
            "data-source": u.value,
            columns: n,
            "row-key": "tableName",
            size: "small",
            pagination: !1,
            "row-selection": o
          }, null, 8, ["data-source"])
        ]),
        _: 1
      }, 8, ["open"]);
    };
  }
}), pt = /* @__PURE__ */ x({
  name: "KStubDictSelectTag",
  __name: "t-dict-select-tag",
  props: {
    modelValue: { default: void 0 },
    multi: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "" },
    dataList: { default: () => [] },
    options: { default: () => [] },
    allowClear: { type: Boolean, default: !1 },
    showSearch: { type: Boolean, default: !1 },
    type: { default: "select" },
    style: { default: void 0 },
    dataType: { default: "" },
    url: { default: "" },
    method: { default: "" },
    params: { default: void 0 },
    dictCode: { default: "" },
    valueField: { default: "value" },
    valueFeild: { default: "value" },
    textField: { default: "label" },
    textFeild: { default: "label" }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => l.valueField || l.valueFeild || "value"), u = y(() => l.textField || l.textFeild || "label"), e = y(() => {
      const r = l.options && l.options.length ? l.options : l.dataList;
      return !r || !r.length ? [] : r.map((C) => ({ value: C[n.value], label: C[u.value] }));
    }), s = y(() => {
      if (l.multi || l.type === "checkbox") return "multiple";
    });
    function o(r) {
      a("update:modelValue", r), a("change", r);
    }
    return (r, C) => {
      const K = f("a-select");
      return w(), V(K, {
        mode: s.value,
        value: t.modelValue,
        options: e.value,
        disabled: t.disabled,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        showSearch: t.showSearch,
        style: Y(t.style),
        onChange: o
      }, null, 8, ["mode", "value", "options", "disabled", "placeholder", "allowClear", "showSearch", "style"]);
    };
  }
}), ht = /* @__PURE__ */ x({
  name: "KStubTMultiSelectTag",
  __name: "t-multi-select-tag",
  props: {
    modelValue: { default: void 0 },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "" },
    dataList: { default: () => [] },
    options: { default: () => [] },
    allowClear: { type: Boolean, default: !1 },
    showSearch: { type: Boolean, default: !1 },
    type: { default: "select" },
    style: { default: void 0 },
    dataType: { default: "" },
    url: { default: "" },
    method: { default: "" },
    params: { default: void 0 },
    dictCode: { default: "" },
    valueField: { default: "value" },
    valueFeild: { default: "value" },
    textField: { default: "label" },
    textFeild: { default: "label" }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => l.valueField || l.valueFeild || "value"), u = y(() => l.textField || l.textFeild || "label"), e = y(() => {
      const o = l.options && l.options.length ? l.options : l.dataList;
      return !o || !o.length ? [] : o.map((r) => ({ value: r[n.value], label: r[u.value] }));
    });
    function s(o) {
      a("update:modelValue", o), a("change", o);
    }
    return (o, r) => {
      const C = f("a-select");
      return w(), V(C, {
        mode: "multiple",
        value: t.modelValue,
        options: e.value,
        disabled: t.disabled,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        showSearch: t.showSearch,
        style: Y(t.style),
        onChange: s
      }, null, 8, ["value", "options", "disabled", "placeholder", "allowClear", "showSearch", "style"]);
    };
  }
}), gt = /* @__PURE__ */ x({
  name: "KStubFontPicker",
  __name: "font-picker",
  props: {
    modelValue: { default: void 0 },
    options: { default: () => [] },
    placeholder: { default: "请选择字体" },
    allowClear: { type: Boolean, default: !1 },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = ["Arial", "Georgia", "Impact", "Tahoma", "Times New Roman", "Verdana", "Courier New", "宋体", "微软雅黑", "黑体"], u = y(() => {
      const s = l.options && l.options.length ? l.options : [];
      return s.length ? s.map((o) => ({ value: o.value ?? o, label: o.label ?? o })) : n.map((o) => ({ value: o, label: o }));
    });
    function e(s) {
      a("update:modelValue", s), a("change", s);
    }
    return (s, o) => {
      const r = f("a-select");
      return w(), V(r, {
        value: t.modelValue,
        options: u.value,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        style: Y(t.style),
        onChange: e
      }, null, 8, ["value", "options", "placeholder", "allowClear", "style"]);
    };
  }
}), yt = /* @__PURE__ */ x({
  name: "KStubIconFontPicker",
  __name: "icon-font-picker",
  props: {
    modelValue: { default: void 0 },
    options: { default: () => [] },
    placeholder: { default: "请选择图标" },
    allowClear: { type: Boolean, default: !1 },
    style: { default: void 0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = [
      "tree",
      "kapian",
      "biaodanliebiao-03",
      "shijianzhou",
      "richeng",
      "tianqi",
      "liucheng",
      "bingtu",
      "tubiaozhexiantu",
      "tubiaozhu",
      "xinwen",
      "biaoqianye"
    ], u = y(() => {
      const s = l.options && l.options.length ? l.options : [];
      return s.length ? s.map((o) => ({ value: o.value ?? o, label: o.label ?? o.value ?? o })) : n.map((o) => ({ value: o, label: o }));
    });
    function e(s) {
      a("update:modelValue", s), a("change", s);
    }
    return (s, o) => {
      const r = f("a-select");
      return w(), V(r, {
        value: t.modelValue,
        options: u.value,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        style: Y(t.style),
        onChange: e
      }, null, 8, ["value", "options", "placeholder", "allowClear", "style"]);
    };
  }
}), wt = /* @__PURE__ */ x({
  name: "KStubIcons",
  __name: "icons",
  props: {
    modelValue: { default: void 0 },
    options: { default: () => [] },
    placeholder: { default: "请选择图标" },
    allowClear: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = ["tree", "kapian", "xinwen", "tianqi", "richeng", "bingtu", "tubiaozhexiantu", "tubiaozhu", "biaoqianye"], u = y(() => {
      const s = l.options && l.options.length ? l.options : [];
      return s.length ? s.map((o) => ({ value: o.value ?? o, label: o.label ?? o })) : n.map((o) => ({ value: o, label: o }));
    });
    function e(s) {
      a("update:modelValue", s), a("change", s);
    }
    return (s, o) => {
      const r = f("a-select");
      return w(), V(r, {
        value: t.modelValue,
        options: u.value,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        onChange: e
      }, null, 8, ["value", "options", "placeholder", "allowClear"]);
    };
  }
}), bt = /* @__PURE__ */ x({
  name: "KStubAssociateSearch",
  __name: "associate-search",
  props: {
    modelValue: { default: "" },
    placeholder: { default: "关联查询配置" }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = c;
    function a(n) {
      const u = n && n.target ? n.target.value : n;
      l("update:modelValue", u), l("change", u);
    }
    return (n, u) => {
      const e = f("a-input");
      return w(), V(e, {
        value: t.modelValue,
        placeholder: t.placeholder,
        onChange: a
      }, null, 8, ["value", "placeholder"]);
    };
  }
}), vt = /* @__PURE__ */ x({
  name: "KStubCalculatorConfig",
  __name: "calculator-config",
  props: {
    modelValue: { default: "" },
    placeholder: { default: "计算器配置" }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = c;
    function a(n) {
      const u = n && n.target ? n.target.value : n;
      l("update:modelValue", u), l("change", u);
    }
    return (n, u) => {
      const e = f("a-input");
      return w(), V(e, {
        value: t.modelValue,
        placeholder: t.placeholder,
        onChange: a
      }, null, 8, ["value", "placeholder"]);
    };
  }
}), _t = /* @__PURE__ */ x({
  name: "KStubSequenceNumber",
  __name: "sequence-number",
  props: {
    modelValue: {}
  },
  setup(t) {
    return (c, l) => {
      const a = f("a-input");
      return w(), V(a, {
        value: t.modelValue,
        disabled: "",
        placeholder: "序号（自动生成）"
      }, null, 8, ["value"]);
    };
  }
}), Ct = /* @__PURE__ */ x({
  name: "KStubYPosition",
  __name: "y-position",
  props: {
    modelValue: { default: void 0 },
    placeholder: { default: "请选择" },
    allowClear: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = c, a = [
      { value: "center", label: "居中" },
      { value: "left", label: "靠左" },
      { value: "right", label: "靠右" }
    ];
    function n(u) {
      l("update:modelValue", u), l("change", u);
    }
    return (u, e) => {
      const s = f("a-select");
      return w(), V(s, {
        value: t.modelValue,
        options: a,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        onChange: n
      }, null, 8, ["value", "placeholder", "allowClear"]);
    };
  }
}), xt = /* @__PURE__ */ x({
  name: "KStubYSearchSelect",
  __name: "y-search-select",
  props: {
    modelValue: { default: void 0 },
    options: { default: () => [] },
    placeholder: { default: "请选择" },
    allowClear: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change"],
  setup(t, { emit: c }) {
    const l = t, a = c, n = y(() => (l.options && l.options.length ? l.options : []).map((s) => ({ value: s.value ?? s.id ?? s, label: s.label ?? s.name ?? s })));
    function u(e) {
      a("update:modelValue", e), a("change", e);
    }
    return (e, s) => {
      const o = f("a-select");
      return w(), V(o, {
        value: t.modelValue,
        options: n.value,
        placeholder: t.placeholder,
        allowClear: t.allowClear,
        onChange: u
      }, null, 8, ["value", "options", "placeholder", "allowClear"]);
    };
  }
}), It = _(ke), Kt = _(Ve), zt = _(Be), Ft = _(Pe), qt = _(Ne), Ot = _(Fe), Lt = _(ue), Dt = _(je), Ht = _(Ee), jt = _(Ye), Et = _(Me), Yt = _(te), Mt = _(Qe), Ut = _(at), At = _(st), Gt = _(mt), Xt = _(ft), kt = _(pt), Jt = kt, Qt = _(ht), Wt = _(gt), Zt = _(yt), ea = _(wt), ta = _(bt), aa = _(vt), la = _(_t), oa = _(Ct), na = _(xt);
export {
  Ht as A,
  at as B,
  Kt as C,
  st as D,
  mt as E,
  gt as F,
  he as G,
  pt as H,
  ea as I,
  ht as J,
  yt as K,
  _t as L,
  Ct as M,
  xt as N,
  vt as O,
  bt as P,
  Tt as Q,
  Yt as S,
  Gt as T,
  Ft as Y,
  ue as _,
  zt as a,
  It as b,
  jt as c,
  Et as d,
  kt as e,
  Jt as f,
  Qt as g,
  Dt as h,
  qt as i,
  Ot as j,
  Lt as k,
  ta as l,
  aa as m,
  Mt as n,
  Wt as o,
  Xt as p,
  Zt as q,
  At as r,
  la as s,
  na as t,
  Ut as u,
  J as v,
  ft as w,
  $t as x,
  oa as y,
  Qe as z
};
