import { resolveComponent as D, openBlock as u, createElementBlock as L, createElementVNode as B, createVNode as a, withCtx as d, createTextVNode as C, unref as F, createBlock as m, createCommentVNode as v, renderSlot as Ce, computed as le, resolveDynamicComponent as ll, normalizeStyle as Z, ref as N, watch as ue, toDisplayString as oe, onUnmounted as Je, getCurrentInstance as wl, onMounted as Ve, normalizeClass as W, createSlots as Cl, Fragment as Q, nextTick as tl, inject as kl, mergeProps as ge, withModifiers as fe, renderList as ne, withDirectives as ae, vShow as de, defineComponent as hl, onBeforeUnmount as $l, reactive as xl, provide as al, defineAsyncComponent as Il } from "vue";
import { PlayCircleOutlined as Ge, EyeOutlined as Sl, CopyOutlined as ke, DeleteOutlined as pe, CloseOutlined as Ul, UploadOutlined as ol, CloudUploadOutlined as Tl, PlusOutlined as dl, LoginOutlined as Dl, InfoCircleOutlined as Ml, CaretDownOutlined as Fl, CaretRightOutlined as Ol, BorderHorizontalOutlined as Pl, BorderVerticleOutlined as Al, DeploymentUnitOutlined as Nl, ApartmentOutlined as jl, UserOutlined as Rl, HeartOutlined as We, PrinterOutlined as Hl, DownOutlined as Ll } from "@ant-design/icons-vue";
import he from "vuedraggable";
import { F as Bl, G as se, H as Ie, J as Pe, K as Ne, b as Se, d as je, c as Re, A as He, i as ql, L as Jl, M as Kl, N as zl, O as El, P as Yl } from "./index-CtFd0_cY.js";
import { message as te, Modal as nl } from "ant-design-vue";
import Be from "moment";
import { g as qe } from "./get-object-by-string-DX-E-KAE.js";
import { _ as be } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import Ke from "ant-design-vue/es/locale/zh_CN";
import $e from "lodash";
import { w as De } from "./with-install-DHeMuzV3.js";
const Gl = /* @__PURE__ */ new Set(["script", "iframe", "object", "embed", "link", "meta", "base", "frame", "frameset"]), ul = /^\s*(javascript|vbscript|data:text\/html)/i, Wl = /<\/?(script|iframe|object|embed|link|meta|base|frame|frameset)\b[^>]*>/gi, Xl = /\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, Ql = /\s(href|src|action|formaction|xlink:href)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
function Zl(e) {
  return e.replace(/^["']|["']$/g, "");
}
function _l(e) {
  return e.replace(Wl, "").replace(Xl, "").replace(Ql, (p, s, i) => ul.test(Zl(i)) ? "" : p);
}
function et(e) {
  if (typeof e != "string" || !e)
    return "";
  if (typeof window > "u" || typeof DOMParser > "u")
    return _l(e);
  const s = new DOMParser().parseFromString(`<body>${e}</body>`, "text/html").body;
  return s.querySelectorAll(Array.from(Gl).join(",")).forEach((i) => i.remove()), s.querySelectorAll("*").forEach((i) => {
    Array.from(i.attributes).forEach((l) => {
      const o = l.name.toLowerCase();
      if (o.startsWith("on")) {
        i.removeAttribute(l.name);
        return;
      }
      ["href", "src", "action", "formaction", "xlink:href"].includes(o) && ul.test(l.value.trim()) && i.removeAttribute(l.name);
    });
  }), s.innerHTML;
}
function lt() {
  return Promise.resolve(null);
}
const tt = { class: "operating-area" }, at = { class: "left-btn-box" }, ot = { class: "right-btn-box" }, Ae = {
  __name: "operatingArea",
  props: {
    toolbars: {
      type: Array,
      default: () => [
        "save",
        "preview",
        "importJson",
        "exportJson",
        "exportCode",
        "reset",
        "close"
      ]
    },
    showToolbarsText: {
      type: Boolean,
      default: !1
    },
    emptyElement: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["handleDownloads"],
  setup(e, { emit: p }) {
    return (s, i) => {
      const l = D("a-button"), o = D("a-tooltip");
      return u(), L("div", tt, [
        B("div", at, [
          a(l, {
            type: "link",
            onClick: i[0] || (i[0] = (r) => s.$emit("handleSave"))
          }, {
            icon: d(() => [
              a(F(Ge))
            ]),
            default: d(() => [
              i[6] || (i[6] = C(" 保存 ", -1))
            ]),
            _: 1
          }),
          a(l, {
            type: "link",
            onClick: i[1] || (i[1] = (r) => s.$emit("handlePreview"))
          }, {
            icon: d(() => [
              a(F(Ge))
            ]),
            default: d(() => [
              i[7] || (i[7] = C(" 预览 ", -1))
            ]),
            _: 1
          }),
          a(l, {
            type: "link",
            onClick: i[2] || (i[2] = (r) => s.$emit("handleOpenJsonModal"))
          }, {
            icon: d(() => [
              a(F(Sl))
            ]),
            default: d(() => [
              i[8] || (i[8] = C(" 查看json ", -1))
            ]),
            _: 1
          }),
          a(l, {
            class: "copy-btn-main",
            type: "link",
            onClick: i[3] || (i[3] = (r) => s.$emit("handleOpenCodeModal"))
          }, {
            icon: d(() => [
              a(F(ke))
            ]),
            default: d(() => [
              i[9] || (i[9] = C(" 生成代码 ", -1))
            ]),
            _: 1
          }),
          e.emptyElement ? (u(), m(l, {
            key: 0,
            class: "delete-btn",
            type: "link",
            onClick: i[4] || (i[4] = (r) => s.$emit("handleReset"))
          }, {
            icon: d(() => [
              a(F(pe))
            ]),
            default: d(() => [
              i[10] || (i[10] = C(" 清空 ", -1))
            ]),
            _: 1
          })) : v("", !0),
          Ce(s.$slots, "left-action")
        ]),
        B("div", ot, [
          Ce(s.$slots, "right-action"),
          a(o, { title: "关闭" }, {
            default: d(() => [
              e.toolbars.includes("close") ? (u(), L("a", {
                key: 0,
                onClick: i[5] || (i[5] = (r) => s.$emit("handleClose"))
              }, [
                a(F(Ul))
              ])) : v("", !0)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}, dt = /* @__PURE__ */ Object.assign({
  name: "customComponent"
}, {
  __name: "customComponent",
  props: ["record", "formConfig", "disabled", "dynamicData", "modelValue"],
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = le(() => {
      let r = {};
      return window.$customComponentList && window.$customComponentList.forEach((V) => {
        r[V.type] = V.component;
      }), r[s.record.type];
    });
    function o(r, V) {
      i("change", r, V);
    }
    return (r, V) => {
      const g = D("a-form-item");
      return u(), m(g, {
        label: e.record.label,
        "label-col": e.formConfig.layout === "horizontal" ? e.formConfig.labelCol : {},
        "wrapper-col": e.formConfig.layout === "horizontal" ? e.formConfig.wrapperCol : {}
      }, {
        default: d(() => [
          (u(), m(ll(l.value), {
            record: e.record,
            style: Z(`width:${e.record.options.width}`),
            onChange: o,
            disabled: e.disabled,
            dynamicData: e.dynamicData,
            height: typeof e.record.options.height < "u" ? e.record.options.height : "",
            "model-value": e.modelValue,
            "onUpdate:modelValue": V[0] || (V[0] = (y) => r.$emit("update:modelValue", y))
          }, null, 40, ["record", "style", "disabled", "dynamicData", "height", "model-value"])),
          e.record.type === "icon" ? (u(), m(Bl, { key: 0 })) : v("", !0)
        ]),
        _: 1
      }, 8, ["label", "label-col", "wrapper-col"]);
    };
  }
}), Me = "", nt = { class: "ant-upload-drag-icon" }, rl = /* @__PURE__ */ Object.assign({
  name: "KUploadFile"
}, {
  __name: "uploadFile",
  props: {
    record: {
      type: Object,
      required: !0
    },
    modelValue: {
      type: [String, Array],
      default: ""
    },
    config: {
      type: Object,
      default: () => ({})
    },
    parentDisabled: {
      type: Boolean,
      default: !1
    },
    dynamicData: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = N([]), o = s.config.uploadFile || Me + s.record.options.action, r = N({});
    r.value = s.config.uploadFileHeaders || s.record.options.headers || {}, g(s.modelValue), ue(
      () => s.modelValue,
      {
        // modelValue 需要深度监听及默认先执行handler函数
        handler(w) {
          if (w)
            g();
          else
            return [];
        },
        immediate: !0,
        deep: !0
      }
    );
    const V = le(() => {
      let w = {}, S = s.record.options.data.substring(
        1,
        s.record.options.data.length - 1
      ), k = String(S.split(";")), K = String(k.split(":")).split(",");
      for (var M = 0; M < K.length; M++) {
        var n = K[M];
        w[n] = K[M + 1], M++;
      }
      return w.bucket = "misboot-cloud-vue", w;
    });
    function g(w) {
      if (typeof s.modelValue == "string") {
        try {
          l.value = JSON.parse(s.modelValue) || [];
        } catch {
          l.value = [];
        }
        y();
      } else
        l.value = s.modelValue || [];
    }
    function y() {
      setTimeout(() => {
        const w = l.value.map((S) => {
          if (typeof S.response < "u") {
            const k = S.response;
            return {
              type: "file",
              name: S.name,
              status: S.status,
              uid: k.fileId || Date.now(),
              url: k.url || S.url
            };
          } else
            return {
              type: "file",
              name: S.name,
              status: S.status,
              uid: S.uid,
              url: S.url || S.url
            };
        });
        i("update:modelValue", w), i("change", w);
      }, 10);
    }
    function T(w) {
      let S = s.record.options.downloadWay, k = s.record.options.dynamicFun;
      if (S === "a") {
        let P = document.createElement("a");
        P.href = w.url || w.thumbUrl, P.download = w.name, P.click();
      } else S === "ajax" ? O(w.url || w.thumbUrl).then((P) => {
        U(P, w.name);
      }) : S === "dynamic" && s.dynamicData[k](w);
    }
    function O(w) {
      return new Promise((S) => {
        const k = new XMLHttpRequest();
        k.open("GET", w, !0), k.responseType = "blob", k.onload = () => {
          k.status === 200 && S(k.response);
        }, k.send();
      });
    }
    function U(w, S) {
      if (window.navigator.msSaveOrOpenBlob)
        navigator.msSaveBlob(w, S);
      else {
        const k = document.createElement("a"), P = document.querySelector("body");
        k.href = window.URL.createObjectURL(w), k.download = S, k.style.display = "none", P.appendChild(k), k.click(), P.removeChild(k), window.URL.revokeObjectURL(k.href);
      }
    }
    function J() {
      y();
    }
    function R(w, S) {
      S.length + l.value.length > s.record.options.limit && (te.warning(`最大上传数量为${s.record.options.limit}`), S.splice(s.record.options.limit - l.value.length));
    }
    function $(w) {
      if (l.value = w.fileList, w.file.status === "done") {
        const S = w.file.response;
        S.statusCode === 200 ? y() : (l.value.pop(), te.error(S.message));
      } else w.file.status === "error" ? te.error("文件上传失败") : w.file.status === "removed" && y();
    }
    function b(w) {
    }
    return (w, S) => {
      const k = D("a-button"), P = D("a-upload"), K = D("a-upload-dragger");
      return u(), L("div", {
        style: Z({ width: e.record.options.width })
      }, [
        e.record.options.drag ? (u(), m(K, {
          key: 1,
          disabled: e.record.options.disabled || e.parentDisabled,
          name: e.config.uploadFileName || e.record.options.fileName,
          headers: r.value,
          data: V.value,
          action: F(o),
          multiple: e.record.options.multiple,
          fileList: l.value,
          onPreview: T,
          onChange: $,
          remove: J,
          beforeUpload: R
        }, {
          default: d(() => [
            B("p", nt, [
              a(F(Tl))
            ]),
            S[0] || (S[0] = B("p", { class: "ant-upload-text" }, "单击或拖动文件到此区域", -1))
          ]),
          _: 1
        }, 8, ["disabled", "name", "headers", "data", "action", "multiple", "fileList"])) : (u(), m(P, {
          key: 0,
          disabled: e.record.options.disabled || e.parentDisabled,
          name: e.config.uploadFileName || e.record.options.fileName,
          headers: r.value,
          data: V.value,
          action: F(o),
          multiple: e.record.options.multiple,
          fileList: l.value,
          onPreview: T,
          onChange: $,
          onDownload: b,
          remove: J,
          beforeUpload: R
        }, {
          default: d(() => [
            l.value.length < e.record.options.limit ? (u(), m(k, {
              key: 0,
              disabled: e.record.options.disabled || e.parentDisabled
            }, {
              default: d(() => [
                a(F(ol)),
                C(" " + oe(e.record.options.placeholder), 1)
              ]),
              _: 1
            }, 8, ["disabled"])) : v("", !0)
          ]),
          _: 1
        }, 8, ["disabled", "name", "headers", "data", "action", "multiple", "fileList"]))
      ], 4);
    };
  }
}), ut = ["disabled"], rt = { class: "ant-upload-text" }, it = ["src"], il = /* @__PURE__ */ Object.assign({
  name: "KUploadImg"
}, {
  __name: "uploadImg",
  props: {
    record: {
      type: Object,
      required: !0
    },
    modelValue: {
      type: [String, Array],
      default: ""
    },
    config: {
      type: Object,
      default: () => ({})
    },
    parentDisabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = N([]), o = N(!1), r = N(""), V = N({}), g = Me + s.record.options.action, y = N(!0);
    ue(
      () => s.modelValue,
      {
        // modelValue 需要深度监听及默认先执行handler函数
        handler(k) {
          if (k)
            O();
          else
            return [];
        },
        immediate: !0,
        deep: !0
      }
    );
    const T = le(() => {
      if (JSON.stringify(s.record.options.data) === "{}")
        return {};
      let k = {}, P = s.record.options.data.substring(
        1,
        s.record.options.data.length - 1
      ), K = String(P.split(";")), n = String(K.split(":")).split(",");
      for (var x = 0; x < n.length; x++) {
        var t = n[x];
        k[t] = n[x + 1], x++;
      }
      return k.bucket = "misboot-cloud-vue", k;
    });
    V.value = s.record.options.headers || {};
    function O() {
      if (typeof s.modelValue == "string") {
        try {
          l.value = JSON.parse(s.modelValue) || [];
        } catch {
          l.value = [];
        }
        U();
      } else
        l.value = s.modelValue || [];
    }
    function U(k) {
      const P = l.value.map((K) => (K.response, typeof K.response < "u" ? {
        type: "img",
        name: K.name,
        status: K.status,
        uid: K.uid,
        url: J(K)
      } : {
        type: "img",
        name: K.name,
        status: K.status,
        uid: K.uid,
        url: J(K)
      }));
      i("update:modelValue", P), i("change", P);
    }
    function J(k) {
      if (k && k.response) {
        if (s.record.options.uploadWay === "archive")
          return Me + "/system/attachment/showPic?path=" + k.response.filePath;
        if (s.record.options.uploadWay === "fastdfs")
          return k.response.url;
        if (s.record.options.uploadWay === "oss")
          return k.response.url;
        if (s.record.options.uploadWay === "minio")
          return Me + "/document/minio/showPic?fileuUrl=" + k.response.bucket + "/" + k.response.object;
        if (s.record.options.uploadWay === "custom")
          return k.response.filePath;
      } else
        return k.url;
    }
    function R(k) {
      r.value = k.url || k.thumbUrl, o.value = !0;
    }
    function $() {
      o.value = !1;
    }
    function b() {
      U();
    }
    function w(k, P) {
      P.length + l.value.length > s.record.options.limit && (te.warning(`最大上传数量为${s.record.options.limit}`), P.splice(s.record.options.limit - l.value.length));
    }
    function S(k) {
      l.value = k.fileList, k.file.status === "done" ? k.file.response.statusCode === 200 ? U() : (l.value.pop(), te.error("图片上传失败")) : k.file.status === "error" ? te.error("图片上传失败") : k.file.status === "removed" && U();
    }
    return Je(() => {
      y.value = !0;
    }), (k, P) => {
      const K = D("a-button"), M = D("a-upload"), n = D("a-modal");
      return e.record ? (u(), L("div", {
        key: 0,
        style: Z({ width: e.record.options.width }),
        class: "upload-img-box-9136076486841527"
      }, [
        a(M, {
          name: e.config.uploadImageName || e.record.options.fileName,
          headers: V.value,
          data: T.value,
          action: g,
          multiple: e.record.options.multiple,
          listType: e.record.options.listType,
          disabled: e.record.options.disabled || e.parentDisabled,
          fileList: l.value,
          accept: "image/gif, image/jpeg, image/png",
          onChange: S,
          onPreview: R,
          remove: b,
          beforeUpload: w
        }, {
          default: d(() => [
            e.record.options.listType !== "picture-card" && l.value.length < e.record.options.limit ? (u(), m(K, {
              key: 0,
              disabled: e.record.options.disabled || e.parentDisabled
            }, {
              default: d(() => [
                a(F(ol)),
                C(" " + oe(e.record.options.placeholder), 1)
              ]),
              _: 1
            }, 8, ["disabled"])) : v("", !0),
            e.record.options.listType === "picture-card" && l.value.length < e.record.options.limit ? (u(), L("div", {
              key: 1,
              disabled: e.record.options.disabled || e.parentDisabled
            }, [
              a(F(dl)),
              B("div", rt, oe(e.record.options.placeholder), 1)
            ], 8, ut)) : v("", !0)
          ]),
          _: 1
        }, 8, ["name", "headers", "data", "multiple", "listType", "disabled", "fileList"]),
        a(n, {
          title: "图片预览",
          open: o.value,
          footer: null,
          onCancel: $
        }, {
          default: d(() => [
            B("img", {
              alt: "example",
              style: { width: "100%" },
              src: r.value
            }, null, 8, it)
          ]),
          _: 1
        }, 8, ["open"])
      ], 4)) : v("", !0);
    };
  }
}), sl = /* @__PURE__ */ Object.assign({
  name: "KDatePicker"
}, {
  __name: "datePicker",
  props: {
    record: {
      type: Object,
      required: !0
    },
    modelValue: {
      type: [String, Array, Object],
      default: ""
    },
    parentDisabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = le(() => {
      if (!(!s.modelValue || s.record.options.range && s.modelValue.length === 0))
        return s.record.options.range ? s.modelValue.map(
          (r) => Be(r, s.record.options.format)
        ) : Be(s.modelValue, s.record.options.format);
    });
    function o(r) {
      let V;
      !r || s.record.options.range && r.length === 0 ? V = "" : s.record.options.range ? V = r.map(
        (g) => g.format(s.record.options.format)
      ) : V = r.format(s.record.options.format), i("update:modelValue", V), i("change", V);
    }
    return (r, V) => {
      const g = D("a-month-picker"), y = D("a-date-picker"), T = D("a-range-picker");
      return e.record.type === "date" && e.record.options.format === "YYYY-MM" && e.record.options.range === !1 ? (u(), m(g, {
        key: 0,
        style: Z(`width:${e.record.options.width}`),
        disabled: e.record.options.disabled || e.parentDisabled,
        allowClear: e.record.options.clearable,
        placeholder: e.record.options.placeholder,
        format: e.record.options.format,
        onChange: o,
        value: l.value
      }, null, 8, ["style", "disabled", "allowClear", "placeholder", "format", "value"])) : e.record.type === "date" && e.record.options.range === !1 ? (u(), m(y, {
        key: 1,
        style: Z(`width:${e.record.options.width}`),
        disabled: e.record.options.disabled || e.parentDisabled,
        "show-time": e.record.options.showTime,
        allowClear: e.record.options.clearable,
        placeholder: e.record.options.placeholder,
        format: e.record.options.format,
        onChange: o,
        value: l.value
      }, null, 8, ["style", "disabled", "show-time", "allowClear", "placeholder", "format", "value"])) : e.record.type === "date" && e.record.options.range === !0 || e.record.type === "associate" ? (u(), m(T, {
        key: 2,
        style: Z(`width:${e.record.options.width}`),
        "show-time": e.record.options.showTime,
        disabled: e.record.options.disabled || e.parentDisabled,
        allowClear: e.record.options.clearable,
        placeholder: e.record.options.rangePlaceholder,
        format: e.record.options.format,
        onChange: o,
        value: l.value
      }, null, 8, ["style", "show-time", "disabled", "allowClear", "placeholder", "format", "value"])) : v("", !0);
    };
  }
}), ml = /* @__PURE__ */ Object.assign({
  name: "KTimePicker"
}, {
  __name: "timePicker",
  props: {
    record: {
      type: Object,
      required: !0
    },
    modelValue: {
      type: [String, Object],
      default: ""
    },
    parentDisabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = le(() => {
      if (s.modelValue)
        return Be(s.modelValue, s.record.options.format);
    });
    function o(r) {
      let V;
      r ? V = r.format(s.record.options.format) : V = "", i("update:modelValue", V), i("change", V);
    }
    return (r, V) => {
      const g = D("a-time-picker");
      return u(), m(g, {
        style: Z(`width:${e.record.options.width}`),
        disabled: e.record.options.disabled || e.parentDisabled,
        allowClear: e.record.options.clearable,
        placeholder: e.record.options.placeholder,
        format: e.record.options.format,
        use12Hours: e.record.options.use12Hours,
        onChange: o,
        value: l.value
      }, null, 8, ["style", "disabled", "allowClear", "placeholder", "format", "use12Hours", "value"]);
    };
  }
}), fl = /* @__PURE__ */ Object.assign({
  name: "formTreeSelect"
}, {
  __name: "formTreeSelect",
  props: {
    modelValue: {
      required: !1
    },
    placeholder: {
      type: String,
      default: "请选择",
      required: !1
    },
    data: {
      type: Array
    },
    url: {
      required: !0
    },
    parameter: {},
    method: {
      required: !0
    },
    disabled: {
      type: Boolean,
      default: !1,
      required: !1
    },
    hasChildField: {
      type: String,
      default: "",
      required: !1
    },
    condition: {
      type: String,
      default: "",
      required: !1
    },
    // 是否支持多选
    multiple: {
      type: Boolean,
      default: !1
    },
    loadTriggleChange: {
      type: Boolean,
      default: !1,
      required: !1
    },
    idfield: {
      type: String,
      default: "id"
    },
    textfield: {
      type: String,
      default: "text"
    },
    treeValueText: {
      type: String,
      default: void 0
    },
    treeValueId: {
      type: String,
      default: void 0
    },
    allowClear: {
      type: Boolean,
      default: !0
    },
    treeCheckable: {
      default: !1
    },
    showSearch: {
      default: !1
    },
    parentKey: {
      type: Array
    },
    expandUrl: {
      type: String
    },
    childParams: {
      type: Object,
      default: () => ({})
    },
    codeParams: {
      type: Object,
      default: () => ({})
    },
    dataType: {
      type: String
    }
  },
  emits: ["update:modelValue", "change", "update:parentKey"],
  setup(e, { emit: p }) {
    const s = e, i = p, { proxy: l } = wl(), o = N(null), r = N([]), V = {
      children: "children",
      title: s.textfield ? s.textfield : "text",
      key: "id",
      value: "id"
    };
    ue(
      () => s.modelValue,
      (S) => {
        s.multiple ? g(S) : g();
        let k = qe(s.parameter, ",", ":");
        se(s.method, s.url, k).then((P) => {
          P.statusCode !== 300 && P.length && i("update:parentKey", Object.keys(P[0]));
        });
      }
    ), w().then(() => {
      O(), l.$nextTick(() => {
        setTimeout(() => {
          g();
        }, 300);
      });
    }), ue(
      () => s.treeValueText,
      (S) => {
        o.value = S || null;
      }
    ), ue(
      () => s.treeValueId,
      (S) => {
        g(S);
      }
    ), Ve(() => {
      s.multiple ? g(s.modelValue) : g();
    });
    function g(S) {
      let k = S || s.modelValue, P = s.data ? s.data : r.value;
      !k || !P || P && P.length === 0 ? o.value = null : y(k, P);
    }
    function y(S, k) {
      k.forEach((P) => {
        S === P[s.idfield] ? o.value = s.textfield ? P[s.textfield] : P.text : P.children && y(S, P.children);
      });
    }
    function T(S) {
      return new Promise((k) => {
        if (S.dataRef.children && S.dataRef.children.length > 0) {
          k();
          return;
        }
        let P = {}, K = S.dataRef.id;
        s.childParams.parentNode && s.dataType == "dynamic" ? P[s.childParams.key] = S.dataRef[s.childParams.parentNode] : P.pid = K, se(s.method, s.expandUrl, P).then((M) => {
          const n = M;
          S.dataRef.children = n, r.value = [...r.value], k();
        }).catch((M) => {
        });
      });
    }
    function O() {
      let S = qe(s.parameter, ",", ":");
      s.dataType == "dynamic" ? se(s.method, s.url, S).then((k) => {
        k.statusCode !== 300 && k.length && (r.value = k);
      }) : se.post("/system/codeItem/getListByCodeSetIdAndLevelId", s.codeParams).then((k) => {
        k.statusCode !== 300 && k.length && (r.value = k, U());
      });
    }
    function U() {
      se.post("/form/formField/getFatherIds", {
        id: s.modelValue,
        tableName: "sys_code_item",
        rootNodeId: r.value[0].id
      }).then((S) => {
        S.statusCode === 200 && r.value.forEach((k) => {
          k.id === r.value[0].id && (k.children = J(S.data, r.value[0].id));
        });
      }).catch((S) => {
      });
    }
    function J(S, k) {
      function P(K) {
        let M = [];
        return S.filter((n) => n.pid === K).forEach((n) => {
          M.push({
            ...n,
            children: P(n.id)
          });
        }), M;
      }
      return P(k);
    }
    function R(S, k) {
      S ? S instanceof Array && s.multiple ? (o.value = S, i("update:modelValue", S.map((P) => P.value).join(",")), i("change", S.map((P) => P.value).join(","), k)) : (o.value = k.toString(), i("update:modelValue", S), i("change", S, k)) : (i("update:modelValue", ""), i("change", ""), o.value = null);
    }
    function $(S, k, P) {
    }
    function b(S) {
    }
    function w() {
      let S = s.condition;
      return new Promise((k, P) => {
        if (!S)
          k();
        else
          try {
            let K = JSON.parse(S);
            typeof K == "object" && K ? k() : (te.error(
              "组件TreeSelect-condition传值有误，需要一个json字符串!"
            ), P());
          } catch {
            te.error(
              "组件TreeSelect-condition传值有误，需要一个json字符串!"
            ), P();
          }
      });
    }
    return (S, k) => {
      const P = D("a-tree-select");
      return u(), m(P, {
        allowClear: e.allowClear,
        getPopupContainer: (K) => K.parentNode,
        style: { width: "100%" },
        disabled: e.disabled,
        dropdownStyle: { maxHeight: "400px", overflow: "auto" },
        placeholder: e.placeholder,
        value: e.modelValue,
        treeData: r.value,
        multiple: e.multiple,
        onSelect: $,
        onChange: R,
        onSearch: b,
        "show-search": e.showSearch,
        treeCheckable: e.treeCheckable,
        loadData: T,
        replaceFields: V
      }, null, 8, ["allowClear", "getPopupContainer", "disabled", "placeholder", "value", "treeData", "multiple", "show-search", "treeCheckable"]);
    };
  }
}), cl = /* @__PURE__ */ Object.assign({
  name: "Tcascader"
}, {
  __name: "Tcascader",
  props: {
    modelValue: {
      default: () => []
    },
    record: {},
    url: { required: !0 },
    parameter: {},
    method: {
      required: !0
    },
    placeholder: { type: String },
    childParams: {
      type: Object,
      default: () => {
      }
    },
    expandUrl: {
      type: String
    },
    codeParams: {
      type: Object,
      default: () => {
      }
    },
    dataType: {
      type: String
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = N([]), o = N([]), r = N(0);
    ue(
      () => s.modelValue,
      (U) => {
        if (typeof U == "string")
          try {
            o.value = U ? JSON.parse(U) : [];
          } catch {
            o.value = [];
          }
        else
          o.value = U;
      }
    ), y(), s.record && s.record.options && V(s.record.options.defaultValue);
    function V(U) {
      if (typeof U == "string")
        try {
          o.value = U ? JSON.parse(U) : [];
        } catch {
          o.value = [];
        }
      else
        o.value = U;
    }
    function g(U) {
      i("update:modelValue", U), i("change", U);
    }
    function y() {
      let U = qe(s.parameter, ",", ":");
      s.dataType == "dynamic" ? se(s.method, s.url, U).then((J) => {
        J.statusCode !== 300 && J.length ? (J.forEach((R) => {
          R.isLeaf = !1;
        }), l.value = J) : l.value = [];
      }) : se.post("/system/codeItem/getListByCodeSetIdAndLevelId", s.codeParams).then((J) => {
        J.statusCode !== 300 && J.length ? se.post("/system/codeItem/getListByPid", { pid: J[0].id }).then((R) => {
          R.statusCode !== 300 && R.length ? (R.forEach(($) => {
            $.state == "closed" && ($.isLeaf = !1), delete $.children, s.modelValue.length && $.id === s.modelValue[r.value] && (r.value += 1, T($));
          }), l.value = R) : l.value = [];
        }) : l.value = [];
      });
    }
    function T(U) {
      return new Promise((J) => {
        if (U.isLeaf) {
          J();
          return;
        }
        let R = {}, $ = U.id;
        s.childParams.parentNode && s.dataType == "dynamic" ? R[s.childParams.key] = $ : R.pid = $, se(s.method, s.expandUrl, R).then((b) => {
          if (b.length) {
            b.forEach((S) => {
              S.isLeaf = S.state != "closed";
            });
            const w = b;
            if (U.children = w, l.value = [...l.value], s.modelValue.length > 0) {
              let S = b.find((k) => k.id === s.modelValue[r.value]);
              S && S.state != "open" && (T(S), r.value += 1);
            }
          }
          J();
        }).catch((b) => {
        });
      });
    }
    function O(U) {
      const J = U[U.length - 1];
      J.loading = !0;
      let R = {}, $ = J.id;
      s.childParams.parentNode && s.dataType == "dynamic" ? R[s.childParams.key] = J[s.childParams.parentNode] : R.pid = $, se(s.method, s.expandUrl, R).then((b) => {
        let w = b;
        b.length > 0 && (J.children = [], w.forEach((S) => {
          S.label = S[s.textFeild], S.value = S[s.valueFeild], S.isLeaf = S.state != "closed", J.children.push(S);
        }), l.value = [...l.value]), J.loading = !1;
      });
    }
    return (U, J) => {
      const R = D("a-cascader");
      return u(), L("div", null, [
        a(R, {
          options: l.value,
          "load-data": O,
          "change-on-select": "",
          placeholder: e.placeholder,
          value: e.modelValue,
          "field-names": { label: "text", value: "id", children: "children" },
          onChange: g,
          disabled: e.disabled
        }, null, 8, ["options", "placeholder", "value", "disabled"])
      ]);
    };
  }
}), st = { class: "slider" }, mt = {
  key: 0,
  class: "number"
}, ft = ["textContent"], ct = ["innerHTML"], yt = { key: 4 }, vt = /* @__PURE__ */ Object.assign({
  name: "KFormModelItem"
}, {
  __name: "KFormModelItem",
  props: {
    isMult: Boolean,
    record: Object,
    recordItem: Object,
    domains: Array,
    index: Number,
    modelValue: {
      type: [String, Number, Array, Boolean, Object],
      default: ""
    },
    parentDisabled: Boolean,
    dynamicData: Object,
    config: Object,
    prefixData: String
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: p }) {
    const s = p;
    le(() => window.$customComponentList ? window.$customComponentList.map((l) => l.type) : []);
    function i(l, o) {
      s("update:modelValue", l), s("change", l, o || null);
    }
    return (l, o) => {
      const r = D("a-input"), V = D("a-textarea"), g = D("a-input-number"), y = D("a-rate"), T = D("a-switch"), O = D("a-slider"), U = D("a-form-item"), J = D("a-statistic-countdown"), R = D("a-form");
      return u(), m(R, {
        ref: "batchTable",
        model: e.recordItem
      }, {
        default: d(() => [
          ["input", "textarea", "date", "time", "number", "radio", "checkbox", "select", "rate", "switch", "slider", "uploadImg", "uploadFile", "cascader", "treeSelect"].includes(e.record.type) ? (u(), m(U, {
            key: 0,
            name: e.record.model,
            rules: e.record.rules,
            class: W(e.isMult && e.record.model === "fieldItemModel" ? "ant-form-item-full" : "")
          }, {
            default: d(() => [
              e.record.type === "input" ? (u(), m(r, {
                key: 0,
                style: Z(`width:${e.record.options.width}`),
                disabled: e.record.options.disabled || e.parentDisabled,
                placeholder: e.record.options.placeholder,
                type: e.record.options.type,
                allowClear: e.record.options.clearable,
                addonBefore: e.record.options.prefix,
                addonAfter: e.record.options.suffix,
                maxLength: e.record.options.maxLength,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[0] || (o[0] = ($) => e.recordItem[e.record.model] = $),
                onChange: o[1] || (o[1] = ($) => i($.target.value))
              }, Cl({ _: 2 }, [
                e.isMult && e.record.model === "fieldItemModel" ? {
                  name: "addonBefore",
                  fn: d(() => [
                    C(oe(`${e.prefixData || ""}_`), 1)
                  ]),
                  key: "0"
                } : void 0
              ]), 1032, ["style", "disabled", "placeholder", "type", "allowClear", "addonBefore", "addonAfter", "maxLength", "value"])) : e.record.type === "textarea" ? (u(), m(V, {
                key: 1,
                style: Z(`width:${e.record.options.width}`),
                autoSize: {
                  minRows: e.record.options.minRows,
                  maxRows: e.record.options.maxRows
                },
                disabled: e.record.options.disabled || e.parentDisabled,
                placeholder: e.record.options.placeholder,
                allowClear: e.record.options.clearable,
                maxLength: e.record.options.maxLength,
                rows: 4,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[2] || (o[2] = ($) => e.recordItem[e.record.model] = $),
                onChange: o[3] || (o[3] = ($) => i($.target.value))
              }, null, 8, ["style", "autoSize", "disabled", "placeholder", "allowClear", "maxLength", "value"])) : e.record.type === "date" ? (u(), m(F(sl), {
                key: 2,
                parentDisabled: e.parentDisabled,
                record: e.record,
                allowClear: e.record.options.clearable,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[4] || (o[4] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["parentDisabled", "record", "allowClear", "value"])) : e.record.type === "time" ? (u(), m(F(ml), {
                key: 3,
                parentDisabled: e.parentDisabled,
                record: e.record,
                allowClear: e.record.options.clearable,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[5] || (o[5] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["parentDisabled", "record", "allowClear", "value"])) : e.record.type === "number" ? (u(), m(g, {
                key: 4,
                style: Z(`width:${e.record.options.width}`),
                min: e.record.options.min || e.record.options.min === 0 ? e.record.options.min : -1 / 0,
                max: e.record.options.max || e.record.options.max === 0 ? e.record.options.max : 1 / 0,
                precision: e.record.options.precision > 50 || !e.record.options.precision && e.record.options.precision !== 0 ? null : e.record.options.precision,
                disabled: e.record.options.disabled || e.parentDisabled,
                allowClear: e.record.options.clearable,
                step: e.record.options.step,
                placeholder: e.record.options.placeholder,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[6] || (o[6] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["style", "min", "max", "precision", "disabled", "allowClear", "step", "placeholder", "value"])) : e.record.type === "radio" ? (u(), m(Ie, {
                key: 5,
                style: Z(`width:${e.record.options.width}`),
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[7] || (o[7] = ($) => i($, e.record.model)),
                dataType: e.record.options.dataType,
                url: e.record.options.url,
                dataList: e.record.options.options,
                method: e.record.options.method,
                params: e.record.options.dynamicKey,
                dictCode: e.record.options.dictCode,
                valueFeild: e.record.options.valueFeild,
                textFeild: e.record.options.textFeild,
                allowClear: e.record.options.clearable,
                type: "radio",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[8] || (o[8] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["style", "disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "checkbox" ? (u(), m(Pe, {
                key: 6,
                style: Z(`width:${e.record.options.width}`),
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[9] || (o[9] = ($) => i($, e.record.model)),
                dataType: e.record.options.dataType,
                url: e.record.options.url,
                dataList: e.record.options.options,
                method: e.record.options.method,
                params: e.record.options.dynamicKey,
                dictCode: e.record.options.dictCode,
                valueFeild: e.record.options.valueFeild,
                textFeild: e.record.options.textFeild,
                allowClear: e.record.options.clearable,
                type: "checkbox",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[10] || (o[10] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["style", "disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "rate" ? (u(), m(y, {
                key: 7,
                count: e.record.options.max,
                disabled: e.record.options.disabled || e.parentDisabled,
                placeholder: e.record.options.placeholder,
                allowHalf: e.record.options.allowHalf,
                allowClear: e.record.options.clearable,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[11] || (o[11] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["count", "disabled", "placeholder", "allowHalf", "allowClear", "value"])) : e.record.type === "select" && !e.record.options.multiple ? (u(), m(Ie, {
                key: 8,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[12] || (o[12] = ($) => i($, e.record.model)),
                dataType: e.record.options.dataType,
                url: e.record.options.url,
                dataList: e.record.options.options,
                method: e.record.options.method,
                params: e.record.options.dynamicKey,
                dictCode: e.record.options.dictCode,
                valueFeild: e.record.options.valueFeild || l.value,
                textFeild: e.record.options.textFeild || l.value,
                allowClear: e.record.options.clearable,
                type: "select",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[13] || (o[13] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "select" && e.record.options.multiple ? (u(), m(Pe, {
                key: 9,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[14] || (o[14] = ($) => i($, e.record.model)),
                dataType: e.record.options.dataType,
                url: e.record.options.url,
                dataList: e.record.options.options,
                method: e.record.options.method,
                params: e.record.options.dynamicKey,
                dictCode: e.record.options.dictCode,
                valueFeild: e.record.options.valueFeild,
                textFeild: e.record.options.textFeild,
                allowClear: e.record.options.clearable,
                type: "select",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[15] || (o[15] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "switch" ? (u(), m(T, {
                key: 10,
                disabled: e.record.options.disabled || e.parentDisabled,
                checked: e.recordItem[e.record.model],
                "onUpdate:checked": o[16] || (o[16] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["disabled", "checked"])) : e.record.type === "slider" ? (u(), L("div", {
                key: 11,
                style: Z(`width:${e.record.options.width}`),
                class: "slider-box"
              }, [
                B("div", st, [
                  a(O, {
                    disabled: e.record.options.disabled || e.parentDisabled,
                    min: e.record.options.min,
                    max: e.record.options.max,
                    step: e.record.options.step,
                    value: e.recordItem[e.record.model],
                    "onUpdate:value": o[17] || (o[17] = ($) => e.recordItem[e.record.model] = $),
                    vertical: e.record.options.vertical,
                    onChange: i
                  }, null, 8, ["disabled", "min", "max", "step", "value", "vertical"])
                ]),
                e.record.options.showInput ? (u(), L("div", mt, [
                  a(g, {
                    style: { width: "100%" },
                    disabled: e.record.options.disabled || e.parentDisabled,
                    min: e.record.options.min,
                    max: e.record.options.max,
                    step: e.record.options.step,
                    allowClear: e.record.options.clearable,
                    value: e.recordItem[e.record.model],
                    "onUpdate:value": o[18] || (o[18] = ($) => e.recordItem[e.record.model] = $),
                    onChange: i
                  }, null, 8, ["disabled", "min", "max", "step", "allowClear", "value"])
                ])) : v("", !0)
              ], 4)) : e.record.type === "uploadImg" ? (u(), m(F(il), {
                key: 12,
                style: Z(`width:${e.record.options.width}`),
                parentDisabled: e.parentDisabled,
                record: e.record,
                config: e.config,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[19] || (o[19] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["style", "parentDisabled", "record", "config", "value"])) : e.record.type === "uploadFile" ? (u(), m(F(rl), {
                key: 13,
                style: Z(`width:${e.record.options.width}`),
                parentDisabled: e.parentDisabled,
                dynamicData: e.dynamicData,
                config: e.config,
                record: e.record,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[20] || (o[20] = ($) => e.recordItem[e.record.model] = $),
                onChange: i
              }, null, 8, ["style", "parentDisabled", "dynamicData", "config", "record", "value"])) : e.record.type === "treeSelect" ? (u(), m(fl, {
                key: 14,
                placeholder: e.record.options.placeholder,
                multiple: e.record.options.multiple,
                showSearch: e.record.options.showSearch,
                treeCheckable: e.record.options.treeCheckable,
                treeData: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                allowClear: e.record.options.clearable,
                url: e.record.options.url,
                parameter: e.record.options.parameter,
                method: e.record.options.method,
                expandUrl: e.record.options.expandUrl,
                childParams: e.record.options.childParams,
                codeParams: e.record.options.codeParams,
                dataType: e.record.options.dataType,
                onChange: o[21] || (o[21] = ($) => i($, e.record.model)),
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[22] || (o[22] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["placeholder", "multiple", "showSearch", "treeCheckable", "treeData", "disabled", "allowClear", "url", "parameter", "method", "expandUrl", "childParams", "codeParams", "dataType", "value"])) : e.record.type === "cascader" ? (u(), m(cl, {
                key: 15,
                placeholder: e.record.options.placeholder,
                url: e.record.options.url,
                parameter: e.record.options.parameter,
                method: e.record.options.method,
                record: e.record,
                expandUrl: e.record.options.expandUrl,
                childParams: e.record.options.childParams,
                codeParams: e.record.options.codeParams,
                dataType: e.record.options.dataType,
                onChange: o[23] || (o[23] = ($) => i($, e.record.model)),
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[24] || (o[24] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["placeholder", "url", "parameter", "method", "record", "expandUrl", "childParams", "codeParams", "dataType", "value"])) : v("", !0)
            ]),
            _: 1
          }, 8, ["name", "rules", "class"])) : e.record.options.hidden !== !0 && [
            "icon",
            "color",
            "userPop",
            "depart",
            "codeTag",
            "area",
            "countdown"
          ].includes(e.record.type) ? (u(), m(U, {
            key: 1,
            name: e.record.model,
            rules: e.record.rules,
            label: e.record.label,
            "label-col": l.formConfig.layout === "horizontal" ? l.formConfig.labelCol : {},
            "wrapper-col": l.formConfig.layout === "horizontal" ? l.formConfig.wrapperCol : {}
          }, {
            default: d(() => [
              e.record.type === "icon" ? (u(), m(Ne, {
                key: 0,
                record: e.record,
                options: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[25] || (o[25] = ($) => {
                  i($, e.record.model);
                }),
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[26] || (o[26] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["record", "options", "disabled", "placeholder", "value"])) : e.record.type === "color" ? (u(), m(F(Se), {
                key: 1,
                options: e.record.options.options,
                record: e.record,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                showprecolor: e.record.options.showprecolor,
                showhistorycolor: e.record.options.showhistorycolor,
                format: e.record.options.format,
                showPalette: e.record.options.showPalette,
                size: e.record.options.size,
                canMove: e.record.options.canMove,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[27] || (o[27] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["options", "record", "disabled", "placeholder", "showprecolor", "showhistorycolor", "format", "showPalette", "size", "canMove", "value"])) : e.record.type === "userPop" ? (u(), m(F(je), {
                key: 2,
                record: e.record,
                options: e.record.options.options,
                multiple: e.record.options.multiple,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[28] || (o[28] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["record", "options", "multiple", "disabled", "placeholder", "value"])) : e.record.type === "depart" ? (u(), m(F(Re), {
                key: 3,
                record: e.record,
                multi: !0,
                options: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[29] || (o[29] = ($) => {
                  i($, e.record.model);
                }),
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[30] || (o[30] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["record", "options", "disabled", "placeholder", "value"])) : e.record.type === "codeTag" ? (u(), m(Ie, {
                key: 4,
                multi: !0,
                options: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[31] || (o[31] = ($) => {
                  i($, e.record.model);
                }),
                dictCode: "sex",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[32] || (o[32] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["options", "disabled", "placeholder", "value"])) : e.record.type === "area" ? (u(), m(F(He), {
                key: 5,
                record: e.record,
                type: e.record.options.areaType,
                options: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                onChange: o[33] || (o[33] = ($) => {
                  i($, e.record.model);
                }),
                dictCode: "sex",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[34] || (o[34] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["record", "type", "options", "disabled", "placeholder", "value"])) : e.record.type === "countdown" ? (u(), m(J, {
                key: 6,
                options: e.record.options.options,
                disabled: e.parentDisabled || e.record.options.disabled,
                placeholder: e.record.options.placeholder,
                format: "HH:mm:ss:SSS",
                value: e.recordItem[e.record.model],
                "onUpdate:value": o[35] || (o[35] = ($) => e.recordItem[e.record.model] = $)
              }, null, 8, ["options", "disabled", "placeholder", "value"])) : v("", !0)
            ]),
            _: 1
          }, 8, ["name", "rules", "label", "label-col", "wrapper-col"])) : e.record.type === "text" ? (u(), m(U, { key: 2 }, {
            default: d(() => [
              B("div", {
                style: Z({ textAlign: e.record.options.textAlign })
              }, [
                B("label", {
                  class: W({ "ant-form-item-required": e.record.options.showRequiredMark }),
                  textContent: oe(e.record.label)
                }, null, 10, ft)
              ], 4)
            ]),
            _: 1
          })) : e.record.type === "html" ? (u(), L("div", {
            key: 3,
            innerHTML: l.sanitizeHtml(e.record.options.defaultValue)
          }, null, 8, ct)) : (u(), L("div", yt))
        ]),
        _: 1
      }, 8, ["model"]);
    };
  }
}), pt = /* @__PURE__ */ be(vt, [["__scopeId", "data-v-f3f7578b"]]), bt = ["onClick"], gt = /* @__PURE__ */ Object.assign({
  name: "KBatch"
}, {
  __name: "batch",
  props: {
    record: {
      type: Object,
      required: !0
    },
    value: {
      type: null,
      default: null
    },
    dynamicData: {
      type: Object,
      default: () => ({})
    },
    config: {
      type: Object,
      default: () => ({})
    },
    parentDisabled: {
      type: Boolean,
      default: !1
    },
    tableName: {
      type: String,
      default: ""
    },
    formUuid: {
      type: String,
      default: ""
    },
    tableSource: {
      type: null,
      default: null
    }
  },
  emits: ["change", "save"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = N({
      domains: []
    }), r = N(null), V = N(!1);
    ue(
      () => i.value,
      {
        // value 需要深度监听及默认先执行handler函数
        handler(M) {
          o.value.domains = typeof M == "string" && M ? JSON.parse(M) : M || [];
        },
        immediate: !0,
        deep: !0
      }
    ), ue(
      () => i.tableSource,
      {
        handler() {
        },
        immediate: !0,
        deep: !0
      }
    );
    function g() {
      var M = document.querySelectorAll(
        ".ant-table-body-inner"
      );
      M.forEach((n) => {
        tl(() => {
          n.style.maxHeight = parseInt(n.style.maxHeight) - 13 + "px";
        });
      });
    }
    Ve(() => {
      g(), window.addEventListener("resize", g);
    }), Je(() => {
      window.removeEventListener("resize", g);
    });
    const y = le(() => i.record.list.filter((M) => !M.options.hidden).length), T = le(() => {
      let M = [];
      return i.record.options.hideSequence || M.push({
        title: "序号",
        dataIndex: "sequence_index_number",
        width: "60px",
        align: "center"
      }), M.push(
        ...i.record.list.filter((x) => !x.options.hidden).map((x, t) => ({
          title: x.label,
          dataIndex: x.key,
          width: t === i.record.list.length - 1 ? "" : "190px"
        }))
      ), i.record.list.filter(
        (x) => x.options.disabled === !1
      ).length === 0 ? V.value = !0 : (V.value = !1, M.push({
        title: "操作",
        dataIndex: "dynamic-delete-button",
        width: "160px",
        align: "center"
      })), M;
    }), O = le(() => i.record.options.disabled || i.parentDisabled);
    function U(M) {
      return i.record.list.find((n) => n.key === M.dataIndex);
    }
    async function J() {
      try {
        return await r.value.validate(), !0;
      } catch {
        return !1;
      }
    }
    function R() {
      r.value.resetFields();
    }
    function $(M) {
      const n = o.value.domains.indexOf(M);
      n !== -1 && (o.value.domains.splice(n, 1), k());
    }
    function b() {
      let M = {};
      i.record.list.forEach((n) => {
        M[n.model] = "";
      }), o.value.domains.push({
        ...M,
        key: Date.now()
      }), k();
    }
    function w() {
      let M = {
        tableName: i.tableName,
        batchJson: JSON.stringify(o.value.domains),
        type: "否"
      };
      S(M);
    }
    function S(M) {
      M.uuid = i.formUuid, se.post("/form/formFieldJson/save", M).then((n) => {
        n.statusCode === 200 ? (te.success(n.message), te.info("保存成功！"), l("save")) : te.error(n.message);
      });
    }
    function k() {
      l("change", o.value.domains);
    }
    function P(M) {
      if (M.fieldItemModel === "") {
        te.warning("字段不允许为空", 1.5);
        return;
      } else if (M.fieldItemName === "") {
        te.warning("字段名称不允许为空", 1.5);
        return;
      }
    }
    function K(M) {
      return M;
    }
    return p({
      validationSubform: J,
      resetForm: R,
      getColumnItem: U,
      addDomain: b,
      removeDomain: $,
      saveDomains: w,
      saveJson: S,
      handleChange: k,
      handleEditDetail: P,
      multparamsCheck: K
    }), (M, n) => {
      const x = D("a-table"), t = D("a-button"), j = D("a-form");
      return u(), m(j, {
        ref_key: "dynamicValidateFormRef",
        ref: r,
        layout: "inline",
        model: o.value
      }, {
        default: d(() => [
          a(x, {
            class: "batch-table",
            pagination: !1,
            rowKey: (H) => H.key,
            columns: T.value,
            dataSource: o.value.domains,
            bordered: "",
            scroll: {
              x: y.value * 190 + (this.isView ? 0 : 160) + (e.record.options.hideSequence ? 0 : 60),
              y: 240
            }
          }, {
            bodyCell: d(({ column: H, record: I, index: A, text: h }) => [
              H.dataIndex === "sequence_index_number" ? (u(), L(Q, { key: 0 }, [
                C(oe(A + 1), 1)
              ], 64)) : H.dataIndex === "dynamic-delete-button" ? (u(), L("a", {
                key: 1,
                onClick: (_) => $(I)
              }, "删除", 8, bt)) : (u(), m(pt, {
                key: H.dataIndex + "1",
                record: U(H),
                recordItem: I,
                config: e.config,
                parentDisabled: O.value,
                index: A,
                domains: o.value.domains,
                dynamicData: e.dynamicData,
                modelValue: I[U(H).model],
                "onUpdate:modelValue": (_) => I[U(H).model] = _,
                onChange: k,
                isView: V.value
              }, null, 8, ["record", "recordItem", "config", "parentDisabled", "index", "domains", "dynamicData", "modelValue", "onUpdate:modelValue", "isView"]))
            ]),
            _: 1
          }, 8, ["rowKey", "columns", "dataSource", "scroll"]),
          V.value ? v("", !0) : (u(), m(t, {
            key: 0,
            type: "dashed",
            disabled: O.value,
            onClick: b
          }, {
            default: d(() => [
              a(F(dl)),
              n[0] || (n[0] = C("增加 ", -1))
            ]),
            _: 1
          }, 8, ["disabled"])),
          V.value ? v("", !0) : (u(), m(t, {
            key: 1,
            class: "save",
            type: "dashed",
            disabled: O.value,
            onClick: w
          }, {
            default: d(() => [
              a(F(Dl)),
              n[1] || (n[1] = C("保存 ", -1))
            ]),
            _: 1
          }, 8, ["disabled"]))
        ]),
        _: 1
      }, 8, ["model"]);
    };
  }
}), Vt = /* @__PURE__ */ be(gt, [["__scopeId", "data-v-5d24e797"]]), wt = { class: "slider" }, Ct = {
  key: 0,
  class: "number"
}, kt = ["textContent"], ht = ["innerHTML"], $t = { key: 1 }, xt = { key: 2 }, It = { key: 0 }, St = { key: 9 }, Ut = { class: "tips-text" }, Tt = /* @__PURE__ */ Object.assign({
  name: "KFormItem"
}, {
  __name: "index",
  props: {
    // 表单数组
    record: {
      type: Object,
      required: !0
    },
    //数据表名
    tableName: {
      type: String
    },
    //是否是多表单
    isMultiForm: {
      type: String
    },
    // form-item 宽度配置
    formConfig: {
      type: Object,
      required: !0
    },
    config: {
      type: Object,
      default: () => ({})
    },
    dynamicData: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formUuid: {
      type: String
    },
    form: {
      type: Object
    }
  },
  emits: ["change", "handleReset"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = kl("formModel", () => ({})), r = N(null), V = le(() => window.$customComponentList ? window.$customComponentList.map(($) => $.type) : []), g = le(() => {
      if (i.record.rules && i.record.rules[0].vMode === "multi") {
        const $ = (w, S) => {
          const k = i.record.rules[0], P = J(k.vData), K = !S && S !== 0;
          return (k.vRequired ? K && P : K && !P) ? Promise.reject("error") : P ? Promise.resolve() : Promise.reject("error");
        };
        let b = i.record.rules;
        return b[0] = {
          ...i.record.rules[0],
          validator: $
        }, b;
      } else
        return i.record.rules;
    }), y = le(() => {
      const $ = i.record.type;
      return $ === "textarea" ? g.value && g.value[0] && g.value[0].required ? [{ required: !0, message: "必填项" }] : [] : $ === "uploadImg" ? g.value && g.value[0] && g.value[0].required ? [{ required: !0, message: "请上传" }, { validator: R }] : [] : $ === "sequenceNumber" ? [
        {
          validator: (b, w) => {
            let S = null;
            try {
              S = typeof w == "string" ? JSON.parse(w) : w;
            } catch {
              return Promise.reject("格式错误");
            }
            return i.record.options.isAutoComplete ? Promise.resolve() : S ? i.record.rules && i.record.rules[0] && i.record.rules[0].required && (!S.date || !S.number) ? Promise.reject("请输入数值") : S.number && S.number.length !== i.record.options.sequenceNumberLength ? Promise.reject(`请输入${i.record.options.sequenceNumberLength}位的流水编号`) : Promise.resolve() : Promise.reject("格式错误");
          }
        },
        ...i.record.rules || []
      ] : g.value;
    });
    ue(
      () => i.record,
      () => {
        T();
      }
    ), Ve(() => {
      T();
    });
    function T() {
      const $ = i.record && i.record.model;
      if (!$ || $ in o) return;
      const b = i.record.options && i.record.options.defaultValue;
      o[$] = b === void 0 ? "" : b;
    }
    function O() {
      return r.value ? r.value.validationSubform() : !0;
    }
    function U($, b) {
      i.record.options.defaultValue = $, l("change", $, b);
    }
    function J($) {
      const { dataType: b } = $;
      if (b === "key") {
        const { key: w, operator: S, value: k } = $;
        if (!w || !S || S !== "require" && typeof k == "number")
          return !1;
        {
          const P = o;
          switch (S) {
            case "lt":
              return P[w] < k;
            case "le":
              return P[w] <= k;
            case "eq":
              return P[w] == k;
            case "gt":
              return P[w] > k;
            case "ge":
              return P[w] >= k;
            case "ne":
              return P[w] !== k;
            case "require":
              return !!P[w] || P[w] === 0;
          }
        }
      } else if (b === "nodes") {
        const { nodes: w, logic: S } = $;
        if (!S) return !1;
        for (let k = 0; k < w.length; k++) {
          if (J(w[k]) === !1 && S === "and")
            return !1;
          if (J(w[k]) === !0 && S === "or")
            return !0;
        }
        return S === "and";
      }
    }
    function R($, b) {
      return b && b.length > 0 ? Promise.resolve() : Promise.reject("请上传!");
    }
    return p({ validationSubform: O }), ($, b) => {
      const w = D("a-input"), S = D("a-textarea"), k = D("a-input-number"), P = D("a-rate"), K = D("a-switch"), M = D("a-slider"), n = D("a-form-item"), x = D("a-button"), t = D("a-alert"), j = D("a-statistic-countdown"), H = D("a-divider"), I = D("a-col"), A = D("a-row");
      return u(), L("div", null, [
        [
          "input",
          "textarea",
          "date",
          "time",
          "number",
          "radio",
          "checkbox",
          "select",
          "rate",
          "switch",
          "slider",
          "uploadImg",
          "uploadFile",
          "cascader",
          "treeSelect"
        ].includes(e.record.type) && !e.record.options.hidden ? (u(), m(n, {
          key: 0,
          label: e.record.label,
          name: e.record.model,
          rules: y.value,
          "label-col": e.formConfig.layout === "horizontal" ? e.formConfig.labelCol : {},
          "wrapper-col": e.formConfig.layout === "horizontal" ? e.formConfig.wrapperCol : {}
        }, {
          default: d(() => [
            e.record.type === "input" ? (u(), m(w, {
              key: 0,
              style: Z(`width:${e.record.options.width}`),
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              type: e.record.options.type,
              allowClear: e.record.options.clearable,
              maxLength: e.record.options.maxLength,
              addonBefore: e.record.options.prefix,
              addonAfter: e.record.options.suffix,
              onChange: b[0] || (b[0] = (h) => U(h.target.value, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[1] || (b[1] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "disabled", "placeholder", "type", "allowClear", "maxLength", "addonBefore", "addonAfter", "value"])) : e.record.type === "textarea" ? (u(), m(S, {
              key: e.record.key,
              style: Z(`width:${e.record.options.width}`),
              autoSize: {
                minRows: e.record.options.minRows,
                maxRows: e.record.options.maxRows
              },
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              allowClear: e.record.options.clearable,
              maxLength: e.record.options.maxLength,
              rows: 4,
              onChange: b[2] || (b[2] = (h) => U(h.target.value, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[3] || (b[3] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "autoSize", "disabled", "placeholder", "allowClear", "maxLength", "value"])) : e.record.type === "date" ? (u(), m(F(sl), {
              key: 2,
              record: e.record,
              parentDisabled: e.disabled,
              onChange: b[4] || (b[4] = (h) => U(h, e.record.model)),
              allowClear: e.record.options.clearable,
              value: F(o)[e.record.model],
              "onUpdate:value": b[5] || (b[5] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["record", "parentDisabled", "allowClear", "value"])) : e.record.type === "time" ? (u(), m(F(ml), {
              key: 3,
              record: e.record,
              parentDisabled: e.disabled,
              onChange: b[6] || (b[6] = (h) => U(h, e.record.model)),
              allowClear: e.record.options.clearable,
              value: F(o)[e.record.model],
              "onUpdate:value": b[7] || (b[7] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["record", "parentDisabled", "allowClear", "value"])) : e.record.type === "number" ? (u(), m(k, {
              key: 4,
              style: Z(`width:${e.record.options.width} !important`),
              min: e.record.options.min || e.record.options.min === 0 ? e.record.options.min : -1 / 0,
              max: e.record.options.max || e.record.options.max === 0 ? e.record.options.max : 1 / 0,
              disabled: e.disabled || e.record.options.disabled,
              allowClear: e.record.options.clearable,
              step: e.record.options.step,
              precision: e.record.options.precision > 50 || !e.record.options.precision && e.record.options.precision !== 0 ? null : e.record.options.precision,
              placeholder: e.record.options.placeholder,
              onChange: b[8] || (b[8] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[9] || (b[9] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "min", "max", "disabled", "allowClear", "step", "precision", "placeholder", "value"])) : e.record.type === "radio" ? (u(), m(Ie, {
              key: 5,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[10] || (b[10] = (h) => U(h, e.record.model)),
              dataType: e.record.options.dataType,
              url: e.record.options.url,
              dataList: e.record.options.options,
              method: e.record.options.method,
              params: e.record.options.dynamicKey,
              dictCode: e.record.options.dictCode,
              valueFeild: e.record.options.valueFeild,
              textFeild: e.record.options.textFeild,
              allowClear: e.record.options.clearable,
              type: "radio",
              value: F(o)[e.record.model],
              "onUpdate:value": b[11] || (b[11] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "checkbox" ? (u(), m(Pe, {
              key: 6,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[12] || (b[12] = (h) => U(h, e.record.model)),
              dataType: e.record.options.dataType,
              url: e.record.options.url,
              dataList: e.record.options.options,
              method: e.record.options.method,
              params: e.record.options.dynamicKey,
              dictCode: e.record.options.dictCode,
              valueFeild: e.record.options.valueFeild,
              textFeild: e.record.options.textFeild,
              allowClear: e.record.options.clearable,
              type: "checkbox",
              value: F(o)[e.record.model],
              "onUpdate:value": b[13] || (b[13] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueFeild", "textFeild", "allowClear", "value"])) : e.record.type === "rate" ? (u(), m(P, {
              key: 7,
              count: e.record.options.max,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              allowHalf: e.record.options.allowHalf,
              allowClear: e.record.options.clearable,
              onChange: b[14] || (b[14] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[15] || (b[15] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["count", "disabled", "placeholder", "allowHalf", "allowClear", "value"])) : e.record.type === "select" && !e.record.options.multiple ? (u(), m(Ie, {
              key: 8,
              style: Z(`width:${e.record.options.width}`),
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[16] || (b[16] = (h) => U(h, e.record.model)),
              dataType: e.record.options.dataType,
              url: e.record.options.url,
              dataList: e.record.options.options,
              method: e.record.options.method,
              params: e.record.options.dynamicKey,
              dictCode: e.record.options.dictCode,
              valueField: e.record.options.valueField,
              textFeild: e.record.options.textFeild,
              allowClear: e.record.options.clearable,
              showSearch: e.record.options.showSearch,
              type: "select",
              value: F(o)[e.record.model],
              "onUpdate:value": b[17] || (b[17] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "valueField", "textFeild", "allowClear", "showSearch", "value"])) : e.record.type === "select" && e.record.options.multiple ? (u(), m(Pe, {
              key: 9,
              style: Z(`width:${e.record.options.width}`),
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[18] || (b[18] = (h) => U(h, e.record.model)),
              dataType: e.record.options.dataType,
              url: e.record.options.url,
              dataList: e.record.options.options,
              method: e.record.options.method,
              params: e.record.options.dynamicKey,
              dictCode: e.record.options.dictCode,
              allowClear: e.record.options.clearable,
              type: "select",
              value: F(o)[e.record.model],
              "onUpdate:value": b[19] || (b[19] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "disabled", "placeholder", "dataType", "url", "dataList", "method", "params", "dictCode", "allowClear", "value"])) : e.record.type === "switch" ? (u(), m(K, {
              key: 10,
              disabled: e.disabled || e.record.options.disabled,
              onChange: b[20] || (b[20] = (h) => U(h, e.record.model)),
              checked: F(o)[e.record.model],
              "onUpdate:checked": b[21] || (b[21] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["disabled", "checked"])) : e.record.type === "slider" ? (u(), L("div", {
              key: 11,
              style: Z(`width:${e.record.options.width}`),
              class: "slider-box"
            }, [
              B("div", wt, [
                a(M, {
                  disabled: e.disabled || e.record.options.disabled,
                  min: e.record.options.min,
                  max: e.record.options.max,
                  step: e.record.options.step,
                  vertical: e.record.options.vertical,
                  value: F(o)[e.record.model],
                  "onUpdate:value": b[22] || (b[22] = (h) => F(o)[e.record.model] = h)
                }, null, 8, ["disabled", "min", "max", "step", "vertical", "value"])
              ]),
              e.record.options.showInput ? (u(), L("div", Ct, [
                a(k, {
                  style: { width: "100%" },
                  disabled: e.disabled || e.record.options.disabled,
                  min: e.record.options.min,
                  max: e.record.options.max,
                  step: e.record.options.step,
                  onChange: b[23] || (b[23] = (h) => U(h, e.record.model)),
                  value: F(o)[e.record.model],
                  "onUpdate:value": b[24] || (b[24] = (h) => F(o)[e.record.model] = h)
                }, null, 8, ["disabled", "min", "max", "step", "value"])
              ])) : v("", !0)
            ], 4)) : e.record.type === "uploadImg" ? (u(), m(F(il), {
              key: 12,
              ref: "uploadImg",
              style: Z(`width:${e.record.options.width}`),
              parentDisabled: e.disabled,
              record: e.record,
              config: e.config,
              onChange: b[25] || (b[25] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[26] || (b[26] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "parentDisabled", "record", "config", "value"])) : e.record.type === "uploadFile" ? (u(), m(F(rl), {
              key: 13,
              style: Z(`width:${e.record.options.width}`),
              record: e.record,
              config: e.config,
              dynamicData: e.dynamicData,
              parentDisabled: e.disabled,
              onChange: b[27] || (b[27] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[28] || (b[28] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "record", "config", "dynamicData", "parentDisabled", "value"])) : e.record.type === "treeSelect" ? (u(), m(fl, {
              key: 14,
              placeholder: e.record.options.placeholder,
              multiple: e.record.options.multiple,
              showSearch: e.record.options.showSearch,
              treeCheckable: e.record.options.treeCheckable,
              treeData: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              allowClear: e.record.options.clearable,
              url: e.record.options.url,
              parameter: e.record.options.parameter,
              method: e.record.options.method,
              parentKey: e.record.options.parentKey,
              "onUpdate:parentKey": b[29] || (b[29] = (h) => e.record.options.parentKey = h),
              expandUrl: e.record.options.expandUrl,
              childParams: e.record.options.childParams,
              codeParams: e.record.options.codeParams,
              dataType: e.record.options.dataType,
              onChange: b[30] || (b[30] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[31] || (b[31] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["placeholder", "multiple", "showSearch", "treeCheckable", "treeData", "disabled", "allowClear", "url", "parameter", "method", "parentKey", "expandUrl", "childParams", "codeParams", "dataType", "value"])) : e.record.type === "cascader" ? (u(), m(cl, {
              key: 15,
              placeholder: e.record.options.placeholder,
              disabled: e.disabled || e.record.options.disabled,
              allowClear: !0,
              url: e.record.options.url,
              parameter: e.record.options.parameter,
              method: e.record.options.method,
              record: e.record,
              expandUrl: e.record.options.expandUrl,
              childParams: e.record.options.childParams,
              codeParams: e.record.options.codeParams,
              dataType: e.record.options.dataType,
              onChange: b[32] || (b[32] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[33] || (b[33] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["placeholder", "disabled", "url", "parameter", "method", "record", "expandUrl", "childParams", "codeParams", "dataType", "value"])) : v("", !0)
          ]),
          _: 1
        }, 8, ["label", "name", "rules", "label-col", "wrapper-col"])) : e.record.type === "batch" || e.record.type === "editor" ? (u(), m(n, {
          key: 1,
          name: e.record.model,
          rules: y.value,
          label: e.record.options.showLabel ? e.record.label : "",
          "label-col": e.formConfig.layout === "horizontal" && e.record.options.showLabel ? e.formConfig.labelCol : {},
          "wrapper-col": e.formConfig.layout === "horizontal" && e.record.options.showLabel ? e.formConfig.wrapperCol : {}
        }, {
          default: d(() => [
            e.record.type === "batch" ? (u(), m(Vt, {
              key: 0,
              ref_key: "KBatchRef",
              ref: r,
              style: Z(`width:${e.record.options.width}`),
              record: e.record,
              tableName: e.tableName,
              isMultiForm: e.isMultiForm,
              config: e.config,
              parentDisabled: e.disabled,
              dynamicData: e.dynamicData,
              formUuid: e.formUuid,
              tableSource: e.record.options.defaultValue,
              onChange: b[34] || (b[34] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[35] || (b[35] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "record", "tableName", "isMultiForm", "config", "parentDisabled", "dynamicData", "formUuid", "tableSource", "value"])) : (u(), m(F(ql), {
              key: 1,
              ref: "KEditor",
              style: Z(`width:${e.record.options.width}`),
              parentDisabled: e.disabled,
              dynamicData: e.dynamicData,
              height: e.record.options.height,
              placeholder: e.record.options.placeholder,
              onOnchange: b[36] || (b[36] = (h) => {
                U(h, e.record.model);
              }),
              value: F(o)[e.record.model],
              "onUpdate:value": b[37] || (b[37] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "parentDisabled", "dynamicData", "height", "placeholder", "value"]))
          ]),
          _: 1
        }, 8, ["name", "rules", "label", "label-col", "wrapper-col"])) : e.record.type === "button" ? (u(), m(n, { key: 2 }, {
          default: d(() => [
            a(x, {
              disabled: e.disabled || e.record.options.disabled,
              onClick: b[38] || (b[38] = (h) => e.record.options.handle === "submit" ? !1 : e.record.options.handle === "reset" ? $.$emit("handleReset") : e.dynamicData[e.record.options.dynamicFun] ? e.dynamicData[e.record.options.dynamicFun]() : !1),
              type: e.record.options.type,
              ghost: e.record.options.ghost,
              icon: e.record.options.icon ? e.record.options.icon : null,
              shape: e.record.options.shape ? e.record.options.shape : null,
              size: e.record.options.size,
              block: e.record.options.block,
              "html-type": e.record.options.handle === "submit" ? "submit" : void 0,
              textContent: oe(e.record.label)
            }, null, 8, ["disabled", "type", "ghost", "icon", "shape", "size", "block", "html-type", "textContent"])
          ]),
          _: 1
        })) : e.record.type === "alert" ? (u(), m(n, { key: 3 }, {
          default: d(() => [
            a(t, {
              message: e.record.label,
              description: e.record.options.description,
              type: e.record.options.type,
              showIcon: e.record.options.showIcon,
              closable: e.record.options.closable,
              banner: e.record.options.banner
            }, null, 8, ["message", "description", "type", "showIcon", "closable", "banner"])
          ]),
          _: 1
        })) : e.record.type === "text" ? (u(), m(n, { key: 4 }, {
          default: d(() => [
            B("div", {
              style: Z({
                textAlign: e.record.options.textAlign,
                width: e.record.options.width,
                lineHeight: e.record.options.lineHeight
              })
            }, [
              B("label", {
                class: W({
                  "ant-form-item-required": e.record.options.showRequiredMark,
                  "text-bold": e.record.options.textBold,
                  "text-italic": e.record.options.textItalic,
                  "text-decoration": e.record.options.textUnderline,
                  "text-strikethrough": e.record.options.textStrikethrough
                }),
                style: Z({
                  fontSize: e.record.options.textSize + "px !important",
                  color: e.record.options.textColor
                }),
                textContent: oe(e.record.label)
              }, null, 14, kt)
            ], 4)
          ]),
          _: 1
        })) : e.record.type === "html" ? (u(), L("div", {
          key: 5,
          innerHTML: F(et)(e.record.options.defaultValue)
        }, null, 8, ht)) : V.value.includes(e.record.type) ? (u(), m(dt, {
          key: 6,
          record: e.record,
          disabled: e.disabled,
          dynamicData: e.dynamicData,
          onChange: b[39] || (b[39] = (h) => U(h, e.record.model)),
          formConfig: e.formConfig,
          modelValue: F(o)[e.record.model],
          "onUpdate:modelValue": b[40] || (b[40] = (h) => F(o)[e.record.model] = h)
        }, null, 8, ["record", "disabled", "dynamicData", "formConfig", "modelValue"])) : [
          "icon",
          "color",
          "userPop",
          "depart",
          "codeTag",
          "area",
          "countdown"
        ].includes(e.record.type) ? (u(), m(n, {
          key: 7,
          name: e.record.model,
          rules: y.value,
          label: e.record.label,
          "label-col": e.formConfig.layout === "horizontal" ? e.formConfig.labelCol : {},
          "wrapper-col": e.formConfig.layout === "horizontal" ? e.formConfig.wrapperCol : {}
        }, {
          default: d(() => [
            e.record.type === "icon" ? (u(), m(Ne, {
              key: 0,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[41] || (b[41] = (h) => {
                U(h, e.record.model);
              }),
              value: F(o)[e.record.model],
              "onUpdate:value": b[42] || (b[42] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["options", "disabled", "placeholder", "value"])) : e.record.type === "color" ? (u(), m(F(Se), {
              key: 1,
              options: e.record.options.options,
              record: e.record,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              showprecolor: e.record.options.showprecolor,
              showhistorycolor: e.record.options.showhistorycolor,
              format: e.record.options.format,
              showPalette: e.record.options.showPalette,
              size: e.record.options.size,
              canMove: e.record.options.canMove,
              value: F(o)[e.record.model],
              "onUpdate:value": b[43] || (b[43] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["options", "record", "disabled", "placeholder", "showprecolor", "showhistorycolor", "format", "showPalette", "size", "canMove", "value"])) : e.record.type === "userPop" ? (u(), m(F(je), {
              key: 2,
              record: e.record,
              multiple: e.record.options.multiple,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              value: F(o)[e.record.model],
              "onUpdate:value": b[44] || (b[44] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["record", "multiple", "options", "disabled", "placeholder", "value"])) : e.record.type === "depart" ? (u(), m(F(Re), {
              key: 3,
              record: e.record,
              multi: !0,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[45] || (b[45] = (h) => {
                U(h, e.record.model);
              }),
              value: F(o)[e.record.model],
              "onUpdate:value": b[46] || (b[46] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["record", "options", "disabled", "placeholder", "value"])) : e.record.type === "codeTag" ? (u(), m(Ie, {
              key: 4,
              multi: !0,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[47] || (b[47] = (h) => {
                U(h, e.record.model);
              }),
              dictCode: "sex",
              value: F(o)[e.record.model],
              "onUpdate:value": b[48] || (b[48] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["options", "disabled", "placeholder", "value"])) : e.record.type === "area" ? (u(), m(F(He), {
              key: 5,
              record: e.record,
              type: e.record.options.areaType,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              onChange: b[49] || (b[49] = (h) => {
                U(h, e.record.model);
              }),
              dictCode: "sex",
              value: F(o)[e.record.model],
              "onUpdate:value": b[50] || (b[50] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["record", "type", "options", "disabled", "placeholder", "value"])) : e.record.type === "countdown" ? (u(), m(j, {
              key: 6,
              options: e.record.options.options,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              format: "HH:mm:ss:SSS",
              value: F(o)[e.record.model],
              "onUpdate:value": b[51] || (b[51] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["options", "disabled", "placeholder", "value"])) : v("", !0)
          ]),
          _: 1
        }, 8, ["name", "rules", "label", "label-col", "wrapper-col"])) : ["sequenceNumber", "calculator", "associate", "yPosition", "ySearchSelect"].includes(e.record.type) ? (u(), m(n, {
          key: 8,
          name: e.record.model,
          rules: y.value,
          label: e.record.label,
          "label-col": e.formConfig.layout === "horizontal" ? e.formConfig.labelCol : {},
          "wrapper-col": e.formConfig.layout === "horizontal" ? e.formConfig.wrapperCol : {}
        }, {
          default: d(() => [
            e.record.type === "sequenceNumber" ? (u(), m(Jl, ge({ key: 0 }, $.$attrs, {
              style: `width:${e.record.options.width}`,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              type: e.record.options.type,
              allowClear: e.record.options.clearable,
              model: e.record.model,
              isAutoComplete: e.record.options.isAutoComplete,
              sequenceNumberLength: e.record.options.sequenceNumberLength,
              sequenceNumberPrefix: e.record.options.sequenceNumberPrefix,
              inputYear: e.record.options.inputYear,
              inputMonth: e.record.options.inputMonth,
              inputDay: e.record.options.inputDay,
              tableName: e.tableName,
              onChange: b[52] || (b[52] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[53] || (b[53] = (h) => F(o)[e.record.model] = h)
            }), null, 16, ["style", "disabled", "placeholder", "type", "allowClear", "model", "isAutoComplete", "sequenceNumberLength", "sequenceNumberPrefix", "inputYear", "inputMonth", "inputDay", "tableName", "value"])) : v("", !0),
            e.record.type === "calculator" ? (u(), L("span", $t, " 计算式：" + oe(e.record.options.defaultValue), 1)) : v("", !0),
            e.record.type === "associate" ? (u(), L("span", xt, [
              e.record.options.defaultValue.value ? (u(), L("span", It, oe(e.record.options.defaultValue.value), 1)) : v("", !0)
            ])) : v("", !0),
            e.record.type === "yPosition" ? (u(), m(Kl, {
              key: 3,
              style: Z(`width:${e.record.options.width}`),
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              type: e.record.options.type,
              allowClear: e.record.options.clearable,
              maxLength: e.record.options.maxLength,
              addonBefore: e.record.options.prefix,
              addonAfter: e.record.options.suffix,
              markOnly: e.record.options.markOnly,
              onChange: b[54] || (b[54] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[55] || (b[55] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "disabled", "placeholder", "type", "allowClear", "maxLength", "addonBefore", "addonAfter", "markOnly", "value"])) : v("", !0),
            e.record.type === "ySearchSelect" ? (u(), m(zl, {
              key: 4,
              style: Z(`width:${e.record.options.width}`),
              keyName: e.record.options.keyName,
              labelName: e.record.options.labelName,
              valueName: e.record.options.valueName,
              params: JSON.parse(e.record.options.params || "{}"),
              isPostSelected: e.record.options.isPostSelected,
              searchKeyName: e.record.options.searchKeyName,
              url: e.record.options.url,
              method: e.record.options.method,
              selectType: e.record.options.selectType,
              disabled: e.disabled || e.record.options.disabled,
              placeholder: e.record.options.placeholder,
              type: e.record.options.type,
              allowClear: e.record.options.clearable,
              onChange: b[56] || (b[56] = (h) => U(h, e.record.model)),
              value: F(o)[e.record.model],
              "onUpdate:value": b[57] || (b[57] = (h) => F(o)[e.record.model] = h)
            }, null, 8, ["style", "keyName", "labelName", "valueName", "params", "isPostSelected", "searchKeyName", "url", "method", "selectType", "disabled", "placeholder", "type", "allowClear", "value"])) : v("", !0)
          ]),
          _: 1
        }, 8, ["name", "rules", "label", "label-col", "wrapper-col"])) : (u(), L("div", St, [
          e.record.type === "divider" ? (u(), m(H, {
            key: 0,
            orientation: e.record.options.orientation,
            dashed: e.record.options.dashed
          }, {
            default: d(() => [
              C(oe(e.record.options.text || e.record.label), 1)
            ]),
            _: 1
          }, 8, ["orientation", "dashed"])) : v("", !0)
        ])),
        e.record.options && e.record.options.tips && !e.record.options.hidden ? (u(), m(A, {
          key: 10,
          type: "flex",
          align: "middle",
          class: "tips-box"
        }, {
          default: d(() => [
            a(I, { span: 4 }),
            a(I, { span: 18 }, {
              default: d(() => [
                a(F(Ml), { class: "tips-icon" }),
                B("span", Ut, oe(e.record.options.tips), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : v("", !0)
      ]);
    };
  }
}), ze = /* @__PURE__ */ be(Tt, [["__scopeId", "data-v-a486232e"]]), Dt = { class: "form-item-box" }, Mt = {
  __name: "formNode",
  props: {
    record: {
      type: Object,
      required: !0
    },
    selectItem: {
      type: Object,
      default: () => {
      }
    },
    config: {
      type: Object,
      required: !0
    },
    hideModel: {
      type: Boolean,
      default: !1
    },
    isMult: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    return (p, s) => {
      const i = D("a-popconfirm");
      return u(), L("div", {
        class: W(["drag-move-box", {
          active: e.record.model && e.record.key === e.selectItem.key,
          "form-check-has-model-bg": !e.record.model,
          "form-check-has-model-active": !e.record.model && e.record.key === e.selectItem.key
        }]),
        onClick: s[2] || (s[2] = fe((l) => p.$emit("handleSelectItem", e.record), ["stop"]))
      }, [
        B("div", Dt, [
          a(ze, {
            formConfig: e.config,
            record: e.record
          }, null, 8, ["formConfig", "record"])
        ]),
        e.isMult ? v("", !0) : (u(), L("div", {
          key: 0,
          class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
          onClick: s[0] || (s[0] = fe((l) => p.$emit("handleCopy"), ["stop"]))
        }, [
          a(F(ke))
        ], 2)),
        e.record.options.sortValue ? (u(), L("div", {
          key: 1,
          class: W(["sort", e.record.key === e.selectItem.key ? "active" : "unactivated"])
        }, " 排序顺位：" + oe(e.record.options.sortValue), 3)) : v("", !0),
        a(i, {
          placement: "bottomRight",
          "ok-text": "是",
          "cancel-text": "否",
          onConfirm: s[1] || (s[1] = (l) => p.$emit("handleDelete"))
        }, {
          title: d(() => [...s[3] || (s[3] = [
            B("p", null, "是否删除该组件？", -1)
          ])]),
          default: d(() => [
            B("div", {
              class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
            }, [
              a(F(pe))
            ], 2)
          ]),
          _: 1
        })
      ], 2);
    };
  }
}, Xe = /* @__PURE__ */ be(Mt, [["__scopeId", "data-v-574e5122"]]), Ft = {
  key: 0,
  style: { width: "100%", color: "#999", "text-align": "center", "font-size": "14px" }
}, Ot = { class: "grid-col" }, Pt = { class: "grid-col" }, At = ["colspan", "rowspan", "onContextmenu"], Nt = { class: "grid-col" }, jt = { class: "grid-col" }, Rt = /* @__PURE__ */ Object.assign({
  name: "layoutItem"
}, {
  __name: "layoutItem",
  props: {
    record: {
      type: Object,
      required: !0
    },
    selectItem: {
      type: Object,
      required: !0
    },
    config: {
      type: Object,
      required: !0
    },
    startType: {
      type: String,
      required: !0
    },
    insertAllowedType: {
      type: Array,
      required: !0
    },
    hideModel: {
      type: Boolean,
      default: !1
    }
  },
  emits: [
    "handleShowRightMenu",
    "handleSelectItem",
    "handleColAdd",
    "handleCopy",
    "handleDelete",
    "dragStart"
  ],
  setup(e, { emit: p }) {
    const s = e, i = p, l = le(() => s.insertAllowedType.includes(s.startType));
    function o(g, y, T, O) {
      i("handleShowRightMenu", g, y, T, O);
    }
    function r(g, y) {
      i("handleSelectItem", g, y);
    }
    function V(g, y) {
      i("handleColAdd", g, y);
    }
    return (g, y) => {
      const T = D("a-popconfirm"), O = D("layoutItem", !0), U = D("a-tab-pane"), J = D("a-tabs"), R = D("a-col"), $ = D("a-row"), b = D("a-card");
      return u(), L("div", {
        class: W({
          "layout-width": ["grid", "table", "card", "divider", "html"].includes(
            e.record.type
          )
        })
      }, [
        e.record.type === "batch" ? (u(), L("div", {
          key: 0,
          class: W(["batch-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[8] || (y[8] = fe((w) => r(e.record, e.record.options.tableName), ["stop"]))
        }, [
          y[52] || (y[52] = B("div", { class: "batch-label" }, "动态表格", -1)),
          a(F(he), {
            class: "draggable-box",
            modelValue: e.record.list,
            "onUpdate:modelValue": y[3] || (y[3] = (w) => e.record.list = w),
            group: l.value ? "form-draggable" : "",
            "ghost-class": "moving",
            animation: 180,
            handle: ".drag-move",
            "item-key": (w) => w.key,
            onStart: y[4] || (y[4] = (w) => g.$emit("dragStart", w, e.record.list)),
            onAdd: y[5] || (y[5] = (w) => g.$emit("handleColAdd", w, e.record.list))
          }, {
            footer: d(() => [
              e.record.list.length === 0 ? (u(), L("p", Ft, " 请将组件拖拽到此处（可拖拽多个组件） ")) : v("", !0)
            ]),
            item: d(({ element: w }) => [
              a(Xe, {
                class: "drag-move",
                selectItem: e.selectItem,
                record: w,
                hideModel: e.hideModel,
                config: e.config,
                onHandleSelectItem: y[0] || (y[0] = (S) => {
                  r(S, e.record.options.tableName);
                }),
                onHandleColAdd: V,
                onHandleCopy: y[1] || (y[1] = (S) => g.$emit("handleCopy")),
                onHandleShowRightMenu: o,
                onHandleDelete: y[2] || (y[2] = (S) => g.$emit("handleDelete"))
              }, null, 8, ["selectItem", "record", "hideModel", "config"])
            ]),
            _: 1
          }, 8, ["modelValue", "group", "item-key"]),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[6] || (y[6] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[7] || (y[7] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[51] || (y[51] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "tabs" ? (u(), L("div", {
          key: 1,
          class: W(["grid-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[13] || (y[13] = fe((w) => r(e.record), ["stop"]))
        }, [
          a(J, {
            class: "grid-row",
            "default-active-key": 0,
            tabBarGutter: e.record.options.tabBarGutter || null,
            type: e.record.options.type,
            size: e.record.options.size,
            tabPosition: e.record.options.tabPosition,
            animated: e.record.options.animated
          }, {
            default: d(() => [
              (u(!0), L(Q, null, ne(e.record.columns, (w, S) => (u(), m(U, {
                key: S,
                tab: w.label
              }, {
                default: d(() => [
                  B("div", Ot, [
                    a(F(he), {
                      class: "draggable-box",
                      modelValue: w.list,
                      "onUpdate:modelValue": (k) => w.list = k,
                      group: "form-draggable",
                      "ghost-class": "moving",
                      animation: 180,
                      handle: ".drag-move",
                      "item-key": (k) => k.key,
                      onStart: (k) => g.$emit("dragStart", k, w.list),
                      onAdd: (k) => g.$emit("handleColAdd", k, w.list)
                    }, {
                      item: d(({ element: k }) => [
                        a(O, {
                          class: "drag-move",
                          selectItem: e.selectItem,
                          startType: e.startType,
                          insertAllowedType: e.insertAllowedType,
                          record: k,
                          hideModel: e.hideModel,
                          config: e.config,
                          onHandleSelectItem: r,
                          onHandleColAdd: V,
                          onHandleCopy: y[9] || (y[9] = (P) => g.$emit("handleCopy")),
                          onHandleShowRightMenu: o,
                          onHandleDelete: y[10] || (y[10] = (P) => g.$emit("handleDelete"))
                        }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "item-key", "onStart", "onAdd"])
                  ])
                ]),
                _: 2
              }, 1032, ["tab"]))), 128))
            ]),
            _: 1
          }, 8, ["tabBarGutter", "type", "size", "tabPosition", "animated"]),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[11] || (y[11] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[12] || (y[12] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[53] || (y[53] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "grid" ? (u(), L("div", {
          key: 2,
          class: W(["grid-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[18] || (y[18] = fe((w) => r(e.record), ["stop"]))
        }, [
          a($, ge({
            class: "grid-row",
            gutter: e.record.options.gutter || 0
          }, {
            type: e.record.options.type === "default" ? void 0 : "flex",
            align: e.record.options.type === "default" ? void 0 : e.record.options.align,
            justify: e.record.options.type === "default" ? void 0 : e.record.options.justify
          }), {
            default: d(() => [
              (u(!0), L(Q, null, ne(e.record.columns, (w, S) => (u(), m(R, {
                class: "grid-col",
                key: S,
                span: w.span || 0
              }, {
                default: d(() => [
                  a(F(he), {
                    class: "draggable-box",
                    modelValue: w.list,
                    "onUpdate:modelValue": (k) => w.list = k,
                    group: "form-draggable",
                    "ghost-class": "moving",
                    animation: 180,
                    handle: ".drag-move",
                    "item-key": (k) => k.key,
                    onStart: (k) => g.$emit("dragStart", k, w.list),
                    onAdd: (k) => g.$emit("handleColAdd", k, w.list)
                  }, {
                    item: d(({ element: k }) => [
                      a(O, {
                        class: "drag-move",
                        selectItem: e.selectItem,
                        startType: e.startType,
                        insertAllowedType: e.insertAllowedType,
                        record: k,
                        hideModel: e.hideModel,
                        config: e.config,
                        onHandleSelectItem: r,
                        onHandleColAdd: V,
                        onHandleCopy: y[14] || (y[14] = (P) => g.$emit("handleCopy")),
                        onHandleShowRightMenu: o,
                        onHandleDelete: y[15] || (y[15] = (P) => g.$emit("handleDelete"))
                      }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "item-key", "onStart", "onAdd"])
                ]),
                _: 2
              }, 1032, ["span"]))), 128))
            ]),
            _: 1
          }, 16, ["gutter"]),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[16] || (y[16] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[17] || (y[17] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[54] || (y[54] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "card" ? (u(), L("div", {
          key: 3,
          class: W(["grid-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[26] || (y[26] = fe((w) => r(e.record), ["stop"]))
        }, [
          a(b, {
            class: "grid-row",
            title: e.record.label,
            bordered: e.record.options.bordered ? e.record.options.bordered : !1
          }, {
            default: d(() => [
              B("div", Pt, [
                a(F(he), {
                  class: "draggable-box",
                  modelValue: e.record.list,
                  "onUpdate:modelValue": y[21] || (y[21] = (w) => e.record.list = w),
                  group: "form-draggable",
                  "ghost-class": "moving",
                  animation: 180,
                  handle: ".drag-move",
                  "item-key": (w) => w.key,
                  onStart: y[22] || (y[22] = (w) => g.$emit("dragStart", w, e.record.list)),
                  onAdd: y[23] || (y[23] = (w) => g.$emit("handleColAdd", w, e.record.list))
                }, {
                  item: d(({ element: w }) => [
                    a(O, {
                      class: "drag-move",
                      selectItem: e.selectItem,
                      startType: e.startType,
                      insertAllowedType: e.insertAllowedType,
                      record: w,
                      hideModel: e.hideModel,
                      config: e.config,
                      onHandleSelectItem: r,
                      onHandleColAdd: V,
                      onHandleCopy: y[19] || (y[19] = (S) => g.$emit("handleCopy")),
                      onHandleShowRightMenu: o,
                      onHandleDelete: y[20] || (y[20] = (S) => g.$emit("handleDelete"))
                    }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
                  ]),
                  _: 1
                }, 8, ["modelValue", "item-key"])
              ])
            ]),
            _: 1
          }, 8, ["title", "bordered"]),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[24] || (y[24] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[25] || (y[25] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[55] || (y[55] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "table" ? (u(), L("div", {
          key: 4,
          class: W(["table-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[31] || (y[31] = fe((w) => r(e.record), ["stop"]))
        }, [
          B("table", {
            class: W(["table-layout kk-table-9136076486841527", {
              bright: e.record.options.bright,
              small: e.record.options.small,
              bordered: e.record.options.bordered,
              formBorder: e.record.options.formBorder
            }]),
            style: Z(e.record.options.customStyle)
          }, [
            (u(!0), L(Q, null, ne(e.record.trs, (w, S) => (u(), L("tr", { key: S }, [
              (u(!0), L(Q, null, ne(w.tds, (k, P) => ae((u(), L("td", {
                class: "table-td",
                key: P,
                colspan: k.colspan,
                rowspan: k.rowspan,
                onContextmenu: fe((K) => g.$emit("handleShowRightMenu", K, e.record, S, P), ["prevent"])
              }, [
                a(F(he), {
                  class: "draggable-box",
                  modelValue: k.list,
                  "onUpdate:modelValue": (K) => k.list = K,
                  group: "form-draggable",
                  "ghost-class": "moving",
                  animation: 180,
                  handle: ".drag-move",
                  "item-key": (K) => K.key,
                  onStart: (K) => g.$emit("dragStart", K, k.list),
                  onAdd: (K) => g.$emit("handleColAdd", K, k.list)
                }, {
                  item: d(({ element: K }) => [
                    a(O, {
                      class: "drag-move",
                      selectItem: e.selectItem,
                      startType: e.startType,
                      insertAllowedType: e.insertAllowedType,
                      record: K,
                      hideModel: e.hideModel,
                      config: e.config,
                      onHandleSelectItem: r,
                      onHandleColAdd: V,
                      onHandleCopy: y[27] || (y[27] = (M) => g.$emit("handleCopy")),
                      onHandleShowRightMenu: o,
                      onHandleDelete: y[28] || (y[28] = (M) => g.$emit("handleDelete"))
                    }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
                  ]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue", "item-key", "onStart", "onAdd"])
              ], 40, At)), [
                [de, k.colspan && k.rowspan]
              ])), 128))
            ]))), 128))
          ], 6),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[29] || (y[29] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[30] || (y[30] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[56] || (y[56] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "nestedColumn" ? (u(), L("div", {
          key: 5,
          class: W(["grid-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[39] || (y[39] = fe((w) => r(e.record), ["stop"]))
        }, [
          C(" - 多级表头：" + oe(e.record.options.colName) + " start - ", 1),
          B("div", Nt, [
            a(F(he), {
              class: "draggable-box",
              modelValue: e.record.list,
              "onUpdate:modelValue": y[34] || (y[34] = (w) => e.record.list = w),
              group: "form-draggable",
              "ghost-class": "moving",
              animation: 180,
              handle: ".drag-move",
              "item-key": (w) => w.key,
              onStart: y[35] || (y[35] = (w) => g.$emit("dragStart", w, e.record.list)),
              onAdd: y[36] || (y[36] = (w) => g.$emit("handleColAdd", w, e.record.list))
            }, {
              item: d(({ element: w }) => [
                a(O, {
                  class: "drag-move",
                  selectItem: e.selectItem,
                  startType: e.startType,
                  insertAllowedType: e.insertAllowedType,
                  record: w,
                  hideModel: e.hideModel,
                  config: e.config,
                  onHandleSelectItem: r,
                  onHandleColAdd: V,
                  onHandleCopy: y[32] || (y[32] = (S) => g.$emit("handleCopy")),
                  onHandleShowRightMenu: o,
                  onHandleDelete: y[33] || (y[33] = (S) => g.$emit("handleDelete"))
                }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
              ]),
              _: 1
            }, 8, ["modelValue", "item-key"])
          ]),
          C(" - 多级表头：" + oe(e.record.options.colName) + " end - ", 1),
          e.record.options.sortValue ? (u(), L("div", {
            key: 0,
            class: W(["sort", e.record.key === e.selectItem.key ? "active" : "unactivated"])
          }, " 排序顺位：" + oe(e.record.options.sortValue), 3)) : v("", !0),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[37] || (y[37] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[38] || (y[38] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[57] || (y[57] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : e.record.type === "hidden" ? (u(), L("div", {
          key: 6,
          class: W(["grid-box", { active: e.record.key === e.selectItem.key }]),
          onClick: y[47] || (y[47] = fe((w) => r(e.record), ["stop"]))
        }, [
          y[59] || (y[59] = C(" - 隐藏表单字段 start - ", -1)),
          B("div", jt, [
            a(F(he), {
              class: "draggable-box",
              modelValue: e.record.list,
              "onUpdate:modelValue": y[42] || (y[42] = (w) => e.record.list = w),
              group: "form-draggable",
              "ghost-class": "moving",
              animation: 180,
              handle: ".drag-move",
              "item-key": (w) => w.key,
              onStart: y[43] || (y[43] = (w) => g.$emit("dragStart", w, e.record.list)),
              onAdd: y[44] || (y[44] = (w) => g.$emit("handleColAdd", w, e.record.list))
            }, {
              item: d(({ element: w }) => [
                a(O, {
                  class: "drag-move",
                  selectItem: e.selectItem,
                  startType: e.startType,
                  insertAllowedType: e.insertAllowedType,
                  record: w,
                  hideModel: e.hideModel,
                  config: e.config,
                  onHandleSelectItem: r,
                  onHandleColAdd: V,
                  onHandleCopy: y[40] || (y[40] = (S) => g.$emit("handleCopy")),
                  onHandleShowRightMenu: o,
                  onHandleDelete: y[41] || (y[41] = (S) => g.$emit("handleDelete"))
                }, null, 8, ["selectItem", "startType", "insertAllowedType", "record", "hideModel", "config"])
              ]),
              _: 1
            }, 8, ["modelValue", "item-key"])
          ]),
          y[60] || (y[60] = C(" - 隐藏表单字段 end - ", -1)),
          B("div", {
            class: W(["copy", e.record.key === e.selectItem.key ? "active" : "unactivated"]),
            onClick: y[45] || (y[45] = fe((w) => g.$emit("handleCopy"), ["stop"]))
          }, [
            a(F(ke))
          ], 2),
          a(T, {
            placement: "bottomRight",
            "ok-text": "是",
            "cancel-text": "否",
            onConfirm: y[46] || (y[46] = (w) => g.$emit("handleDelete"))
          }, {
            title: d(() => [...y[58] || (y[58] = [
              B("p", null, "是否删除该组件？", -1)
            ])]),
            default: d(() => [
              B("div", {
                class: W(["delete", e.record.key === e.selectItem.key ? "active" : "unactivated"])
              }, [
                a(F(pe))
              ], 2)
            ]),
            _: 1
          })
        ], 2)) : (u(), m(Xe, {
          key: e.record.key,
          selectItem: e.selectItem,
          record: e.record,
          config: e.config,
          hideModel: e.hideModel,
          onHandleSelectItem: r,
          onHandleCopy: y[48] || (y[48] = (w) => g.$emit("handleCopy")),
          onHandleDelete: y[49] || (y[49] = (w) => g.$emit("handleDelete")),
          onHandleShowRightMenu: y[50] || (y[50] = (w) => g.$emit("handleShowRightMenu"))
        }, null, 8, ["selectItem", "record", "config", "hideModel"]))
      ], 2);
    };
  }
}), Ht = /* @__PURE__ */ be(Rt, [["__scopeId", "data-v-bca3cb62"]]), Lt = { class: "form-panel" }, Bt = { class: "hint-text" }, yl = /* @__PURE__ */ Object.assign({
  name: "KCenter"
}, {
  __name: "formComponentPanel",
  props: {
    noModel: {
      type: Array,
      required: !0
    },
    startType: {
      type: String,
      required: !0
    },
    data: {
      type: Object,
      required: !0
    },
    selectItem: {
      type: Object,
      default: () => {
      }
    },
    hideModel: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["handleSetSelectItem"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = N({}), r = N([
      "input",
      "textarea",
      "number",
      "select",
      "checkbox",
      "radio",
      "date",
      "time",
      "rate",
      "slider",
      "uploadFile",
      "uploadImg",
      "cascader",
      "treeSelect",
      "switch",
      "text",
      "html"
    ]), V = N({}), g = N(!1), y = N(0), T = N(0), O = N(0), U = N(0), J = N([]);
    function R(j) {
      const H = j.newIndex, I = JSON.stringify(i.data.list);
      i.data.list = JSON.parse(I), delete i.data.list[H].icon, delete i.data.list[H].component;
      const A = i.data.list[H], h = (A.type || "item") + "_" + (/* @__PURE__ */ new Date()).getTime() + "_" + Math.random().toString(36).slice(2, 7);
      A.key = h, i.noModel.includes(A.type) || (A.model = h), l("handleSetSelectItem", i.data.list[H], 1);
    }
    function $(j, H, I = !1) {
      const A = j.newIndex, h = H[A].type + "_" + (/* @__PURE__ */ new Date()).getTime();
      if (H[A].key === "" || I) {
        if (H[A] = {
          ...H[A],
          key: h,
          model: h,
          oldModel: h
        }, i.noModel.includes(H[A].type) && delete H[A].model, typeof H[A].options < "u") {
          const q = JSON.stringify(
            H[A].options
          );
          H[A].options = JSON.parse(q);
        }
        if (typeof H[A].rules < "u") {
          const q = JSON.stringify(H[A].rules);
          H[A].rules = JSON.parse(q);
        }
        if (typeof H[A].list < "u" && (H[A].list = []), typeof H[A].columns < "u") {
          const q = JSON.stringify(
            H[A].columns
          );
          H[A].columns = JSON.parse(q), H[A].columns.forEach((Y) => {
            Y.list = [];
          });
        }
        if (H[A].type === "table") {
          const q = JSON.stringify(H[A].trs);
          H[A].trs = JSON.parse(q), H[A].trs.forEach((Y) => {
            Y.tds.forEach((ce) => {
              ce.list = [];
            });
          });
        }
      }
      const _ = JSON.stringify(H[A]);
      H[A] = JSON.parse(_), l("handleSetSelectItem", H[A], 1);
    }
    function b(j, H) {
      const I = H || i.data.list, A = I && I[j.oldIndex];
      A && l("handleSetSelectItem", A);
    }
    function w(j, H) {
      l("handleSetSelectItem", j, H);
    }
    function S(j = !0, H) {
      const I = (A) => {
        A.forEach((h, _) => {
          if (h.key === i.selectItem.key) {
            j ? A.splice(_ + 1, 0, h) : A.splice(_ + 1, 0, H);
            const q = {
              newIndex: _ + 1
            };
            $(q, A, !0);
            return;
          }
          if (h.type === "grid" || h.type === "tabs")
            h.columns.forEach((q) => {
              I(q.list);
            });
          else if (h.type === "card" || h.type === "nestedColumn" || h.type === "hidden")
            I(h.list);
          else if (h.type === "batch") {
            if (!j && !r.value.includes(H.type))
              return !1;
            I(h.list);
          }
          h.type === "table" && h.trs.forEach((q) => {
            q.tds.forEach((Y) => {
              I(Y.list);
            });
          });
        });
      };
      I(i.data.list);
    }
    function k() {
      const j = (H) => (H = H.filter((I, A) => ((I.type === "grid" || I.type === "tabs") && I.columns.forEach((h) => {
        h.list = j(h.list);
      }), (I.type === "card" || I.type === "batch" || I.type === "nestedColumn" || I.type === "hidden") && (I.list = j(I.list)), I.type === "table" && I.trs.forEach((h) => {
        h.tds.forEach((_) => {
          _.list = j(_.list);
        });
      }), I.key !== i.selectItem.key ? !0 : (w(H[A], 0), !1))), H);
      i.data.list = j(i.data.list);
    }
    function P() {
      if (V.value.trs.length - V.value.trs[O.value].tds[U.value].rowspan <= O.value)
        return te.error("当前是最后一行，无法向下合并"), !1;
      const j = V.value.trs[O.value].tds[U.value].rowspan;
      if (V.value.trs[O.value].tds[U.value].colspan !== V.value.trs[O.value + j].tds[U.value].colspan)
        return te.error("当前表格无法向下合并"), !1;
      const H = V.value.trs[O.value + j].tds[U.value].rowspan;
      V.value.trs[O.value].tds[U.value].rowspan = j + H, V.value.trs[O.value + j].tds[U.value].rowspan = 0, V.value.trs[O.value + j].tds[U.value].list = [];
    }
    function K() {
      if (V.value.trs[O.value].tds.map((I) => I.colspan).reduce(function(I, A) {
        return I + A;
      }) - V.value.trs[O.value].tds[U.value].colspan <= U.value)
        return te.error("当前是最后一列，无法向右合并"), !1;
      const H = V.value.trs[O.value].tds[U.value].colspan;
      if (V.value.trs[O.value].tds[U.value].rowspan !== V.value.trs[O.value].tds[U.value + H].rowspan)
        return te.error("当前表格无法向右合并"), !1;
      V.value.trs[O.value].tds[U.value].colspan += V.value.trs[O.value].tds[U.value + H].colspan, V.value.trs[O.value].tds[U.value + H].colspan = 0, V.value.trs[O.value].tds[U.value + H].list = [];
    }
    function M() {
      V.value.trs.forEach((j) => {
        j.tds.splice(U.value + 1, 0, {
          colspan: 1,
          rowspan: 1,
          list: []
        });
      });
    }
    function n() {
      const j = V.value.trs[0].tds.map((I) => I.colspan).reduce(function(I, A) {
        return I + A;
      }), H = { tds: [] };
      for (let I = 0; I < j; I++)
        H.tds.push({
          colspan: 1,
          rowspan: 1,
          list: []
        });
      V.value.trs.splice(O.value + 1, 0, H);
    }
    function x(j, H, I, A) {
      return j.stopPropagation(), g.value = !0, y.value = j.clientY, T.value = j.clientX, J.value = [H], V.value = H, O.value = I, U.value = A, !1;
    }
    function t() {
      g.value = !1;
    }
    return Ve(() => {
      document.addEventListener("click", t, !0), document.addEventListener(
        "contextmenu",
        t,
        !0
      );
    }), Je(() => {
      document.removeEventListener("click", t, !0), document.removeEventListener(
        "contextmenu",
        t,
        !0
      );
    }), p({ handleCopy: S, handleColAdd: $, deepClone: R, handleSelectItem: w }), (j, H) => {
      const I = D("a-form");
      return u(), L("div", Lt, [
        ae(B("p", Bt, " 从左侧选择控件添加 ", 512), [
          [de, e.data.list.length === 0]
        ]),
        a(I, {
          class: "a-form-box k-form-build",
          model: o.value,
          layout: e.data.config.layout,
          labelAlign: e.data.config.labelAlign,
          hideRequiredMark: e.data.config.hideRequiredMark,
          style: Z(e.data.config.customStyle)
        }, {
          default: d(() => [
            a(F(he), {
              tag: "div",
              class: "draggable-box",
              style: { width: "100%" },
              "item-key": "key",
              group: "form-draggable",
              "ghost-class": "moving",
              animation: 180,
              handle: ".drag-move",
              modelValue: e.data.list,
              "onUpdate:modelValue": H[0] || (H[0] = (A) => e.data.list = A),
              onAdd: R,
              onStart: b
            }, {
              item: d(({ element: A, index: h }) => [
                a(Ht, {
                  class: "drag-move",
                  record: A,
                  config: e.data.config,
                  selectItem: e.selectItem,
                  startType: e.startType,
                  insertAllowedType: r.value,
                  hideModel: e.hideModel,
                  onDragStart: b,
                  onHandleSelectItem: w,
                  onHandleCopy: S,
                  onHandleDelete: k,
                  onHandleColAdd: $,
                  onHandleShowRightMenu: x
                }, null, 8, ["record", "config", "selectItem", "startType", "insertAllowedType", "hideModel"])
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }, 8, ["model", "layout", "labelAlign", "hideRequiredMark", "style"]),
        ae(B("div", {
          style: Z({ top: y.value + "px", left: T.value + "px" }),
          class: "right-menu"
        }, [
          B("ul", null, [
            B("li", { onClick: P }, [
              a(F(Fl)),
              H[1] || (H[1] = C("向下合并 ", -1))
            ]),
            B("li", { onClick: K }, [
              a(F(Ol)),
              H[2] || (H[2] = C("向右合并 ", -1))
            ]),
            B("li", { onClick: M }, [
              a(F(Pl)),
              H[3] || (H[3] = C("增加一列 ", -1))
            ]),
            B("li", { onClick: n }, [
              a(F(Al)),
              H[4] || (H[4] = C("增加一行 ", -1))
            ])
          ])
        ], 4), [
          [de, g.value]
        ])
      ]);
    };
  }
}), qt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yl
}, Symbol.toStringTag, { value: "Module" })), Jt = {
  key: 0,
  class: "copy-btn-box-9136076486841527"
}, Fe = /* @__PURE__ */ hl({
  name: "PreviewCode",
  __name: "index",
  props: {
    fileFormat: { default: "json" },
    editorJson: { default: "" },
    showFootBtn: { type: Boolean, default: !0 },
    height: { default: "570px" }
  },
  setup(e) {
    const p = e;
    N(!1);
    const s = N("");
    function i(r, V = `demo.${p.fileFormat}`) {
      let g = "data:text/csv;charset=utf-8,";
      g += r;
      const y = encodeURI(g), T = document.createElement("a");
      T.setAttribute("href", y), T.setAttribute("download", V), T.click();
    }
    function l() {
      i(p.editorJson);
    }
    async function o() {
      try {
        await navigator.clipboard.writeText(p.editorJson ? p.editorJson : s.value), te.success("复制成功");
      } catch {
        te.error("复制失败");
      }
    }
    return (r, V) => {
      const g = D("a-textarea"), y = D("a-button");
      return u(), L("div", null, [
        B("div", {
          class: "json-box-9136076486841527",
          style: Z({ height: e.height })
        }, [
          a(g, {
            value: e.editorJson ? e.editorJson : s.value,
            style: Z({ height: "100%", minHeight: e.height, fontFamily: "monospace", fontSize: "12px" }),
            readonly: ""
          }, null, 8, ["value", "style"])
        ], 4),
        e.showFootBtn ? (u(), L("div", Jt, [
          a(y, {
            onClick: o,
            type: "primary",
            class: "copy-btn"
          }, {
            default: d(() => [...V[0] || (V[0] = [
              C(" 复制数据 ", -1)
            ])]),
            _: 1
          }),
          a(y, {
            onClick: l,
            type: "primary"
          }, {
            default: d(() => [...V[1] || (V[1] = [
              C(" 导出代码 ", -1)
            ])]),
            _: 1
          })
        ])) : v("", !0)
      ]);
    };
  }
}), Ee = /* @__PURE__ */ Object.assign({
  name: "JsonModal"
}, {
  __name: "jsonModal",
  setup(e, { expose: p }) {
    const s = N(!1), i = N(""), l = N({});
    ue(s, (r) => {
      r && (i.value = JSON.stringify(l.value, null, "	"));
    });
    function o() {
      s.value = !1;
    }
    return p({ setData: (r) => {
      l.value = r;
    }, visible: s, jsonData: l, handleCancel: o }), (r, V) => {
      const g = D("a-modal");
      return u(), m(g, {
        title: "JSON数据",
        footer: null,
        open: s.value,
        onCancel: o,
        destroyOnClose: !0,
        wrapClassName: "code-modal-9136076486841527",
        style: { top: "20px" },
        width: "850px"
      }, {
        default: d(() => [
          a(Fe, { editorJson: i.value }, null, 8, ["editorJson"])
        ]),
        _: 1
      }, 8, ["open"]);
    };
  }
});
function Kt(e, p) {
  return `<y-modal
		title="新增/编辑"
		:width="${p.width}"
		:visible="visible"
		:model="model"
		:confirmLoading="loading"
		@ok="$emit('ok');"
		@cancel="
			() => {
				$emit('cancel');
			}
		"
	>
    ${e}
  </y-modal>`;
}
function zt(e) {
  return `<template>
      ${e}
  </template>`;
}
function Et(e) {
  return `<script>
    ${e}
  <\/script>`;
}
function Yt(e) {
  return `<style>
    ${e}
  </style>`;
}
function Gt(e, p, s) {
  return `<a-form :form="form" layout="${e.config.layout}">
      ${p}
      ${Wt(e, s)}
    </a-form>`;
}
function Wt(e, p) {
  let s = "";
  return e.formBtns, s;
}
function Xt(e) {
  const p = e.list.map((s) => ie.formItem ? ie.formItem(s) : null);
  return `<a-tab-pane tab="${e.label}" key="${e.value}>
      ${p.join(`
`)}
    </a-tab-pane>`;
}
function Qt(e) {
  return `<tr >
      ${e.tds.map((s) => Zt(s)).join(`
`)}
    </tr>`;
}
function Zt(e) {
  const p = e.list.map((s) => ie.formItem ? ie.formItem(s) : null);
  return `<td class="table-td" :colspan="${e.colspan}" :rowspan="${e.rowspan}">
      ${p.join(`
`)}
    </td>`;
}
const ie = {
  // 表单Item
  formItem(e) {
    let p = e.options.hidden ? 'class="hiddenItem"' : "", s = e.options.hidden ? "" : `label="${e.label}"`, i = e.options.hidden ? "" : ':wrapper-col="wrapperCol"', l = e.options.hidden ? "" : ':label-col="labelCol"', o = null;
    return e.type === "grid" ? o = ie.rowFormItem ? ie.rowFormItem(e) : null : e.type === "card" ? o = ie.cardItem ? ie.cardItem(e) : null : e.type === "tabs" ? o = ie.tabItem ? ie.tabItem(e) : null : e.type === "table" ? o = ie.tableItem ? ie.tableItem(e) : null : o = Qe[e.type] ? Qe[e.type](e) : null, `<a-form-item ${i} ${l} ${p} ${s}>
            ${o}
        </a-form-item>`;
  },
  // 栅格布局  列COL
  colFormItem(e) {
    const p = e.list.map((s) => ie.formItem ? ie.formItem(s) : null);
    return `<a-col :span="${e.span}">
            ${p}
        </a-col>`;
  },
  // 栅格布局 行ROW
  rowFormItem(e) {
    const p = e.options, s = p.type === "default" ? "" : `type="${p.type}"`, i = p.type === "default" ? "" : `justify="${p.justify}"`, l = p.type === "default" ? "" : `align="${p.align}"`, o = p.gutter ? `:gutter="${p.gutter}"` : "", r = e.columns.map((g) => ie.colFormItem ? ie.colFormItem(g) : null);
    return `<a-row ${s} ${i} ${l} ${o}>
            ${r.join(`
`)}
        </a-row>`;
  },
  // 卡片布局
  cardItem(e) {
    const p = e.options, s = `:bordered="${p.bordered}"`, i = p.title ? `title="${p.title}"` : null, l = e.list.map((r) => ie.formItem ? ie.formItem(r) : null);
    return `<a-card ${s} ${i}>
            ${l.join(`
`)}
        </a-card>`;
  },
  //tabs布局
  tabItem(e) {
    const p = e.options, s = p.type ? `type="${p.type}` : null, i = p.tabBarGutter ? `:tabBarGutter="${p.tabBarGutter}"` : null, l = p.size ? `:size="${p.size}"` : null, o = p.tabPosition ? `:tabPosition="${p.tabPosition}"` : null, r = p.animated ? `:animated="${p.animated}"` : null, V = e.columns.map((y) => Xt(y));
    return `<a-tabs :default-active-key="0" ${s} ${i} ${l} ${o} ${r}>
            ${V.join(`
`)}
        </a-tabs>`;
  },
  // 表格布局
  tableItem(e) {
    const p = e.options, s = `class="kk-table-9136076486841527 ${p.bright ? "bright" : ""} ${p.small ? "small" : ""} ${p.bordered ? "bordered" : ""} ${p.formBorder ? "formBorder" : ""}"`, i = e.trs.map((o) => Qt(o));
    return `<table ${s}>
            ${i.join(`
`)}
        </table>`;
  }
}, Qe = {
  // 按钮
  button: (e) => {
    const {
      disabled: p
    } = re(e), s = e.options, i = s.type ? `type="${s.type}"` : "", l = s.icon ? `icon="${s.icon}"` : "", o = s.shape ? `shape="${s.shape}"` : "", r = s.size ? `ghost = "${s.ghost}" ` : "", V = s.block ? "block" : "", g = s.size ? `size = "${s.size}" ` : "", y = s.handle !== "dynamic" ? `htmlType = "${s.handle}"` : "", T = s.handle === "dynamic" ? `@click="${s.dynamicFun}"` : "";
    return `<a-button ${i} ${l} ${o}  ${g}  ${p} ${r} ${V} ${y} ${T}> </a-button>`;
  },
  // 输入框
  input: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.maxlength ? `:maxlength="${o.maxlength}"` : "", V = o.readonly ? "readonly" : "", g = o.prefix ? `addonBefore="${o.prefix}"` : "", y = o.suffix ? `addonAfter="${o.suffix}"` : "", T = o.type ? `type="${o.type}"` : "";
    return `<a-input ${s} ${T} ${l}  ${r} ${V} ${p} ${i} ${g} ${y} ></a-input>`;
  },
  // 文本框
  textarea: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.maxlength ? `:maxlength="${o.maxlength}"` : "", V = o.readonly ? "readonly" : "", g = o.minRows || o.maxRows ? `autoSize = "{minRows: ${o.minRows},maxRows: ${o.maxRows}}"` : "";
    return `<a-textarea ${s} ${l}  ${r} ${V} ${p} ${i} ${g}></a-textarea>`;
  },
  // 数字输入框
  number: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.min ? `:min='${o.min}'` : "", V = o.max ? `:max='${o.max}'` : "", g = o.step ? `:step='${o.step}'` : "", y = e.precision ? `:precision='${e.precision}'` : "";
    return `<a-input-number ${s} ${l} ${g} ${y} ${r} ${V} ${p} ${i}></a-input-number>`;
  },
  // 下拉选择器
  select: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = `dataType="${o.dataType}"`, V = o.dataType === "code" ? `:dictCode="${o.dictCode}"` : "", g = o.dataType === "dynamic" ? `:url="${o.url}"` : "", y = o.dataType === "dynamic" ? `params="${o.dynamicKey}"` : "", T = o.dataType === "dynamic" ? `:method="${o.method}"` : "", O = o.dataType === "static" ? `:dataList="${e.model}List"` : "", U = o.dataType === "dynamic" ? `textFeild="${o.textFeild}"` : "", J = o.dataType === "dynamic" ? `valueFeild="${o.valueFeild}"` : "", R = 'type="select"';
    return o.multiple ? ` <t-multi-select-tag ${s} ${g} ${y} ${T} ${O} ${U} ${J} ${l} ${p} ${i} ${R} ${V} ${r}></t-multi-select-tag>` : ` <t-dict-select-tag ${s} ${g} ${y} ${T} ${O} ${U} ${J} ${l} ${p} ${i} ${R} ${V} ${r}></t-dict-select-tag>`;
  },
  // 单选按钮
  radio: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = `dataType="${o.dataType}"`, V = o.dataType === "code" ? `:dictCode="${o.dictCode}"` : "", g = o.dataType === "dynamic" ? `:url="${o.url}"` : "", y = o.dataType === "dynamic" ? `params="${o.dynamicKey}"` : "", T = o.dataType === "dynamic" ? `:method="${o.method}"` : "", O = o.dataType === "static" ? `:dataList="${e.model}List"` : "", U = o.dataType === "dynamic" ? `textFeild="${o.textFeild}"` : "", J = o.dataType === "dynamic" ? `valueFeild="${o.valueFeild}"` : "";
    return `<t-dict-select-tag ${s} ${g} ${y} ${T} ${O} ${l} ${U} ${J} ${p} ${i} type="radio" ${V} ${r}></t-dict-select-tag>`;
  },
  // 复选框
  checkbox: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = `dataType="${o.dataType}"`, V = o.dataType === "code" ? `:dictCode="${o.dictCode}"` : "", g = o.dataType === "dynamic" ? `:url="${o.url}"` : "", y = o.dataType === "dynamic" ? `params="${o.dynamicKey}"` : "", T = o.dataType === "dynamic" ? `:method="${o.method}"` : "", O = o.dataType === "static" ? `:dataList="${e.model}List"` : "", U = o.dataType === "dynamic" ? `textFeild="${o.textFeild}"` : "", J = o.dataType === "dynamic" ? `valueFeild="${o.valueFeild}"` : "";
    return ` <t-multi-select-tag ${s} ${g} ${y} ${T} ${O} ${U} ${J} ${l} ${p} ${i} type="checkbox" ${V} ${r}></t-multi-select-tag>`;
  },
  // 开关
  switch: (e) => {
    const { disabled: p, vModel: s } = re(e);
    return `<a-switch ${s} ${p}></a-switch>`;
  },
  // 级联
  cascader: (e) => {
    const {
      disabled: p,
      vModel: s,
      clearable: i,
      placeholder: l
    } = re(e), o = e.options, r = o.props ? `:props="${o.model}Props"` : "", V = o["show-all-levels"] ? "" : ':show-all-levels="false"', g = o.filterable ? "filterable" : "", y = o.separator === "/" ? "" : `separator="${o.separator}"`;
    return `<a-cascader ${s} ${o} ${r} ${V} ${l} ${y} ${g} ${i} ${p}></a-cascader>`;
  },
  // 进度条 组件
  slider: (e) => {
    const { disabled: p, vModel: s } = re(e), i = e.options, l = i.min ? `:min='${i.min}'` : "", o = i.max ? `:max='${i.max}'` : "", r = i.step ? `:step='${i.step}'` : "", V = i.range ? "range" : "", g = i.dots ? `:dots="${i.dots}"` : "";
    return `<a-slider ${l} ${o} ${r} ${s} ${V} ${g} ${p}></a-slider>`;
  },
  // 时间选择器
  time: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.use12Hours ? `:use12Hours="${o.use12Hours}"` : "", V = o.format ? `format="${o.format}"` : "";
    return `<y-date type="time" ${s} ${V} ${l} ${r} ${p} ${i}></y-date>`;
  },
  // 日期选择器
  date: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.range ? 'type="rangePicker"' : o.format === "YYYY-MM " ? 'type = "month"' : 'type = "date"', V = o.range ? `:placeholder="${JSON.stringify(o.rangePlaceholder).replace(/\"/g, "'")}"` : l, g = e.format ? `format="${e.format}"` : "", y = e.readonly ? "readonly" : "";
    return `<y-date ${r} ${s} ${g} ${V} ${i} ${y} ${p}></y-date>`;
  },
  // 评分
  rate: (e) => {
    const { disabled: p, vModel: s, allowClear: i } = re(e), l = e.options, o = l.max ? `:count='${l.max}'` : "", r = l.options ? "allow-half" : "";
    return `<a-rate ${s} ${o} ${r} ${p} ${i}></a-rate>`;
  },
  // 上传文件
  uploadFile: (e) => {
    const {
      disabled: p,
      vModel: s
    } = re(e), i = e.options, l = i.action ? `action="${i.action}"` : "", o = i.multiple ? "multiple" : "";
    i.headers && `${JSON.stringify(i.headers).replace(/\"/g, "'")}`;
    const r = i.data ? `:data="${i.data}"` : "", V = i.accept ? `accept="${i.accept}"` : "", g = i.name ? `name="${i.fileName}"` : "", y = i.drag ? `:drag="${i.drag}"` : "", T = i.limit ? `:limit="${i.limit}"` : "", O = i.downloadWay ? `downloadWay="${i.downloadWay}"` : "";
    return `<TUploadFile style="width:${i.width}"  ${s} ${r} ${y} ${T} ${l} ${o} ${V} ${g} ${p} ${O}></TUploadFile>`;
  },
  // 上传图片
  uploadImg: (e) => {
    const {
      disabled: p,
      vModel: s
    } = re(e), i = e.options, l = i.action ? `action="${i.action}"` : "", o = i.multiple ? "multiple" : "";
    i.headers && `${JSON.stringify(i.headers).replace(/\"/g, "'")}`;
    const r = i.data ? `:data="${i.data}"` : "", V = i.accept ? `accept="${i.accept}"` : "", g = i.name ? `name="${i.fileName}"` : "", y = i.limit ? `:limit="${i.limit}"` : "", T = i.listType ? `:listType="${i.listType}"` : "", O = i.placeholder ? `:text="${i.placeholder}"` : "";
    return `<TUploadImg style="width:${i.width}" ${O} ${s} ${r} ${y} ${l} ${o} ${V} ${g} ${p} ${T}></TUploadImg>`;
  },
  // 编辑器
  editor: (e) => {
    const { vModel: p, placeholder: s } = re(e), i = e.options, l = i.height ? `:height="${i.height}"` : "";
    return `<editor ${p} ${s} ${l} @change="change${e.model}Value"></editor>`;
  },
  // 图标选择器
  icon: (e) => {
    const { vModel: p, placeholder: s, disabled: i } = re(e);
    return e.options, `<icon-fontPicker ${p} ${s} ${i} @change="change${e.model}"></icon-fontPicker>`;
  },
  // 颜色选择器
  color: (e) => {
    const { disabled: p, vModel: s } = re(e), i = e.options, l = `size="${i.size}"`, o = i.formatType ? `:formatType="${i.formatType}"` : "", r = i.showprecolor ? `:showprecolor="${i.showprecolor}"` : "", V = i.showhistorycolor ? `:showhistorycolor="${i.showhistorycolor}"` : "", g = i.showPalette ? `:showPalette="${i.showPalette}"` : "", y = i.showPalette ? `:canMove="${i.canMove}"` : "";
    return `<color-picker ${s} ${l} ${o} ${r} ${y} ${V} ${g} ${p}></color-picker>`;
  },
  // 人员选择器
  userPop: (e) => {
    const { disabled: p, vModel: s } = re(e), l = `:multiple="${e.options.multiple}"`;
    return `<t-select-user-bydep ${s} ${l}  ${p}></t-select-user-bydep>`;
  },
  // 组织机构选择器
  depart: (e) => {
    const { disabled: p, vModel: s } = re(e);
    return e.options, `<t-select-depart ${s}  ${p} :multi="true"></t-select-depart>`;
  },
  // 省市区
  area: (e) => {
    const { disabled: p, vModel: s } = re(e), l = `:type="${e.options.type}"`;
    return `<t-area-linkage ${s} ${l} ${p}></t-area-linkage>`;
  },
  alert: (e) => {
    const { disabled: p, vModel: s } = re(e), i = e.options, l = `:message="${e.label}"`, o = `:type="${i.type}"`, r = `:showIcon="${i.showIcon}"`, V = `:closable="${i.closable}"`, g = `:banner="${i.banner}"`, y = `:description="${i.description}"`;
    return `<a-alert ${s} ${l} ${o} ${r} ${V} ${g} ${y} ${p}></a-alert>`;
  },
  // 省市区
  treeSelect: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.multiple ? `:multiple="${o.multiple}"` : "", V = o.showSearch ? `:showSearch="${o.showSearch}"` : "", g = o.treeCheckable ? `:treeCheckable="${o.treeCheckable}"` : "", y = `:treeData="${e.model}Data"`, T = o.url ? `url="${o.url}"` : "", O = o.parameter ? `parameter="${o.parameter}"` : 'parameter="{}"', U = o.method ? `method="${o.method}"` : "";
    return `<tree-select ${s} ${r} ${p} ${i} ${l} ${V} ${g} ${g} ${y} ${T} ${O} ${U}></tree-select>`;
  },
  cascader: (e) => {
    const {
      disabled: p,
      vModel: s,
      allowClear: i,
      placeholder: l
    } = re(e), o = e.options, r = o.url ? `url="${o.url}"` : "", V = o.parameter ? `parameter="${o.parameter}"` : 'parameter="{}"', g = o.method ? `method="${o.method}"` : "";
    return `<t-cascader ${s} ${p} ${i} ${l} ${r} ${V} ${g}></t-cascader>`;
  }
};
function re(e) {
  const p = e.options.defaultValue ? `initialValue: ${e.options.defaultValue},` : "", s = e.rules ? `rules: ${JSON.stringify(e.rules).replace(/\"/g, "'")}` : "";
  return {
    vModel: `v-decorator = "['${e.model}', { ${p}${s} }]"`,
    allowClear: e.options.clearable ? "allowClear" : "",
    placeholder: e.options.placeholder ? `placeholder="${e.options.placeholder}"` : "",
    disabled: e.options.disabled ? ":disabled='true'" : ""
  };
}
function _t(e, p) {
  const s = [];
  e.list.forEach((o) => {
    o.type === "grid" ? s.push(ie.rowFormItem(o, e.config)) : o.type === "card" ? s.push(ie.cardItem(o, e.config)) : o.type === "tabs" ? s.push(ie.tabItem(o, e.config)) : o.type === "table" ? s.push(ie.tableItem(o, e.config)) : s.push(ie.formItem(o, e.config));
  });
  const i = s.join(`
`);
  let l = Gt(e, i, p);
  return l = Kt(l, e.config), l;
}
function ea(e) {
  return e.replace(/( |^)[a-z]/g, (p) => p.toUpperCase());
}
const la = "export default ";
function vl(e) {
  const p = Object.prototype.toString;
  if (!e || typeof e != "object")
    return e;
  if (e.nodeType && "cloneNode" in e)
    return e.cloneNode(!0);
  if (p.call(e) === "[object Date]")
    return new Date(e.getTime());
  if (p.call(e) === "[object RegExp]") {
    const i = [];
    return e.global && i.push("g"), e.multiline && i.push("m"), e.ignoreCase && i.push("i"), new RegExp(e.source, i.join(""));
  }
  const s = Array.isArray(e) ? [] : e.constructor ? new e.constructor() : {};
  for (const i in e)
    s[i] = vl(e[i]);
  return s;
}
Function.prototype.call.bind(Object.prototype.toString);
const ta = [{
  type: "select",
  components: "TDictSelectTag,"
}, {
  type: "radio",
  components: "TDictSelectTag,"
}, {
  type: "checkbox",
  components: "TMultiSelectTag,"
}, {
  type: "uploadFile",
  components: "TUploadFile,"
}, {
  type: "uploadImg",
  components: "TUploadImg,"
}, {
  type: "editor",
  components: "Editor,"
}, {
  type: "icon",
  components: "iconFontPicker,"
}, {
  type: "color",
  components: "ColorPicker,"
}, {
  type: "area",
  components: "AreaLinkage,"
}, {
  type: "userPop",
  components: "SelectUserByDep,"
}, {
  type: "depart",
  components: "SelectDepart,"
}, {
  type: "treeSelect",
  components: "formTreeSelect,"
}, {
  type: "cascader",
  components: "cascader,"
}];
let Ue;
const aa = {
  file: "",
  dialog: "inheritAttrs: false,"
};
function oa(e, p) {
  Ue = e = vl(e);
  const s = [], i = [], l = [], o = [], r = ua(p), V = [], g = [];
  e.list.forEach((T) => {
    Oe(T, s, i, l, r, o, V);
  }), ia(o);
  const y = ma(
    e,
    p,
    s,
    i.join(`
`),
    l.join(`
`),
    V.join(`
`),
    o,
    r.join(`
`),
    g.join(`
`)
  );
  return Ue = null, y;
}
function Oe(e, p, s, i, l, o, r, V, g) {
  const y = e.options;
  if (~["select", "radio", "checkbox", "uploadFile", "uploadImg", "editor", "icon", "color", "area", "userPop", "depart", "treeSelect", "cascader"].indexOf(e.type)) {
    y.dataType === "static" && Ze(e, i, "dataType"), (e.type === "treeSelect" || e.type === "cascader") && Ze(e, i, "data");
    let O = ta.filter((J) => J.type === e.type)[0].components;
    e.type === "select" && y.multiple && (O = "TMultiSelectTag,"), r.includes(O) || (da(r, e), na(s, e));
  }
  if (e.type === "editor") {
    const T = ea(e.model), O = `change${T}Value`;
    sa(O, T, l);
  }
  e.type === "grid" || e.type === "tabs" ? e.columns.forEach((T) => {
    T.list.forEach((O) => {
      Oe(O, p, s, i, l, o, r);
    });
  }) : e.type === "card" ? e.list.forEach((T) => {
    Oe(T, p, s, i, l, o, r);
  }) : e.type === "table" ? e.trs.forEach((T) => {
    T.tds.forEach((O) => {
      O.list.forEach((U) => {
        Oe(U, p, s, i, l, o, r);
      });
    });
  }) : ra(e, p);
}
function da(e, p) {
  p.type === "select" && !p.options.multiple ? e.push("TDictSelectTag,") : p.type === "select" && p.options.multiple ? e.push("TMultiSelectTag,") : p.type === "uploadFile" ? e.push("TUploadFile,") : p.type === "uploadImg" ? e.push("TUploadImg,") : p.type === "editor" ? e.push("Editor,") : p.type === "icon" ? e.push("iconFontPicker,") : p.type === "color" ? e.push("ColorPicker,") : p.type === "userPop" ? e.push("SelectUserByDep,") : p.type === "depart" ? e.push("SelectDepart,") : p.type === "area" ? e.push("area,") : p.type === "treeSelect" ? e.push("formTreeSelect,") : p.type === "cascader" && e.push("cascader,");
}
function na(e, p) {
  p.type === "select" && !p.options.multiple ? e.push("import TDictSelectTag from '../../../antd/dict/TDictSelectTag';") : p.type === "select" && p.options.multiple ? e.push("import TMultiSelectTag from '../../../antd/dict/TMultiSelectTag';") : p.type === "uploadFile" ? e.push("import TUploadFile from '../UploadFile/index';") : p.type === "uploadImg" ? e.push("import TUploadImg from '../UploadImg/index';") : p.type === "editor" ? e.push("import Editor from '../../../antd/custom/Editor/index';") : p.type === "icon" ? e.push("import iconFontPicker from '../../../antd/font/iconFontPicker';") : p.type === "color" ? e.push('import {ColorPicker} from "@simple/ui";') : p.type === "userPop" ? e.push("import {SelectUserByDep} from '@simple/ui';") : p.type === "depart" ? e.push("import {SelectDepart} from '@simple/ui';") : p.type === "area" ? e.push("import AreaLinkage from '../../../antd/select/AreaLinkage';") : p.type === "treeSelect" ? e.push("import TreeSelect from '../components/formTreeSelect';") : p.type === "cascader" && e.push("import cascader from '../components/Tcascader';");
}
function ua(e) {
  const p = [], i = {
    file: Ue.formBtns ? {
      submitForm: `submitForm() {
                this.$refs['${Ue.formRef}'].validate(valid => {
                if(!valid) return
                // TODO 提交表单
                })
            },`,
      resetForm: `resetForm() {
                this.$refs['${Ue.formRef}'].resetFields()
            },`
    } : null,
    dialog: {}
  }[e];
  return i && Object.keys(i).forEach((l) => {
    p.push(i[l]);
  }), p;
}
function ra(e, p) {
  p.push(`'${e.model}'`);
}
function Ze(e, p, s) {
  if (s == "dataType") {
    const i = `${e.model}List: ${JSON.stringify(e.options.options).replace(/\"/g, "'")},`;
    p.push(i);
  } else if (s == "data" && (e.options, e.type === "treeSelect")) {
    const i = `${e.model}Data: [],
`;
    p.push(i);
  }
}
function ia(e) {
  e.push(`{
		visible: {
			type: Boolean,
			required: true,
		},
		loading: {
			type: Boolean,
			default: () => false, 
		},
		model: {
			type: Object,
			default: () => null,
		},
	}`);
}
function sa(e, p, s, i) {
  const l = `${e}(val) {
        this.form.setFieldsValue({
          ${p}: val
        })
  },`;
  s.push(l);
}
function ma(e, p, s, i, l, o, r, V, g) {
  const y = JSON.stringify(r) !== "{}" ? `props:  ${r} ,` : "";
  return `
    ${i}
    import pick from 'lodash.pick';
    // 表单字段
    const fields = [${s}];

  ${la}{
  ${aa[p]}
  components: {${o}},
  ${y}
  data () {
    return {
        labelCol: ${JSON.stringify(e.config.labelCol).replace(/\"/g, "'")},
        wrapperCol: ${JSON.stringify(e.config.wrapperCol).replace(/\"/g, "'")},
        form: this.$form.createForm(this),
        ${l}
    }
  },
  computed: {},
  watch: {},
  created () {
    // 防止表单未注册
    fields.forEach((v) => this.form.getFieldDecorator(v));
    // 当 model 发生改变时，为表单设置值
    this.$watch('model', () => {
        this.model && this.form.setFieldsValue(pick(this.model, fields));
    });
    ${g}

  },
  mounted () {},
  methods: {
    ${V}
  }
}`;
}
const fa = {
  "a-rate": ".a-rate{display: inline-block; vertical-align: text-top;}",
  "a-upload": ".a-upload__tip{line-height: 1.2;}"
};
function pl(e, p) {
  const s = fa[p.options.tag];
  s && e.indexOf(s) === -1 && e.push(s), p.options.children && p.options.children.forEach((i) => pl(e, i));
}
function ca(e) {
  const p = [];
  return e.list.forEach((s) => pl(p, s)), p.join(`
`);
}
const ya = { style: { height: "100%" } }, va = { style: {
  background: "rgba(255,255,255,1)",
  position: "absolute",
  right: 0,
  bottom: 0,
  width: "100%",
  borderTop: "1px solid #e9e9e9",
  padding: "10px 16px",
  textAlign: "right",
  zIndex: 1
} }, pa = /* @__PURE__ */ Object.assign({
  name: "KCodeDrawer"
}, {
  __name: "codeDrawer",
  props: ["generateConf"],
  setup(e, { expose: p }) {
    const s = N("1"), i = N(""), l = N(""), o = N("");
    N(""), N(!1);
    const r = N(!1), V = N(!1);
    N(!1);
    const g = N([]), y = N([]);
    N(null);
    const T = N(!1), O = N(!1), U = N(!1), J = N({}), R = N({}), $ = N(`${+/* @__PURE__ */ new Date()}.vue`);
    le(() => g.value.concat(y.value));
    const b = le(() => "calc(100VH - 54px - 45px )");
    Ve(() => {
      window.addEventListener("keydown", w, !1);
    }), $l(() => {
      window.removeEventListener("keydown", w);
    });
    function w(x) {
      x.key === "s" && (x.metaKey || x.ctrlKey) && x.preventDefault();
    }
    function S() {
      s.value = "1", i.value = _t(J.value, "dialog"), l.value = oa(J.value, "dialog"), o.value = ca(J.value), lt();
    }
    function k() {
      r.value = !1, V.value = !1, T.value = !1;
    }
    function P() {
      const x = zt(i.value), t = Et(l.value), j = Yt(o.value);
      return x + t + j;
    }
    function K(x, t) {
      const j = document.createElement("a");
      j.href = window.URL.createObjectURL(x), j.download = t, document.body.appendChild(j), j.click(), document.body.removeChild(j), window.URL.revokeObjectURL(j.href);
    }
    function M() {
      const x = P();
      navigator.clipboard ? navigator.clipboard.writeText(x).then(() => {
        te.success("代码已复制到剪切板，可粘贴。");
      }).catch(() => {
        te.error("代码复制失败");
      }) : te.error("当前环境不支持一键复制");
    }
    function n() {
      const x = P(), t = new Blob([x], {
        type: "text/plain;charset=utf-8"
      });
      K(t, $.value || `${+/* @__PURE__ */ new Date()}.vue`), U.value = !1;
    }
    return p({ onOpen: S, onClose: k, visible: T, formData: J, handleOk: n, copyCode: M }), (x, t) => {
      const j = D("a-tab-pane"), H = D("a-tabs"), I = D("a-col"), A = D("a-row"), h = D("a-button"), _ = D("a-drawer"), q = D("a-input"), Y = D("a-form-item"), ce = D("a-form"), G = D("a-modal");
      return u(), L("div", null, [
        a(_, {
          class: "t-drawer-14653",
          title: "代码预览",
          onClose: k,
          open: T.value,
          width: "100%"
        }, {
          default: d(() => [
            B("div", ya, [
              a(A, { style: { height: "100%", overflow: "auto" } }, {
                default: d(() => [
                  a(I, {
                    md: 24,
                    lg: 24,
                    class: "left-editor"
                  }, {
                    default: d(() => [
                      a(H, {
                        activeKey: s.value,
                        "onUpdate:activeKey": t[0] || (t[0] = (ee) => s.value = ee),
                        class: "editor-tabs",
                        style: { height: "100%" },
                        tabPosition: "left"
                      }, {
                        default: d(() => [
                          a(j, {
                            tab: "HTML",
                            key: "1"
                          }, {
                            default: d(() => [
                              a(Fe, {
                                editorJson: i.value,
                                fileFormat: "html",
                                ref_key: "htmlCode",
                                ref: i,
                                showFootBtn: !1,
                                height: b.value
                              }, null, 8, ["editorJson", "height"])
                            ]),
                            _: 1
                          }),
                          a(j, {
                            tab: "JS",
                            key: "2"
                          }, {
                            default: d(() => [
                              a(Fe, {
                                editorJson: l.value,
                                fileFormat: "js",
                                ref_key: "jsCode",
                                ref: l,
                                showFootBtn: !1,
                                height: b.value
                              }, null, 8, ["editorJson", "height"])
                            ]),
                            _: 1
                          }),
                          a(j, {
                            tab: "CSS",
                            key: "3"
                          }, {
                            default: d(() => [
                              a(Fe, {
                                editorJson: o.value,
                                fileFormat: "css",
                                ref_key: "cssCode",
                                ref: o,
                                showFootBtn: !1,
                                height: b.value
                              }, null, 8, ["editorJson", "height"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["activeKey"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            B("div", va, [
              a(h, {
                type: "primary",
                onClick: t[1] || (t[1] = () => {
                  U.value = !0;
                })
              }, {
                default: d(() => [...t[4] || (t[4] = [
                  C(" 导出代码 ", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["open"]),
        a(G, {
          title: "导出文件",
          open: U.value,
          "confirm-loading": O.value,
          onOk: n,
          onCancel: t[3] || (t[3] = () => {
            U.value = !1;
          })
        }, {
          default: d(() => [
            a(ce, { model: R.value }, {
              default: d(() => [
                a(Y, {
                  label: "文件名",
                  name: "fileName"
                }, {
                  default: d(() => [
                    a(q, {
                      value: $.value,
                      "onUpdate:value": t[2] || (t[2] = (ee) => $.value = ee),
                      placeholder: "请输入文件名"
                    }, null, 8, ["value"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["open", "confirm-loading"])
      ]);
    };
  }
}), ba = { class: "com-content" }, ga = { class: "com-title" }, Va = ["onDragstart", "onClick"], wa = { key: 0 }, Ca = { key: 1 }, ka = {
  key: 0,
  class: "icon",
  "aria-hidden": "true"
}, ha = ["xlink:href"], Te = /* @__PURE__ */ Object.assign({
  name: "collapseItem"
}, {
  __name: "collapseItem",
  props: ["list", "title"],
  emits: ["start", "generateKey", "handleListPush"],
  setup(e, { emit: p }) {
    const s = p;
    function i(o, r) {
      s("start", r[o.oldIndex].type || r[o.oldIndex]);
    }
    function l(o) {
      return {
        heart: We,
        user: Rl,
        apartment: jl,
        "deployment-unit": Nl
      }[o] || We;
    }
    return (o, r) => (u(), L("div", ba, [
      B("div", ga, oe(e.title), 1),
      a(F(he), ge({
        tag: "ul",
        "model-value": e.list
      }, {
        group: { name: "form-draggable", pull: "clone", put: !1 },
        sort: !1,
        animation: 180,
        ghostClass: "moving"
      }, {
        "item-key": (V) => V.type + "_" + V.label,
        onStart: r[0] || (r[0] = (V) => i(V, e.list))
      }), {
        item: d(({ element: V, index: g }) => [
          B("li", {
            onDragstart: (y) => o.$emit("generateKey", e.list, g),
            onClick: (y) => o.$emit("handleListPush", V)
          }, [
            ["icon", "color", "userPop", "depart", "codeTag", "area"].includes(V.type) ? (u(), L("span", wa, [
              (u(), m(ll(l(V.icon))))
            ])) : (u(), L("span", Ca, [
              V.icon ? (u(), L("svg", ka, [
                B("use", {
                  "xlink:href": `#${V.icon}`
                }, null, 8, ha)
              ])) : v("", !0)
            ])),
            C(" " + oe(V.label), 1)
          ], 40, Va)
        ]),
        _: 1
      }, 16, ["model-value", "item-key"])
    ]));
  }
}), _e = `{
	"list": [
		{
			"type": "input",
			"label": "输入框",
			"options": {
				"type": "text",
				"width": "100%",
				"defaultValue": "",
				"placeholder": "请输入",
				"clearable": false,
				"maxLength": null,
				"hidden": false,
				"disabled": false
			},
			"model": "input_1603939737389",
			"key": "input_1603939737389",
			"rules": [
				{
					"required": false,
					"message": "必填项"
				}
			]
		}
	],
	"config": {
		"layout": "horizontal",
		"labelCol": {
			"xs": 4,
			"sm": 4,
			"md": 4,
			"lg": 4,
			"xl": 4,
			"xxl": 4
		},
		"wrapperCol": {
			"xs": 18,
			"sm": 18,
			"md": 18,
			"lg": 18,
			"xl": 18,
			"xxl": 18
		},
		"hideRequiredMark": false,
		"customStyle": "",
		"cancelText" :"取消",
		"okText" :"确定",
	}
}`, $a = { class: "json-box-9136076486841527" }, xa = /* @__PURE__ */ Object.assign({
  name: "importJsonModal"
}, {
  __name: "importJsonModal",
  emits: ["handleSetSelectItem"],
  setup(e, { expose: p, emit: s }) {
    const i = s, l = N(!1), o = N(_e), r = N({});
    ue(l, (T) => {
      T && (o.value = _e);
    });
    function V() {
      l.value = !1;
    }
    function g(T) {
      let O = new FileReader();
      return O.readAsText(T), O.onload = (U) => {
        o.value = U.target.result, y();
      }, !1;
    }
    function y() {
      try {
        const T = JSON.parse(o.value);
        r.value.list = T.list, r.value.config = T.config, r.value.config.layout = T.config.layout, V(), i("handleSetSelectItem", { key: "" }), te.success("导入成功");
      } catch {
        te.error("导入失败，数据格式不对");
      }
    }
    return p({ visible: l, jsonData: r, handleSetSelectItem: (T) => {
      i("handleSetSelectItem", T);
    }, handleImportJson: y, handleCancel: V }), (T, O) => {
      const U = D("a-textarea"), J = D("a-button"), R = D("a-upload"), $ = D("a-modal");
      return u(), m($, {
        title: "JSON数据",
        open: l.value,
        onOk: y,
        onCancel: V,
        cancelText: "关闭",
        "destroy-on-close": !0,
        wrapClassName: "code-modal-9136076486841527",
        style: { top: "20px" },
        width: "850px"
      }, {
        default: d(() => [
          O[2] || (O[2] = B("p", { class: "hint-box" }, "导入格式如下:", -1)),
          B("div", $a, [
            a(U, {
              style: { height: "100%" },
              rows: 12,
              value: o.value,
              "onUpdate:value": O[0] || (O[0] = (b) => o.value = b)
            }, null, 8, ["value"])
          ]),
          a(R, {
            action: "/abc",
            beforeUpload: g,
            showUploadList: !1,
            accept: "application/json"
          }, {
            default: d(() => [
              a(J, { type: "primary" }, {
                default: d(() => [...O[1] || (O[1] = [
                  C(" 导入json文件 ", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["open"]);
    };
  }
}), bl = /* @__PURE__ */ be(xa, [["__scopeId", "data-v-5cb67ce2"]]), Ia = {
  key: 0,
  class: "text-right"
}, Ye = /* @__PURE__ */ Object.assign({
  name: "KFormPreview"
}, {
  __name: "index",
  setup(e, { expose: p }) {
    const s = {
      created(R) {
        R.__kfdPrintHandler = () => {
          typeof window < "u" && window.print();
        }, R.addEventListener("click", R.__kfdPrintHandler);
      },
      unmounted(R) {
        R.__kfdPrintHandler && R.removeEventListener("click", R.__kfdPrintHandler);
      }
    }, i = N(!1), l = N(850), o = N({}), r = N({
      id: "printKFormBuild",
      //打印标签的id
      popTitle: "表单",
      //文件标题
      // extraCss: "https://www.google.com,https://www.google.com",
      extraHead: '<meta http-equiv="Content-Language"content="zh-cn"/>'
    }), V = N(null), g = N(null), y = le(() => l.value ? l.value : 850);
    function T(R) {
      R.then(($) => {
        g.value.jsonData = $, g.value.visible = !0;
      }).catch(($) => {
        te.error("获取数据失败12333", 1.5);
      });
    }
    function O() {
      V.value.getData().then((R) => {
        g.value.jsonData = R, g.value.visible = !0;
      }).catch((R) => {
      });
    }
    function U() {
      i.value = !1;
    }
    function J() {
      return new Promise((R, $) => {
        V.value.getData().then((b) => {
          R(b);
        }).catch((b) => {
          $(b);
        });
      });
    }
    return p({ visible: i, jsonData: o, previewWidth: l, handleGetData: O, handleGetDataPromise: J }), (R, $) => {
      const b = D("a-modal");
      return u(), m(b, {
        title: "预览",
        open: i.value,
        onOk: O,
        onCancel: U,
        okText: "获取数据",
        cancelText: "关闭",
        style: { top: "20px" },
        "destroy-on-close": !0,
        width: `${y.value}px`
      }, {
        default: d(() => [
          o.value.config && o.value.config.print ? ae((u(), L("div", Ia, [
            a(F(Hl))
          ])), [
            [s, r.value]
          ]) : v("", !0),
          $[0] || ($[0] = C()),
          a(F(V), {
            value: o.value,
            onSubmit: T,
            ref_key: "KFormBuild",
            ref: V,
            id: "printKFormBuild"
          }, null, 8, ["value"]),
          a(Ee, { ref: "jsonModel" }, null, 512)
        ]),
        _: 1
      }, 8, ["open", "width"]);
    };
  }
}), Sa = [
  {
    type: "input",
    // 表单类型  唯一值，根据type判断显示组件
    label: "输入框",
    // 标题文字
    icon: "icon-write",
    options: {
      type: "text",
      sortValue: 1,
      width: "100%",
      // 宽度
      defaultValue: "",
      // 默认值
      placeholder: "请输入",
      // 没有输入时，提示文字
      clearable: !1,
      maxLength: null,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      // 是否禁用，false不禁用，true禁用
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    // 数据字段 
    oldModel: "",
    key: "",
    prefix: "",
    suffix: "",
    rules: [
      //验证规则
      {
        required: !1,
        // 必须填写
        message: "必填项"
      }
    ]
  },
  {
    type: "textarea",
    // 表单类型
    label: "文本框",
    // 标题文字
    icon: "icon-edit",
    options: {
      width: "100%",
      // 宽度
      minRows: 4,
      maxRows: 6,
      sortValue: 1,
      maxLength: null,
      defaultValue: "",
      clearable: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      placeholder: "请输入",
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    // 数据字段
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "number",
    // 表单类型
    label: "数字输入框",
    // 标题文字
    icon: "icon-number",
    options: {
      width: "100%",
      // 宽度
      defaultValue: 0,
      // 默认值
      sortValue: 1,
      min: null,
      // 可输入最小值
      max: null,
      // 可输入最大值
      precision: null,
      step: 1,
      // 步长，点击加减按钮时候，加减多少
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      //是否禁用
      placeholder: "请输入",
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    // 数据字段
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "select",
    // 表单类型
    label: "下拉选择器",
    // 标题文字
    icon: "icon-xiala",
    options: {
      width: "100%",
      // 宽度
      defaultValue: null,
      sortValue: 1,
      multiple: !1,
      // 是否允许多选
      disabled: !1,
      // 是否禁用
      clearable: !1,
      // 是否显示清除按钮
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      placeholder: "请选择",
      // 默认提示文字
      dynamicKey: "code:sex",
      dictCode: "sex",
      dataType: "code",
      method: "post",
      textFeild: "text",
      valueFeild: "value",
      url: "/system/dicSet/getDicItemByCode",
      options: [
        // 下拉选择项配置
        {
          text: "选项一",
          value: "1"
        },
        {
          text: "选项二",
          value: "2"
        }
      ],
      showSearch: !1,
      // 是否显示搜索框，搜索选择的项的值，而不是文字
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "checkbox",
    label: "多选框",
    icon: "icon-duoxuan1",
    options: {
      disabled: !1,
      //是否禁用
      sortValue: 1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      defaultValue: null,
      dynamicKey: "code:sex",
      dictCode: "sex",
      dataType: "code",
      method: "post",
      textFeild: "text",
      valueFeild: "value",
      url: "/system/dicSet/getDicItemByCode",
      options: [
        {
          value: "1",
          text: "选项1"
        },
        {
          value: "2",
          text: "选项2"
        },
        {
          value: "3",
          text: "选项3"
        }
      ],
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "radio",
    // 表单类型
    label: "单选框",
    // 标题文字
    icon: "icon-danxuan-cuxiantiao",
    options: {
      sortValue: 1,
      disabled: !1,
      //是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      defaultValue: "",
      // 默认值
      dynamicKey: "code:sex",
      dictCode: "sex",
      dataType: "code",
      method: "post",
      textFeild: "text",
      valueFeild: "value",
      url: "/system/dicSet/getDicItemByCode",
      options: [
        {
          value: "1",
          text: "选项1"
        },
        {
          value: "2",
          text: "选项2"
        },
        {
          value: "3",
          text: "选项3"
        }
      ],
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "date",
    // 表单类型
    label: "日期选择框",
    // 标题文字
    icon: "icon-calendar",
    options: {
      sortValue: 1,
      width: "100%",
      // 宽度
      defaultValue: "",
      // 默认值，字符串 12:00:00
      rangeDefaultValue: [],
      // 默认值，字符串 12:00:00
      range: !1,
      // 范围日期选择，为true则会显示两个时间选择框（同时defaultValue和placeholder要改成数组），
      showTime: !1,
      // 是否显示时间选择器
      disabled: !1,
      // 是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      clearable: !1,
      // 是否显示清除按钮
      placeholder: "请选择",
      rangePlaceholder: ["开始时间", "结束时间"],
      format: "YYYY-MM-DD",
      // 展示格式  （请按照这个规则写 YYYY-MM-DD HH:mm:ss，区分大小写）
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "time",
    // 表单类型
    label: "时间选择框",
    // 标题文字
    icon: "icon-time",
    options: {
      width: "100%",
      // 宽度
      sortValue: 1,
      defaultValue: "",
      // 默认值，字符串 12:00:00
      disabled: !1,
      // 是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      clearable: !1,
      // 是否显示清除按钮
      placeholder: "请选择",
      format: "HH:mm:ss",
      // 展示格式
      use12Hours: !1,
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "rate",
    // 表单类型
    label: "评分",
    // 标题文字
    icon: "icon-pingfen_moren",
    options: {
      defaultValue: 1,
      sortValue: 1,
      max: 5,
      // 最大值
      disabled: !1,
      // 是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      allowHalf: !1,
      // 是否允许半选
      clearable: !1,
      // 是否显示清除按钮
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "slider",
    // 表单类型
    label: "滑动输入条",
    // 标题文字
    icon: "icon-menu",
    options: {
      width: "100%",
      // 宽度
      sortValue: 1,
      defaultValue: 1,
      // 默认值， 如果range为true的时候，则需要改成数组,如：[12,15]
      disabled: !1,
      // 是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      min: 0,
      // 最小值
      max: 100,
      // 最大值
      step: 1,
      // 步长，取值必须大于 0，并且可被 (max - min) 整除
      showInput: !1
      // 是否显示输入框，range为true时，请勿开启
      // range: false // 双滑块模式
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "uploadFile",
    // 表单类型
    label: "上传文件",
    // 标题文字
    icon: "icon-upload",
    options: {
      defaultValue: "[]",
      multiple: !1,
      disabled: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      drag: !1,
      downloadWay: "a",
      dynamicFun: "",
      width: "100%",
      limit: 3,
      data: "{}",
      fileName: "file",
      headers: {},
      sortValue: 1,
      action: "/document/minio/uploadfile",
      placeholder: "上传"
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "uploadImg",
    label: "上传图片",
    icon: "icon-tupian1",
    options: {
      sortValue: 1,
      defaultValue: "[]",
      multiple: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      width: "100%",
      data: "{bucket:zysd-test02}",
      limit: 3,
      placeholder: "上传",
      fileName: "file",
      headers: {},
      action: "/document/minio/uploadfile",
      listType: "picture-card",
      uploadWay: "minio"
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "treeSelect",
    // 表单类型
    label: "树选择器",
    // 标题文字
    icon: "icon-tree",
    options: {
      sortValue: 1,
      disabled: !1,
      //是否禁用
      defaultValue: void 0,
      // 默认值
      // multiple: false,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      clearable: !1,
      // 是否显示清除按钮
      showSearch: !1,
      // 是否显示搜索框，搜索选择的项的值，而不是文字
      // treeCheckable: false,
      placeholder: "请选择",
      method: "post",
      dataType: "code",
      url: "/system/codeItem/getListByCodeSetIdAndLevelId",
      parameter: "codeSetId:AGA,levelId:3",
      expandUrl: "/system/codeItem/getListByPid",
      childParams: {
        key: "pid",
        value: "",
        parentNode: ""
      },
      parentKey: [],
      codeValue: "",
      codeParams: {},
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "cascader",
    // 表单类型
    label: "级联选择器",
    // 标题文字
    icon: "icon-guanlian",
    options: {
      disabled: !1,
      //是否禁用
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      defaultValue: null,
      // 默认值
      showSearch: !1,
      // 是否显示搜索框，搜索选择的项的值，而不是文字
      placeholder: "请选择",
      // clearable: false, // 是否显示清除按钮
      method: "post",
      dataType: "code",
      url: "/system/codeItem/getListByCodeSetIdAndLevelId",
      parameter: "codeSetId:AGA,levelId:3",
      textFeild: "text",
      valueFeild: "id",
      sortValue: 1,
      expandUrl: "/system/codeItem/getListByPid",
      childParams: {
        key: "pid",
        value: "",
        parentNode: ""
      },
      parentKey: [],
      codeValue: "",
      codeParams: {},
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "batch",
    label: "动态表格",
    icon: "icon-biaoge",
    list: [],
    options: {
      scrollY: 0,
      sortValue: 1,
      tableName: "",
      //表名
      disabled: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      showLabel: !1,
      hideSequence: !1,
      width: "100%"
    },
    model: "",
    oldModel: "",
    key: ""
  },
  {
    type: "editor",
    label: "富文本",
    icon: "icon-LC_icon_edit_line_1",
    list: [],
    options: {
      height: 300,
      sortValue: 1,
      placeholder: "请输入",
      defaultValue: "",
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      showLabel: !1,
      width: "100%",
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "switch",
    // 表单类型
    label: "开关",
    // 标题文字
    icon: "icon-kaiguan3",
    options: {
      sortValue: 1,
      defaultValue: !1,
      // 默认值 Boolean 类型
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1,
      // 是否禁用
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    type: "button",
    // 表单类型
    label: "按钮",
    // 标题文字
    icon: "icon-button-remove",
    options: {
      type: "primary",
      ghost: !1,
      handle: "submit",
      dynamicFun: "",
      icon: "",
      shape: null,
      size: "default",
      block: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      disabled: !1
      // 是否禁用，false不禁用，true禁用
    },
    key: "",
    model: "",
    // 数据字段
    oldModel: ""
  },
  {
    type: "alert",
    label: "警告提示",
    icon: "icon-jinggao",
    options: {
      type: "success",
      description: "",
      showIcon: !1,
      banner: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      closable: !1
    },
    key: "",
    model: "",
    // 数据字段
    oldModel: ""
  },
  {
    type: "text",
    label: "文字",
    icon: "icon-zihao",
    options: {
      width: "100%",
      sortValue: 1,
      lineHeight: "",
      textAlign: "left",
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      showRequiredMark: !1,
      textSize: "14",
      textColor: "rgba(0,0,0,.65)",
      textBold: !1,
      textItalic: !1,
      textUnderline: !1,
      textStrikethrough: !1,
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    key: "",
    model: "",
    // 数据字段
    oldModel: ""
  },
  {
    type: "html",
    label: "HTML",
    icon: "icon-ai-code",
    options: {
      sortValue: 1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      defaultValue: "<strong>HTML</strong>"
    },
    key: "",
    model: "",
    // 数据字段
    oldModel: ""
  }
], Ua = [
  {
    label: "图标选择器",
    type: "icon",
    icon: "meh",
    options: {
      defaultValue: "",
      disabled: !1,
      placeholder: "图标选择器",
      hidden: !1
      // 是否隐藏，false显示，true隐藏
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    label: "颜色选择器",
    type: "color",
    icon: "heart",
    options: {
      defaultValue: "rgba(85, 170, 255, 0.5)",
      disabled: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      showprecolor: !1,
      //显示预制颜色
      showhistorycolor: !0,
      //显示历史
      formatType: "hex",
      //rgba hex hsla,初始颜色类型
      showPalette: !0,
      //显示色盘
      canMove: !0,
      //默认为true
      size: "default"
    },
    model: "",
    oldModel: "",
    key: ""
  },
  {
    label: "人员选择器",
    type: "userPop",
    icon: "user",
    options: {
      defaultValue: "",
      disabled: !1,
      placeholder: "请选择用户",
      multiple: !0,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    label: "组织机构",
    type: "depart",
    icon: "apartment",
    options: {
      defaultValue: "",
      disabled: !1,
      placeholder: "请选择组织机构",
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      searchAble: !1
      // 是否可搜索，false不禁用，true禁用
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  },
  {
    label: "省市区",
    type: "area",
    icon: "deployment-unit",
    options: {
      defaultValue: "",
      disabled: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      areaType: "select",
      searchAble: !1,
      // 是否可搜索，false不禁用，true禁用
      sortValue: 1
    },
    model: "",
    oldModel: "",
    key: "",
    rules: [{
      required: !1,
      message: "必填项"
    }]
  }
  // {
  //   label: "倒计时",
  //   type: "countdown",
  //   icon: "deployment-unit",
  //   options: {
  // 	defaultValue:Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30,
  //     disabled: false,
  //     placeholder: "",
  //     hidden: false, // 是否隐藏，false显示，true隐藏
  // 	areaType:'select'
  //   },
  //   model: "",
  //   oldModel: "",
  //   key: "",
  //   rules: [
  //     {
  //       required: false,
  //       message: "必填项"
  //     }
  //   ]
  // },
  // {
  //   label: "字典标签",
  //   type: "codeTag",
  //   options: {
  // 	defaultValue:'',
  //     disabled: false,
  //     placeholder: "",
  //     hidden: false, // 是否隐藏，false显示，true隐藏
  //   },
  //   model: "",
  //   oldModel: "",
  //   key: "",
  //   rules: [
  //     {
  //       required: false,
  //       message: "必填项"
  //     }
  //   ]
  // }
], gl = [
  {
    type: "divider",
    label: "分割线",
    icon: "icon-fengexian",
    options: {
      orientation: "left",
      // type: 'horizontal',
      dashed: !1,
      hidden: !1,
      // 是否隐藏，false显示，true隐藏
      text: ""
    },
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "card",
    label: "卡片布局",
    icon: "icon-qiapian",
    list: [],
    options: {
      bordered: !0
    },
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "nestedColumn",
    label: "多级表头",
    icon: "icon-qiapian",
    list: [],
    options: {
      colName: "",
      sortValue: 1
    },
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "hidden",
    label: "隐藏表单",
    icon: "icon-eyeclose",
    list: [],
    options: {},
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "tabs",
    label: "标签页布局",
    icon: "icon-tabs",
    options: {
      tabBarGutter: null,
      type: "line",
      tabPosition: "top",
      size: "default",
      animated: !0
    },
    columns: [
      {
        value: "1",
        label: "选项1",
        list: []
      },
      {
        value: "2",
        label: "选项2",
        list: []
      }
    ],
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "grid",
    label: "栅格布局",
    icon: "icon-zhage",
    columns: [
      {
        span: 12,
        list: []
      },
      {
        span: 12,
        list: []
      }
    ],
    options: {
      type: "default",
      gutter: 0,
      justify: "start",
      align: "top",
      tableStyle: !1,
      formBorder: !1,
      // gridHeight: 40,
      customStyle: "form-tabel-border"
    },
    key: "",
    model: "",
    oldModel: ""
  },
  {
    type: "table",
    label: "表格布局",
    icon: "icon-biaoge",
    trs: [
      {
        tds: [
          {
            colspan: 1,
            rowspan: 1,
            list: []
          },
          {
            colspan: 1,
            rowspan: 1,
            list: []
          }
        ]
      },
      {
        tds: [
          {
            colspan: 1,
            rowspan: 1,
            list: []
          },
          {
            colspan: 1,
            rowspan: 1,
            list: []
          }
        ]
      }
    ],
    options: {
      width: "100%",
      bordered: !1,
      bright: !1,
      small: !0,
      customStyle: "",
      formBorder: !1
    },
    key: "",
    model: "",
    oldModel: ""
  }
], Ta = { class: "option-change-container" }, Da = ["onClick"], Ma = ["onClick"], Fa = {
  key: 0,
  class: "option-change-box"
}, Oa = ["onClick"], Pa = ["onClick"], Aa = /* @__PURE__ */ Object.assign({
  name: "KChangeOption"
}, {
  __name: "index",
  props: {
    modelValue: {
      type: Array,
      required: !0
    },
    type: {
      type: String,
      default: "option"
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = le(() => s.modelValue);
    function o() {
      let y = [
        ...s.modelValue,
        {
          value: `${s.modelValue.length + 1}`,
          // label: "选项" + (this.modelValue.length + 1),
          list: s.type === "tab" ? [] : void 0
        }
      ];
      i("update:modelValue", y);
    }
    function r() {
      let y = [
        ...s.modelValue,
        {
          span: 12,
          list: []
        }
      ];
      i("update:modelValue", y);
    }
    function V() {
      let y = [
        ...s.modelValue,
        {
          pattern: "",
          message: ""
        }
      ];
      i("update:modelValue", y);
    }
    function g(y) {
      i(
        "update:modelValue",
        s.modelValue.filter((T, O) => O !== y)
      );
    }
    return (y, T) => {
      const O = D("a-input"), U = D("a-col"), J = D("a-row"), R = D("a-input-number");
      return u(), L("div", Ta, [
        e.type === "option" ? (u(), m(J, {
          key: 0,
          gutter: 6
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(l.value, ($, b) => (u(), L("div", {
              class: "option-change-box",
              key: b
            }, [
              a(U, { span: 18 }, {
                default: d(() => [
                  a(O, {
                    modelValue: $.text,
                    "onUpdate:modelValue": (w) => $.text = w,
                    placeholder: "名称"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 2
              }, 1024),
              a(U, { span: 6 }, {
                default: d(() => [
                  B("div", {
                    onClick: (w) => g(b),
                    class: "option-delete-box"
                  }, [
                    a(F(pe))
                  ], 8, Da)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            a(U, { span: 24 }, {
              default: d(() => [
                B("a", { onClick: o }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : v("", !0),
        e.type === "tab" ? (u(), m(J, {
          key: 1,
          gutter: 8
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(l.value, ($, b) => (u(), L("div", {
              class: "option-change-box",
              key: b
            }, [
              a(U, { span: 9 }, {
                default: d(() => [
                  a(O, {
                    modelValue: $.label,
                    "onUpdate:modelValue": (w) => $.label = w,
                    placeholder: "名称"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 2
              }, 1024),
              a(U, { span: 9 }, {
                default: d(() => [
                  a(O, {
                    modelValue: $.value,
                    "onUpdate:modelValue": (w) => $.value = w,
                    placeholder: "值"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 2
              }, 1024),
              a(U, { span: 6 }, {
                default: d(() => [
                  B("div", {
                    onClick: (w) => g(b),
                    class: "option-delete-box"
                  }, [
                    a(F(pe))
                  ], 8, Ma)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            a(U, { span: 24 }, {
              default: d(() => [
                B("a", { onClick: o }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : v("", !0),
        e.type === "rules" ? (u(), m(J, {
          key: 2,
          gutter: 8
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(l.value, ($, b) => (u(), L("span", { key: b }, [
              b !== 0 ? (u(), L("div", Fa, [
                a(U, { span: 18 }, {
                  default: d(() => [
                    a(O, {
                      modelValue: $.message,
                      "onUpdate:modelValue": (w) => $.message = w,
                      placeholder: "提示信息"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 2
                }, 1024),
                a(U, { span: 18 }, {
                  default: d(() => [
                    a(O, {
                      modelValue: $.pattern,
                      "onUpdate:modelValue": (w) => $.pattern = w,
                      placeholder: "正则表达式pattern"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 2
                }, 1024),
                a(U, { span: 6 }, {
                  default: d(() => [
                    B("div", {
                      onClick: (w) => g(b),
                      class: "option-delete-box"
                    }, [
                      a(F(pe))
                    ], 8, Oa)
                  ]),
                  _: 2
                }, 1024)
              ])) : v("", !0)
            ]))), 128)),
            a(U, { span: 24 }, {
              default: d(() => [
                B("a", { onClick: V }, "增加校验")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : e.type === "colspan" ? (u(), m(J, {
          key: 3,
          gutter: 8
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(l.value, ($, b) => (u(), L("div", {
              class: "option-change-box",
              key: b
            }, [
              a(U, { span: 18 }, {
                default: d(() => [
                  a(R, {
                    style: { width: "100%" },
                    max: 24,
                    modelValue: $.span,
                    "onUpdate:modelValue": (w) => $.span = w,
                    placeholder: "名称"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 2
              }, 1024),
              a(U, { span: 6 }, {
                default: d(() => [
                  B("div", {
                    onClick: (w) => g(b),
                    class: "option-delete-box"
                  }, [
                    a(F(pe))
                  ], 8, Pa)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            a(U, { span: 24 }, {
              default: d(() => [
                B("a", { onClick: r }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : v("", !0)
      ]);
    };
  }
}), xe = /* @__PURE__ */ be(Aa, [["__scopeId", "data-v-cdf577bb"]]), z = /* @__PURE__ */ Object.assign({
  name: "kCheckbox"
}, {
  __name: "index",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    label: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = N(!1);
    function o() {
      return V(s.modelValue), s.modelValue;
    }
    function r(g) {
      i("update:modelValue", g.target.checked);
    }
    function V(g) {
      l.value = g;
    }
    return (g, y) => {
      const T = D("a-checkbox");
      return u(), m(T, {
        val: o,
        onChange: r,
        checked: l.value,
        disabled: e.disabled
      }, {
        default: d(() => [
          C(oe(e.label), 1)
        ]),
        _: 1
      }, 8, ["checked", "disabled"]);
    };
  }
}), Na = { class: "properties-centent kk-checkbox" }, ja = { class: "properties-body" }, Ra = { class: "hint-box" }, Ha = { class: "flex" }, La = { class: "flex" }, Ba = /* @__PURE__ */ Object.assign({
  name: "formItemProperties"
}, {
  __name: "formItemProperties",
  props: {
    selectItem: {
      type: Object,
      required: !0
    },
    hideModel: {
      type: Boolean,
      default: !1
    },
    tName: {
      type: String
    }
  },
  emits: ["modelChange", "titleChange", "saveForm"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = N({});
    N(!1);
    const o = {
      xs: {
        span: 24
      },
      sm: {
        span: 7
      }
    }, r = {
      xs: {
        span: 24
      },
      sm: {
        span: 17
      }
    }, V = N([]), g = {
      children: "children",
      title: "text",
      key: "id",
      value: "id"
    }, y = N("");
    ue(
      () => s.selectItem,
      (M) => {
        if (~["select", "checkbox", "radio"].indexOf(M.type)) {
          let n = M.model.split("_");
          M.model = M.options.dataType == "code" ? M.model : M.type + M.options.dataType + "_" + n.splice(1).join("_");
        }
        y.value = M.model, l.value = M.options || {};
      }
    ), ue(
      () => l.value.disabled,
      (M) => {
        M && (s.selectItem.rules[0].required = !1);
      }
    ), ue(
      () => s.selectItem.rules,
      (M) => {
        M && M[0].required && (l.value.disabled = !1);
      },
      { deep: !0 }
    ), ue(
      () => l.value.defaultValue,
      (M) => {
        ~["html", "editor"].indexOf(s.selectItem.type) && T(M);
      },
      { deep: !0 }
    ), Ve(() => {
      k();
    });
    function T(M) {
      var n = [
        "alert",
        "eval",
        "onblur",
        "onload",
        "onfocus",
        "onerror",
        "onclick",
        "onMouseOver",
        "onMouseOut",
        "onSelect",
        "onChange",
        "onSubmit",
        "console",
        "href",
        "<iframe>",
        "</iframe>",
        "<img>",
        "</img>",
        "<iframe>",
        "</iframe>",
        "<video>",
        "</video>",
        "<canvas>",
        "</canvas>",
        "<label>",
        "</label>",
        "<span>",
        "</span>",
        "document",
        "location",
        "javascript"
      ];
      for (let x = 0; x < n.length; x++)
        if (M.indexOf(n[x]) != -1) {
          te.error("检测到非法字符！“" + n[x] + "”"), l.value.defaultValue = "", window.alert = function() {
            return !1;
          };
          break;
        }
    }
    function O(M, n) {
      let x = s.selectItem.oldModel.split("_")[0];
      if (!new RegExp("^" + x + "_.*").test(M) && n != "radioChange")
        return y.value = s.selectItem.oldModel, te.error("字段名必须以“" + x + "_”开头！");
      let j = {
        tableName: s.tName,
        newFieldName: M,
        oldFieldName: s.selectItem.oldModel,
        tagName: s.selectItem.type
      };
      s.selectItem.oldModel != y.value && se.post("/form/formField/updateFieldName", j).then((H) => {
        H.statusCode === 200 ? (te.success(H.message), i("modelChange", s.selectItem), s.selectItem.model = M, s.selectItem.oldModel = M, i("saveForm")) : te.error(H.message);
      });
    }
    function U(M) {
      let n = s.selectItem.type, x = y.value.split("_");
      M.target.value === "dynamic" && y.value.split("_")[0] != n + "dynamic" ? y.value = n + "dynamic_" + x.splice(1).join("_") : M.target.value === "static" && y.value.split("_")[0] != n + "static" ? y.value = n + "static_" + x.splice(1).join("_") : M.target.value === "code" && y.value.split("_")[0] != n ? y.value = n + "_" + x.splice(1).join("_") : y.value = M.target.value === "code" ? n + "_" + x.join("_") : n + M.target.value + "_" + x.join("_"), O(y.value, "radioChange");
    }
    function J() {
      i("titleChange", s.selectItem);
    }
    function R(M) {
      s.selectItem.options.textColor = M;
    }
    function $(M) {
      M && (s.selectItem.options.format = "h:mm:ss a");
    }
    function b(M) {
      s.selectItem.options.defaultValue = M;
    }
    function w(M) {
      M === "archive" ? (s.selectItem.options.action = "/system/attachment/upload", s.selectItem.options.data = "{}") : M === "fastdfs" ? (s.selectItem.options.action = "/document/minio/uploadfile", s.selectItem.options.data = "{bucket:zysd-test02}") : M === "oss" ? (s.selectItem.options.action = "/document/oss/multiUpload", s.selectItem.options.data = "{bucketName:zysd-test2,endpoint:oss-cn-beijing.aliyuncs.com}") : M === "minio" ? (s.selectItem.options.action = "/document/minio/uploadfile", s.selectItem.options.data = "{bucket:zysd-test02}") : M === "custom" && (s.selectItem.options.action = "/system/attachment/upload", s.selectItem.options.data = "{}");
    }
    function S(M) {
      M ? s.selectItem.options.format = "YYYY-MM-DD HH:mm:ss" : s.selectItem.options.format = "YYYY-MM-DD";
    }
    function k() {
      se.post("/system/codeItem/getListByLevelId", { levelId: 1 }).then((M) => {
        M.statusCode !== 300 && M.length && (V.value = M);
      });
    }
    function P(M) {
      return new Promise((n) => {
        if (M.$vnode.children) {
          n();
          return;
        }
        let x = M.dataRef.id;
        se.post("/system/codeItem/getListByPid", { pid: x }).then((t) => {
          const j = t;
          M.dataRef.children = j, V.value = [...V.value], n();
        }).catch((t) => {
        });
      });
    }
    function K(M, n, x) {
      s.selectItem.options.codeParams = {
        codeSetId: x.triggerNode.dataRef.codeSetId,
        levelId: x.triggerNode.dataRef.levelId
      };
    }
    return (M, n) => {
      const x = D("a-input"), t = D("a-form-item"), j = D("a-button"), H = D("a-input-search"), I = D("a-select-option"), A = D("a-select"), h = D("a-input-number"), _ = D("a-divider"), q = D("a-radio-button"), Y = D("a-radio-group"), ce = D("a-tree-select"), G = D("a-input-group"), ee = D("a-textarea"), ye = D("a-switch"), ve = D("a-rate"), me = D("a-radio"), we = D("a-form");
      return u(), L("div", Na, [
        B("div", ja, [
          ae(B("p", Ra, "未选择控件", 512), [
            [de, !e.selectItem.key]
          ]),
          ae(a(we, { labelAlign: "left" }, {
            default: d(() => [
              typeof e.selectItem.label < "u" ? (u(), m(t, {
                key: 0,
                labelCol: o,
                wrapperCol: r,
                label: "标签"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: e.selectItem.label,
                    "onUpdate:modelValue": n[0] || (n[0] = (c) => e.selectItem.label = c),
                    placeholder: "请输入",
                    onChange: n[1] || (n[1] = (c) => J())
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              !e.hideModel && typeof e.selectItem.model < "u" && !~["table", "grid", "tabs", "card", "batch", "text", "alert", "html"].indexOf(e.selectItem.type) ? (u(), m(t, {
                key: 1,
                labelCol: o,
                wrapperCol: r,
                label: "数据字段"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: y.value,
                    "onUpdate:modelValue": n[2] || (n[2] = (c) => y.value = c),
                    placeholder: "请输入字段名",
                    onSearch: O
                  }, {
                    enterButton: d(() => [
                      a(j, null, {
                        default: d(() => [...n[122] || (n[122] = [
                          C("保存", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  a(x, {
                    modelValue: e.selectItem.oldModel,
                    "onUpdate:modelValue": n[3] || (n[3] = (c) => e.selectItem.oldModel = c),
                    placeholder: "请输入字段名",
                    type: "hidden"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "input" ? (u(), m(t, {
                key: 2,
                labelCol: o,
                wrapperCol: r,
                label: "输入框type"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.type,
                    "onUpdate:modelValue": n[4] || (n[4] = (c) => l.value.type = c)
                  }, {
                    default: d(() => [
                      a(I, { value: "text" }, {
                        default: d(() => [...n[123] || (n[123] = [
                          C("普通文本框", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "password" }, {
                        default: d(() => [...n[124] || (n[124] = [
                          C("密码框", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.rangePlaceholder < "u" && l.value.range ? (u(), m(t, {
                key: 3,
                labelCol: o,
                wrapperCol: r,
                label: "占位内容"
              }, {
                default: d(() => [
                  a(x, {
                    placeholder: "请输入",
                    modelValue: l.value.rangePlaceholder[0],
                    "onUpdate:modelValue": n[5] || (n[5] = (c) => l.value.rangePlaceholder[0] = c)
                  }, null, 8, ["modelValue"]),
                  a(x, {
                    placeholder: "请输入",
                    modelValue: l.value.rangePlaceholder[1],
                    "onUpdate:modelValue": n[6] || (n[6] = (c) => l.value.rangePlaceholder[1] = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : typeof l.value.placeholder < "u" ? (u(), m(t, {
                key: 4,
                labelCol: o,
                wrapperCol: r,
                label: "占位内容"
              }, {
                default: d(() => [
                  a(x, {
                    placeholder: "请输入",
                    modelValue: l.value.placeholder,
                    "onUpdate:modelValue": n[7] || (n[7] = (c) => l.value.placeholder = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "textarea" ? (u(), m(t, {
                key: 5,
                labelCol: o,
                wrapperCol: r,
                label: "内容高度"
              }, {
                default: d(() => [
                  a(h, {
                    style: { width: "100%" },
                    modelValue: l.value.minRows,
                    "onUpdate:modelValue": n[8] || (n[8] = (c) => l.value.minRows = c),
                    min: 0,
                    placeholder: "最小高度"
                  }, null, 8, ["modelValue"]),
                  a(h, {
                    min: 0,
                    style: { width: "100%" },
                    modelValue: l.value.maxRows,
                    "onUpdate:modelValue": n[9] || (n[9] = (c) => l.value.maxRows = c),
                    placeholder: "最大高度"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.width < "u" ? (u(), m(t, {
                key: 6,
                labelCol: o,
                wrapperCol: r,
                label: "宽度"
              }, {
                default: d(() => [
                  a(x, {
                    placeholder: "百分比或像素,如：100%/100px",
                    modelValue: l.value.width,
                    "onUpdate:modelValue": n[10] || (n[10] = (c) => l.value.width = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.height < "u" ? (u(), m(t, {
                key: 7,
                labelCol: o,
                wrapperCol: r,
                label: "高度"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.height,
                    "onUpdate:modelValue": n[11] || (n[11] = (c) => l.value.height = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.step < "u" ? (u(), m(t, {
                key: 8,
                labelCol: o,
                wrapperCol: r,
                label: "步长"
              }, {
                default: d(() => [
                  a(h, {
                    min: 1,
                    modelValue: l.value.step,
                    "onUpdate:modelValue": n[12] || (n[12] = (c) => l.value.step = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.min < "u" ? (u(), m(t, {
                key: 9,
                labelCol: o,
                wrapperCol: r,
                label: "最小值"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 100,
                    modelValue: l.value.min,
                    "onUpdate:modelValue": n[13] || (n[13] = (c) => l.value.min = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.max < "u" ? (u(), m(t, {
                key: 10,
                labelCol: o,
                wrapperCol: r,
                label: "最大值"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 100,
                    modelValue: l.value.max,
                    "onUpdate:modelValue": n[14] || (n[14] = (c) => l.value.max = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.tabBarGutter < "u" ? (u(), m(t, {
                key: 11,
                labelCol: o,
                wrapperCol: r,
                label: "标签间距"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.tabBarGutter,
                    "onUpdate:modelValue": n[15] || (n[15] = (c) => l.value.tabBarGutter = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.precision < "u" ? (u(), m(t, {
                key: 12,
                labelCol: o,
                wrapperCol: r,
                label: "数值精度"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 50,
                    modelValue: l.value.precision,
                    "onUpdate:modelValue": n[16] || (n[16] = (c) => l.value.precision = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type == "treeSelect" || e.selectItem.type == "cascader" ? (u(), L(Q, { key: 13 }, [
                a(_, null, {
                  default: d(() => [...n[125] || (n[125] = [
                    C("选项配置", -1)
                  ])]),
                  _: 1
                }),
                e.selectItem.type == "treeSelect" ? (u(), m(Y, {
                  key: 0,
                  buttonStyle: "solid",
                  modelValue: l.value.dataType,
                  "onUpdate:modelValue": n[17] || (n[17] = (c) => l.value.dataType = c),
                  class: "margin-bottom-xs"
                }, {
                  default: d(() => [
                    a(q, { value: "code" }, {
                      default: d(() => [...n[126] || (n[126] = [
                        C(" 树形字典 ", -1)
                      ])]),
                      _: 1
                    }),
                    a(q, { value: "dynamic" }, {
                      default: d(() => [...n[127] || (n[127] = [
                        C(" 动态数据 ", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])) : v("", !0),
                ae(a(G, null, {
                  default: d(() => [
                    a(t, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "字典项"
                    }, {
                      default: d(() => [
                        a(ce, {
                          modelValue: l.value.codeValue,
                          "onUpdate:modelValue": n[18] || (n[18] = (c) => l.value.codeValue = c),
                          "tree-data-simple-mode": "",
                          style: { width: "100%" },
                          "dropdown-style": { maxHeight: "400px", overflow: "auto" },
                          placeholder: "Please select",
                          "tree-data": V.value,
                          "load-data": P,
                          replaceFields: g,
                          onChange: K
                        }, null, 8, ["modelValue", "tree-data"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [de, l.value.dataType === "code"]
                ]),
                ae(a(G, { compact: "" }, {
                  default: d(() => [
                    a(t, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "请求方式",
                      style: { width: "100%" }
                    }, {
                      default: d(() => [
                        a(A, {
                          modelValue: l.value.method,
                          "onUpdate:modelValue": n[19] || (n[19] = (c) => l.value.method = c),
                          style: { width: "100%" }
                        }, {
                          default: d(() => [
                            a(I, { value: "get" }, {
                              default: d(() => [...n[128] || (n[128] = [
                                C("get", -1)
                              ])]),
                              _: 1
                            }),
                            a(I, { value: "post" }, {
                              default: d(() => [...n[129] || (n[129] = [
                                C("post", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(t, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "数据接口"
                    }, {
                      default: d(() => [
                        a(x, {
                          modelValue: l.value.url,
                          "onUpdate:modelValue": n[20] || (n[20] = (c) => l.value.url = c),
                          title: l.value.url,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"]),
                        a(ee, {
                          row: 4,
                          modelValue: l.value.parameter,
                          "onUpdate:modelValue": n[21] || (n[21] = (c) => l.value.parameter = c),
                          placeholder: "接口参数"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(t, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "子级接口配置"
                    }, {
                      default: d(() => [
                        a(x, {
                          modelValue: l.value.expandUrl,
                          "onUpdate:modelValue": n[22] || (n[22] = (c) => l.value.expandUrl = c),
                          title: l.value.expandUrl,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"]),
                        a(x, {
                          modelValue: l.value.childParams.key,
                          "onUpdate:modelValue": n[23] || (n[23] = (c) => l.value.childParams.key = c),
                          title: l.value.childParams.key,
                          placeholder: "参数名",
                          style: { width: "50%" }
                        }, null, 8, ["modelValue", "title"]),
                        a(A, {
                          "allow-clear": "",
                          placeholder: "父级节点参数",
                          modelValue: l.value.childParams.parentNode,
                          "onUpdate:modelValue": n[24] || (n[24] = (c) => l.value.childParams.parentNode = c),
                          style: { width: "50%" }
                        }, {
                          default: d(() => [
                            (u(!0), L(Q, null, ne(l.value.parentKey, (c) => (u(), m(I, { key: c }, {
                              default: d(() => [
                                C(oe(c), 1)
                              ]),
                              _: 2
                            }, 1024))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [de, l.value.dataType === "dynamic"]
                ])
              ], 64)) : v("", !0),
              ~["select", "radio", "checkbox"].indexOf(e.selectItem.type) ? (u(), L(Q, { key: 14 }, [
                a(_, null, {
                  default: d(() => [...n[130] || (n[130] = [
                    C("选项配置", -1)
                  ])]),
                  _: 1
                }),
                typeof l.value.options < "u" ? (u(), m(t, {
                  key: 0,
                  label: ""
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.dataType,
                      "onUpdate:modelValue": n[25] || (n[25] = (c) => l.value.dataType = c),
                      class: "margin-bottom-xs",
                      onChange: U
                    }, {
                      default: d(() => [
                        a(q, { value: "dynamic" }, {
                          default: d(() => [...n[131] || (n[131] = [
                            C(" 动态 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "static" }, {
                          default: d(() => [...n[132] || (n[132] = [
                            C(" 静态 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "code" }, {
                          default: d(() => [...n[133] || (n[133] = [
                            C("字典 ", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    ae(a(G, { compact: "" }, {
                      default: d(() => [
                        a(A, {
                          modelValue: l.value.method,
                          "onUpdate:modelValue": n[26] || (n[26] = (c) => l.value.method = c)
                        }, {
                          default: d(() => [
                            a(I, { value: "get" }, {
                              default: d(() => [...n[134] || (n[134] = [
                                C("get", -1)
                              ])]),
                              _: 1
                            }),
                            a(I, { value: "post" }, {
                              default: d(() => [...n[135] || (n[135] = [
                                C("post", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        a(x, {
                          style: { width: "72%" },
                          modelValue: l.value.url,
                          "onUpdate:modelValue": n[27] || (n[27] = (c) => l.value.url = c),
                          title: l.value.url,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"])
                      ]),
                      _: 1
                    }, 512), [
                      [de, l.value.dataType === "dynamic" && e.selectItem.type != "treeSelect"]
                    ]),
                    ae(a(xe, {
                      modelValue: l.value.options,
                      "onUpdate:modelValue": n[28] || (n[28] = (c) => l.value.options = c),
                      type: ~["cascader", "treeSelect"].indexOf(e.selectItem.type) ? "tab" : "option"
                    }, null, 8, ["modelValue", "type"]), [
                      [de, l.value.dataType === "static"]
                    ]),
                    ae(a(x, {
                      modelValue: l.value.dictCode,
                      "onUpdate:modelValue": n[29] || (n[29] = (c) => l.value.dictCode = c),
                      placeholder: "接口参数"
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.dataType === "code"]
                    ]),
                    ae(a(ee, {
                      modelValue: l.value.dynamicKey,
                      "onUpdate:modelValue": n[30] || (n[30] = (c) => l.value.dynamicKey = c),
                      placeholder: "接口参数"
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.dataType === "dynamic"]
                    ])
                  ]),
                  _: 1
                })) : v("", !0)
              ], 64)) : v("", !0),
              e.selectItem.type === "tabs" ? (u(), m(t, {
                key: 15,
                labelCol: o,
                wrapperCol: r,
                label: "页签配置"
              }, {
                default: d(() => [
                  a(xe, {
                    modelValue: e.selectItem.columns,
                    "onUpdate:modelValue": n[31] || (n[31] = (c) => e.selectItem.columns = c),
                    type: "tab"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(t, {
                key: 16,
                labelCol: o,
                wrapperCol: r,
                label: "表格样式"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.selectItem.options.tableStyle,
                    "onUpdate:modelValue": n[32] || (n[32] = (c) => e.selectItem.options.tableStyle = c),
                    label: "启用表格样式"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.formBorder,
                    "onUpdate:modelValue": n[33] || (n[33] = (c) => e.selectItem.options.formBorder = c),
                    label: "隐藏组件边框样式"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(t, {
                key: 17,
                labelCol: o,
                wrapperCol: r,
                label: "栅格间距"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: e.selectItem.options.gutter,
                    "onUpdate:modelValue": n[34] || (n[34] = (c) => e.selectItem.options.gutter = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(t, {
                key: 18,
                labelCol: o,
                wrapperCol: r,
                label: "布局模式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": n[35] || (n[35] = (c) => l.value.type = c),
                    class: "margin-bottom-xs"
                  }, {
                    default: d(() => [
                      a(q, { value: "default" }, {
                        default: d(() => [...n[136] || (n[136] = [
                          C(" 默认 ", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "flex" }, {
                        default: d(() => [...n[137] || (n[137] = [
                          C(" 弹性布局 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" && l.value.type === "flex" ? (u(), m(t, {
                key: 19,
                labelCol: o,
                wrapperCol: r,
                label: "水平排列"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.justify,
                    "onUpdate:modelValue": n[36] || (n[36] = (c) => l.value.justify = c)
                  }, {
                    default: d(() => [
                      a(I, { value: "start" }, {
                        default: d(() => [...n[138] || (n[138] = [
                          C("start", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "end" }, {
                        default: d(() => [...n[139] || (n[139] = [
                          C("end", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "center" }, {
                        default: d(() => [...n[140] || (n[140] = [
                          C("center", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "space-around" }, {
                        default: d(() => [...n[141] || (n[141] = [
                          C("space-around", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "space-between" }, {
                        default: d(() => [...n[142] || (n[142] = [
                          C("space-between", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" && l.value.type === "flex" ? (u(), m(t, {
                key: 20,
                labelCol: o,
                wrapperCol: r,
                label: "垂直排列"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.align,
                    "onUpdate:modelValue": n[37] || (n[37] = (c) => l.value.align = c)
                  }, {
                    default: d(() => [
                      a(I, { value: "top" }, {
                        default: d(() => [...n[143] || (n[143] = [
                          C("top", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "middle" }, {
                        default: d(() => [...n[144] || (n[144] = [
                          C("middle", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "bottom" }, {
                        default: d(() => [...n[145] || (n[145] = [
                          C("bottom", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(t, {
                key: 21,
                labelCol: o,
                wrapperCol: r,
                label: "列配置项"
              }, {
                default: d(() => [
                  a(xe, {
                    modelValue: e.selectItem.columns,
                    "onUpdate:modelValue": n[38] || (n[38] = (c) => e.selectItem.columns = c),
                    type: "colspan"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "switch" ? (u(), m(t, {
                key: 22,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ye, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[39] || (n[39] = (c) => l.value.defaultValue = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "color" ? (u(), m(t, {
                key: 23,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  B("div", Ha, [
                    a(x, {
                      style: { width: "80% !important" },
                      modelValue: l.value.defaultValue,
                      "onUpdate:modelValue": n[40] || (n[40] = (c) => l.value.defaultValue = c)
                    }, null, 8, ["modelValue"]),
                    a(F(Se), {
                      style: { "margin-left": "5px" },
                      modelValue: l.value.defaultValue,
                      "onUpdate:modelValue": n[41] || (n[41] = (c) => l.value.defaultValue = c),
                      formatType: l.value.formatType,
                      onChange: b
                    }, null, 8, ["modelValue", "formatType"])
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "userPop" ? (u(), m(t, {
                key: 24,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(je), {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[42] || (n[42] = (c) => l.value.defaultValue = c),
                    multiple: l.value.multiple
                  }, null, 8, ["modelValue", "multiple"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "area" ? (u(), m(t, {
                key: 25,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(He), {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[43] || (n[43] = (c) => l.value.defaultValue = c),
                    type: l.value.areaType
                  }, null, 8, ["modelValue", "type"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "icon" ? (u(), m(t, {
                key: 26,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(Ne, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[44] || (n[44] = (c) => l.value.defaultValue = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "depart" ? (u(), m(t, {
                key: 27,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(Re), {
                    multi: !0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[45] || (n[45] = (c) => l.value.defaultValue = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["number", "slider"].indexOf(e.selectItem.type) >= 0 ? (u(), m(t, {
                key: 28,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(h, {
                    step: l.value.step,
                    min: l.value.min || -1 / 0,
                    max: l.value.max || 1 / 0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[46] || (n[46] = (c) => l.value.defaultValue = c)
                  }, null, 8, ["step", "min", "max", "modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "rate" ? (u(), m(t, {
                key: 29,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ve, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[47] || (n[47] = (c) => l.value.defaultValue = c),
                    allowHalf: l.value.allowHalf,
                    count: l.value.max
                  }, null, 8, ["modelValue", "allowHalf", "count"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "date" ? (u(), m(t, {
                key: 30,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  l.value.range ? v("", !0) : (u(), m(x, {
                    key: 0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[48] || (n[48] = (c) => l.value.defaultValue = c),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])),
                  l.value.range ? (u(), m(x, {
                    key: 1,
                    modelValue: l.value.rangeDefaultValue[0],
                    "onUpdate:modelValue": n[49] || (n[49] = (c) => l.value.rangeDefaultValue[0] = c),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])) : v("", !0),
                  l.value.range ? (u(), m(x, {
                    key: 2,
                    modelValue: l.value.rangeDefaultValue[1],
                    "onUpdate:modelValue": n[50] || (n[50] = (c) => l.value.rangeDefaultValue[1] = c),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])) : v("", !0)
                ]),
                _: 1
              })) : v("", !0),
              ![
                "number",
                "radio",
                "checkbox",
                "date",
                "rate",
                "select",
                "switch",
                "slider",
                "html",
                "userPop",
                "depart",
                "area",
                "icon",
                "color",
                "uploadFile",
                "uploadImg",
                "text",
                "treeSelect",
                "cascader",
                "alert"
              ].includes(e.selectItem.type) && typeof l.value.defaultValue < "u" ? (u(), m(t, {
                key: 31,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[51] || (n[51] = (c) => l.value.defaultValue = c),
                    placeholder: typeof l.value.format > "u" ? "请输入" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "area" ? (u(), m(t, {
                key: 32,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.areaType,
                    "onUpdate:modelValue": n[52] || (n[52] = (c) => l.value.areaType = c),
                    class: "margin-bottom-xs"
                  }, {
                    default: d(() => [
                      a(q, { value: "select" }, {
                        default: d(() => [...n[146] || (n[146] = [
                          C(" 下拉框 ", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "cascader" }, {
                        default: d(() => [...n[147] || (n[147] = [
                          C(" 级联 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "html" ? (u(), m(t, {
                key: 33,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ee, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": n[53] || (n[53] = (c) => l.value.defaultValue = c),
                    autoSize: { minRows: 4, maxRows: 8 }
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["input"].includes(e.selectItem.type) ? (u(), m(t, {
                key: 34,
                labelCol: o,
                wrapperCol: r,
                label: "前缀"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.prefix,
                    "onUpdate:modelValue": n[54] || (n[54] = (c) => l.value.prefix = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["input"].includes(e.selectItem.type) ? (u(), m(t, {
                key: 35,
                labelCol: o,
                wrapperCol: r,
                label: "后缀"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.suffix,
                    "onUpdate:modelValue": n[55] || (n[55] = (c) => l.value.suffix = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.format < "u" ? (u(), m(t, {
                key: 36,
                labelCol: o,
                wrapperCol: r,
                label: "时间格式"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.format,
                    "onUpdate:modelValue": n[56] || (n[56] = (c) => l.value.format = c),
                    placeholder: "时间格式如：YYYY-MM-DD HH:mm:ss"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.formatType < "u" && e.selectItem.type === "color" ? (u(), m(t, {
                key: 37,
                labelCol: o,
                wrapperCol: r,
                label: "颜色类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.formatType,
                    "onUpdate:modelValue": n[57] || (n[57] = (c) => l.value.formatType = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "rgba" }, {
                        default: d(() => [...n[148] || (n[148] = [
                          C("rgba", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "hex" }, {
                        default: d(() => [...n[149] || (n[149] = [
                          C("hex", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "hsla" }, {
                        default: d(() => [...n[150] || (n[150] = [
                          C("hsla", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "divider" ? (u(), L(Q, { key: 38 }, [
                a(t, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "标题位置"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.orientation,
                      "onUpdate:modelValue": n[58] || (n[58] = (c) => l.value.orientation = c)
                    }, {
                      default: d(() => [
                        a(q, { value: "left" }, {
                          default: d(() => [...n[151] || (n[151] = [
                            C("左边", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "right" }, {
                          default: d(() => [...n[152] || (n[152] = [
                            C("右边", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                a(t, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "是否虚线"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.dashed,
                      "onUpdate:modelValue": n[59] || (n[59] = (c) => l.value.dashed = c)
                    }, {
                      default: d(() => [
                        a(q, { value: !0 }, {
                          default: d(() => [...n[153] || (n[153] = [
                            C("虚线", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: !1 }, {
                          default: d(() => [...n[154] || (n[154] = [
                            C("实线", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ], 64)) : v("", !0),
              e.selectItem.type === "card" ? (u(), m(t, {
                key: 39,
                labelCol: o,
                wrapperCol: r,
                label: "边框"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.bordered,
                    "onUpdate:modelValue": n[60] || (n[60] = (c) => l.value.bordered = c)
                  }, {
                    default: d(() => [
                      a(q, { value: !0 }, {
                        default: d(() => [...n[155] || (n[155] = [
                          C("显示边框", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: !1 }, {
                        default: d(() => [...n[156] || (n[156] = [
                          C("隐藏边框", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "tabs" ? (u(), m(t, {
                key: 40,
                labelCol: o,
                wrapperCol: r,
                label: "页签位置"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.tabPosition,
                    "onUpdate:modelValue": n[61] || (n[61] = (c) => l.value.tabPosition = c)
                  }, {
                    default: d(() => [
                      a(me, { value: "top" }, {
                        default: d(() => [...n[157] || (n[157] = [
                          C("上", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "right" }, {
                        default: d(() => [...n[158] || (n[158] = [
                          C("右", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "bottom" }, {
                        default: d(() => [...n[159] || (n[159] = [
                          C("下", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "left" }, {
                        default: d(() => [...n[160] || (n[160] = [
                          C("左", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.type < "u" && e.selectItem.type === "tabs" ? (u(), m(t, {
                key: 41,
                labelCol: o,
                wrapperCol: r,
                label: "页签类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": n[62] || (n[62] = (c) => l.value.type = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "line" }, {
                        default: d(() => [...n[161] || (n[161] = [
                          C("line", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "card" }, {
                        default: d(() => [...n[162] || (n[162] = [
                          C("card", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "editable-card" }, {
                        default: d(() => [...n[163] || (n[163] = [
                          C("editable-card", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.size < "u" ? (u(), m(t, {
                key: 42,
                labelCol: o,
                wrapperCol: r,
                label: "大小"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.size,
                    "onUpdate:modelValue": n[63] || (n[63] = (c) => l.value.size = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "large" }, {
                        default: d(() => [...n[164] || (n[164] = [
                          C("大", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "default" }, {
                        default: d(() => [...n[165] || (n[165] = [
                          C("中", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "small" }, {
                        default: d(() => [...n[166] || (n[166] = [
                          C("小", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "button" ? (u(), m(t, {
                key: 43,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.type,
                    "onUpdate:modelValue": n[64] || (n[64] = (c) => l.value.type = c)
                  }, {
                    default: d(() => [
                      a(I, { value: "primary" }, {
                        default: d(() => [...n[167] || (n[167] = [
                          C("主按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "default" }, {
                        default: d(() => [...n[168] || (n[168] = [
                          C("次按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "dashed" }, {
                        default: d(() => [...n[169] || (n[169] = [
                          C("虚线按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "danger" }, {
                        default: d(() => [...n[170] || (n[170] = [
                          C("危险按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "link" }, {
                        default: d(() => [...n[171] || (n[171] = [
                          C("链接按钮", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.downloadWay < "u" ? (u(), m(t, {
                key: 44,
                labelCol: o,
                wrapperCol: r,
                label: "下载方式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.downloadWay,
                    "onUpdate:modelValue": n[65] || (n[65] = (c) => l.value.downloadWay = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "a" }, {
                        default: d(() => [...n[172] || (n[172] = [
                          C("a标签", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "ajax" }, {
                        default: d(() => [...n[173] || (n[173] = [
                          C("ajax", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  ae(a(x, {
                    modelValue: l.value.dynamicFun,
                    "onUpdate:modelValue": n[66] || (n[66] = (c) => l.value.dynamicFun = c),
                    placeholder: "动态函数名"
                  }, null, 8, ["modelValue"]), [
                    [de, l.value.downloadWay === "dynamic"]
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "button" ? (u(), L(Q, { key: 45 }, [
                a(t, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "按钮操作"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.handle,
                      "onUpdate:modelValue": n[67] || (n[67] = (c) => l.value.handle = c)
                    }, {
                      default: d(() => [
                        a(q, { value: "submit" }, {
                          default: d(() => [...n[174] || (n[174] = [
                            C("提交", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "reset" }, {
                          default: d(() => [...n[175] || (n[175] = [
                            C("重置", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    ae(a(x, {
                      modelValue: l.value.dynamicFun,
                      "onUpdate:modelValue": n[68] || (n[68] = (c) => l.value.dynamicFun = c),
                      placeholder: "动态函数名"
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.handle === "dynamic"]
                    ])
                  ]),
                  _: 1
                }),
                a(t, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "按钮形状"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.shape,
                      "onUpdate:modelValue": n[69] || (n[69] = (c) => l.value.shape = c)
                    }, {
                      default: d(() => [
                        a(q, { value: "circle" }, {
                          default: d(() => [...n[176] || (n[176] = [
                            C("圆形", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "round" }, {
                          default: d(() => [...n[177] || (n[177] = [
                            C("弧形 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "" }, {
                          default: d(() => [...n[178] || (n[178] = [
                            C("无", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ], 64)) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(t, {
                key: 46,
                labelCol: o,
                wrapperCol: r,
                label: "辅助描述"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": n[70] || (n[70] = (c) => l.value.description = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(t, {
                key: 47,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": n[71] || (n[71] = (c) => l.value.type = c)
                  }, {
                    default: d(() => [
                      a(me, { value: "success" }, {
                        default: d(() => [...n[179] || (n[179] = [
                          C("成功", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "info" }, {
                        default: d(() => [...n[180] || (n[180] = [
                          C("提示", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "warning" }, {
                        default: d(() => [...n[181] || (n[181] = [
                          C("警告", -1)
                        ])]),
                        _: 1
                      }),
                      a(me, { value: "error" }, {
                        default: d(() => [...n[182] || (n[182] = [
                          C("错误", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(_, { key: 48 }, {
                default: d(() => [...n[183] || (n[183] = [
                  C("操作属性", -1)
                ])]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(t, {
                key: 49,
                label: ""
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: l.value.showIcon,
                    "onUpdate:modelValue": n[72] || (n[72] = (c) => l.value.showIcon = c),
                    label: "显示图标"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.banner,
                    "onUpdate:modelValue": n[73] || (n[73] = (c) => l.value.banner = c),
                    label: "无边框"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.closable,
                    "onUpdate:modelValue": n[74] || (n[74] = (c) => l.value.closable = c),
                    label: "可关闭"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "uploadImg" ? (u(), m(t, {
                key: 50,
                labelCol: o,
                wrapperCol: r,
                label: "样式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.listType,
                    "onUpdate:modelValue": n[75] || (n[75] = (c) => l.value.listType = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "text" }, {
                        default: d(() => [...n[184] || (n[184] = [
                          C("文本", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "picture" }, {
                        default: d(() => [...n[185] || (n[185] = [
                          C("图片", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "picture-card" }, {
                        default: d(() => [...n[186] || (n[186] = [
                          C("卡片", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "uploadImg" ? (u(), m(t, {
                key: 51,
                labelCol: o,
                wrapperCol: r,
                label: "上传方式"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.uploadWay,
                    "onUpdate:modelValue": n[76] || (n[76] = (c) => l.value.uploadWay = c),
                    onChange: w
                  }, {
                    default: d(() => [
                      a(I, { value: "archive" }, {
                        default: d(() => [...n[187] || (n[187] = [
                          C("本地", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "fastdfs" }, {
                        default: d(() => [...n[188] || (n[188] = [
                          C("分布式", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "oss" }, {
                        default: d(() => [...n[189] || (n[189] = [
                          C("阿里云", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "minio" }, {
                        default: d(() => [...n[190] || (n[190] = [
                          C("minio", -1)
                        ])]),
                        _: 1
                      }),
                      a(I, { value: "custom" }, {
                        default: d(() => [...n[191] || (n[191] = [
                          C("自定义", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.action < "u" ? (u(), m(t, {
                key: 52,
                labelCol: o,
                wrapperCol: r,
                label: "上传地址"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.action,
                    "onUpdate:modelValue": n[77] || (n[77] = (c) => l.value.action = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.limit < "u" ? (u(), m(t, {
                key: 53,
                labelCol: o,
                wrapperCol: r,
                label: "最大上传数量"
              }, {
                default: d(() => [
                  a(h, {
                    min: 1,
                    modelValue: l.value.limit,
                    "onUpdate:modelValue": n[78] || (n[78] = (c) => l.value.limit = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.scrollY < "u" ? (u(), m(t, {
                key: 54,
                labelCol: o,
                wrapperCol: r,
                label: "竖向滚动条"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.scrollY,
                    "onUpdate:modelValue": n[79] || (n[79] = (c) => l.value.scrollY = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.fileName < "u" ? (u(), m(t, {
                key: 55,
                labelCol: o,
                wrapperCol: r,
                label: "文件name"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: l.value.fileName,
                    "onUpdate:modelValue": n[80] || (n[80] = (c) => l.value.fileName = c),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.data < "u" ? (u(), m(t, {
                key: 56,
                labelCol: o,
                wrapperCol: r,
                label: "额外参数"
              }, {
                default: d(() => [
                  a(ee, {
                    modelValue: l.value.data,
                    "onUpdate:modelValue": n[81] || (n[81] = (c) => l.value.data = c),
                    placeholder: "严格JSON格式"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(t, {
                key: 57,
                labelCol: o,
                wrapperCol: r,
                label: "文字对齐方式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.textAlign,
                    "onUpdate:modelValue": n[82] || (n[82] = (c) => l.value.textAlign = c)
                  }, {
                    default: d(() => [
                      a(q, { value: "left" }, {
                        default: d(() => [...n[192] || (n[192] = [
                          C("左", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "center" }, {
                        default: d(() => [...n[193] || (n[193] = [
                          C("居中", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "right" }, {
                        default: d(() => [...n[194] || (n[194] = [
                          C("右", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(t, {
                key: 58,
                labelCol: o,
                wrapperCol: r,
                label: "字体大小"
              }, {
                default: d(() => [
                  B("div", null, [
                    a(h, {
                      style: { width: "80% !important" },
                      modelValue: l.value.textSize,
                      "onUpdate:modelValue": n[83] || (n[83] = (c) => l.value.textSize = c),
                      min: 1,
                      max: 50
                    }, null, 8, ["modelValue"]),
                    n[195] || (n[195] = C(" px ", -1))
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(t, {
                key: 59,
                labelCol: o,
                wrapperCol: r,
                label: "字体颜色"
              }, {
                default: d(() => [
                  B("div", La, [
                    a(x, {
                      style: { width: "80% !important" },
                      modelValue: l.value.textColor,
                      "onUpdate:modelValue": n[84] || (n[84] = (c) => l.value.textColor = c)
                    }, null, 8, ["modelValue"]),
                    a(F(Se), {
                      style: { "margin-left": "5px" },
                      modelValue: l.value.textColor,
                      "onUpdate:modelValue": n[85] || (n[85] = (c) => l.value.textColor = c),
                      onChange: R
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(t, {
                key: 60,
                labelCol: o,
                wrapperCol: r,
                label: "字体样式"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: l.value.textBold,
                    "onUpdate:modelValue": n[86] || (n[86] = (c) => l.value.textBold = c),
                    label: "加粗"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textItalic,
                    "onUpdate:modelValue": n[87] || (n[87] = (c) => l.value.textItalic = c),
                    label: "斜体"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textUnderline,
                    "onUpdate:modelValue": n[88] || (n[88] = (c) => l.value.textUnderline = c),
                    label: "下划线"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textStrikethrough,
                    "onUpdate:modelValue": n[89] || (n[89] = (c) => l.value.textStrikethrough = c),
                    label: "删除线"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.hidden < "u" || typeof l.value.disabled < "u" || typeof l.value.readonly < "u" || typeof l.value.clearable < "u" || typeof l.value.multiple < "u" || typeof l.value.range < "u" || typeof l.value.showTime < "u" || typeof l.value.allowHalf < "u" || typeof l.value.showInput < "u" || typeof l.value.animated < "u" || typeof l.value.showprecolor < "u" || typeof l.value.showhistorycolor < "u" || typeof l.value.showPalette < "u" || typeof l.value.canMove < "u" || typeof l.value.showRequiredMark < "u" ? (u(), L(Q, { key: 61 }, [
                a(_, { orientation: "left" }, {
                  default: d(() => [...n[196] || (n[196] = [
                    B("span", { class: "text-bold" }, "操作属性", -1)
                  ])]),
                  _: 1
                }),
                a(t, { label: "" }, {
                  default: d(() => [
                    typeof l.value.hidden < "u" ? (u(), m(z, {
                      key: 0,
                      modelValue: l.value.hidden,
                      "onUpdate:modelValue": n[90] || (n[90] = (c) => l.value.hidden = c),
                      label: "隐藏"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.disabled < "u" ? (u(), m(z, {
                      key: 1,
                      modelValue: l.value.disabled,
                      "onUpdate:modelValue": n[91] || (n[91] = (c) => l.value.disabled = c),
                      label: "禁用"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.ghost < "u" ? (u(), m(z, {
                      key: 2,
                      modelValue: l.value.ghost,
                      "onUpdate:modelValue": n[92] || (n[92] = (c) => l.value.ghost = c),
                      label: "背景透明"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showRequiredMark < "u" ? (u(), m(z, {
                      key: 3,
                      modelValue: l.value.showRequiredMark,
                      "onUpdate:modelValue": n[93] || (n[93] = (c) => l.value.showRequiredMark = c),
                      label: "显示必选标记"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.block < "u" ? (u(), m(z, {
                      key: 4,
                      modelValue: l.value.block,
                      "onUpdate:modelValue": n[94] || (n[94] = (c) => l.value.block = c),
                      label: "block"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.readonly < "u" ? (u(), m(z, {
                      key: 5,
                      modelValue: l.value.readonly,
                      "onUpdate:modelValue": n[95] || (n[95] = (c) => l.value.readonly = c),
                      label: "只读"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.clearable < "u" ? (u(), m(z, {
                      key: 6,
                      modelValue: l.value.clearable,
                      "onUpdate:modelValue": n[96] || (n[96] = (c) => l.value.clearable = c),
                      label: "可清除"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.multiple < "u" ? (u(), m(z, {
                      key: 7,
                      modelValue: l.value.multiple,
                      "onUpdate:modelValue": n[97] || (n[97] = (c) => l.value.multiple = c),
                      label: "多选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.range < "u" ? (u(), m(z, {
                      key: 8,
                      modelValue: l.value.range,
                      "onUpdate:modelValue": n[98] || (n[98] = (c) => l.value.range = c),
                      label: "范围选择"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showTime < "u" ? (u(), m(z, {
                      key: 9,
                      modelValue: l.value.showTime,
                      "onUpdate:modelValue": n[99] || (n[99] = (c) => l.value.showTime = c),
                      label: "时间选择器",
                      onInput: S
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.use12Hours < "u" ? (u(), m(z, {
                      key: 10,
                      modelValue: l.value.use12Hours,
                      "onUpdate:modelValue": n[100] || (n[100] = (c) => l.value.use12Hours = c),
                      onInput: $,
                      label: "12小时制"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.allowHalf < "u" ? (u(), m(z, {
                      key: 11,
                      modelValue: l.value.allowHalf,
                      "onUpdate:modelValue": n[101] || (n[101] = (c) => l.value.allowHalf = c),
                      label: "允许半选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showInput < "u" ? (u(), m(z, {
                      key: 12,
                      modelValue: l.value.showInput,
                      "onUpdate:modelValue": n[102] || (n[102] = (c) => l.value.showInput = c),
                      label: "显示输入框"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showLabel < "u" ? (u(), m(z, {
                      key: 13,
                      modelValue: l.value.showLabel,
                      "onUpdate:modelValue": n[103] || (n[103] = (c) => l.value.showLabel = c),
                      label: "显示Label"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.hideSequence < "u" ? (u(), m(z, {
                      key: 14,
                      modelValue: l.value.hideSequence,
                      "onUpdate:modelValue": n[104] || (n[104] = (c) => l.value.hideSequence = c),
                      label: "隐藏序号"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.drag < "u" ? (u(), m(z, {
                      key: 15,
                      modelValue: l.value.drag,
                      "onUpdate:modelValue": n[105] || (n[105] = (c) => l.value.drag = c),
                      label: "允许拖拽"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showSearch < "u" ? (u(), m(z, {
                      key: 16,
                      modelValue: l.value.showSearch,
                      "onUpdate:modelValue": n[106] || (n[106] = (c) => l.value.showSearch = c),
                      label: "可搜索"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.treeCheckable < "u" ? (u(), m(z, {
                      key: 17,
                      modelValue: l.value.treeCheckable,
                      "onUpdate:modelValue": n[107] || (n[107] = (c) => l.value.treeCheckable = c),
                      label: "可勾选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.animated < "u" ? (u(), m(z, {
                      key: 18,
                      modelValue: l.value.animated,
                      "onUpdate:modelValue": n[108] || (n[108] = (c) => l.value.animated = c),
                      label: "动画切换"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showprecolor < "u" ? (u(), m(z, {
                      key: 19,
                      modelValue: l.value.showprecolor,
                      "onUpdate:modelValue": n[109] || (n[109] = (c) => l.value.showprecolor = c),
                      label: "显示预制颜色"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showhistorycolor < "u" ? (u(), m(z, {
                      key: 20,
                      modelValue: l.value.showhistorycolor,
                      "onUpdate:modelValue": n[110] || (n[110] = (c) => l.value.showhistorycolor = c),
                      label: "显示历史记录"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.showPalette < "u" ? (u(), m(z, {
                      key: 21,
                      modelValue: l.value.showPalette,
                      "onUpdate:modelValue": n[111] || (n[111] = (c) => l.value.showPalette = c),
                      label: "显示色盘"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    typeof l.value.canMove < "u" ? (u(), m(z, {
                      key: 22,
                      modelValue: l.value.canMove,
                      "onUpdate:modelValue": n[112] || (n[112] = (c) => l.value.canMove = c),
                      label: "可拖拽"
                    }, null, 8, ["modelValue"])) : v("", !0)
                  ]),
                  _: 1
                }),
                a(_, { orientation: "left" }, {
                  default: d(() => [...n[197] || (n[197] = [
                    B("span", { class: "text-bold" }, "搜索属性", -1)
                  ])]),
                  _: 1
                }),
                typeof l.value.searchAble < "u" ? (u(), m(z, {
                  key: 0,
                  modelValue: l.value.searchAble,
                  "onUpdate:modelValue": n[113] || (n[113] = (c) => l.value.searchAble = c),
                  label: "可搜索"
                }, null, 8, ["modelValue"])) : v("", !0)
              ], 64)) : v("", !0),
              typeof e.selectItem.rules < "u" && e.selectItem.rules.length > 0 ? (u(), m(_, {
                key: 62,
                orientation: "left"
              }, {
                default: d(() => [...n[198] || (n[198] = [
                  B("span", { class: "text-bold" }, "校验", -1)
                ])]),
                _: 1
              })) : v("", !0),
              typeof e.selectItem.rules < "u" && e.selectItem.rules.length > 0 ? (u(), m(t, {
                key: 63,
                label: ""
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.selectItem.rules[0].required,
                    "onUpdate:modelValue": n[114] || (n[114] = (c) => e.selectItem.rules[0].required = c),
                    label: "必填"
                  }, null, 8, ["modelValue"]),
                  a(x, {
                    modelValue: e.selectItem.rules[0].message,
                    "onUpdate:modelValue": n[115] || (n[115] = (c) => e.selectItem.rules[0].message = c),
                    placeholder: "必填校验提示信息"
                  }, null, 8, ["modelValue"]),
                  a(xe, {
                    modelValue: e.selectItem.rules,
                    "onUpdate:modelValue": n[116] || (n[116] = (c) => e.selectItem.rules = c),
                    type: "rules"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(t, {
                key: 64,
                labelCol: o,
                wrapperCol: r,
                label: "表格样式CSS"
              }, {
                default: d(() => [
                  a(x, {
                    modelValue: e.selectItem.options.customStyle,
                    "onUpdate:modelValue": n[117] || (n[117] = (c) => e.selectItem.options.customStyle = c)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(t, {
                key: 65,
                labelCol: o,
                wrapperCol: r,
                label: "属性"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.selectItem.options.bordered,
                    "onUpdate:modelValue": n[118] || (n[118] = (c) => e.selectItem.options.bordered = c),
                    label: "显示边框"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.bright,
                    "onUpdate:modelValue": n[119] || (n[119] = (c) => e.selectItem.options.bright = c),
                    label: "鼠标经过点亮"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.small,
                    "onUpdate:modelValue": n[120] || (n[120] = (c) => e.selectItem.options.small = c),
                    label: "紧凑型"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.formBorder,
                    "onUpdate:modelValue": n[121] || (n[121] = (c) => e.selectItem.options.formBorder = c),
                    label: "隐藏组件边框"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(t, {
                key: 66,
                labelCol: o,
                wrapperCol: r,
                label: "提示"
              }, {
                default: d(() => [...n[199] || (n[199] = [
                  B("p", null, " 请点击右键增加行列，或者合并单元格 ", -1)
                ])]),
                _: 1
              })) : v("", !0)
            ]),
            _: 1
          }, 512), [
            [de, e.selectItem.key]
          ])
        ])
      ]);
    };
  }
}), qa = /* @__PURE__ */ be(Ba, [["__scopeId", "data-v-d4897c52"]]), Ja = { class: "properties-centent kk-checkbox" }, Ka = { class: "properties-body" }, za = { class: "change-col-box" }, Ea = /* @__PURE__ */ Object.assign({
  name: "formProperties"
}, {
  __name: "formProperties",
  props: {
    config: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const p = e, s = {
      xs: {
        span: 24
      },
      sm: {
        span: 7
      }
    }, i = {
      xs: {
        span: 24
      },
      sm: {
        span: 17
      }
    };
    function l(o) {
      p.config.labelCol.xs = p.config.labelCol.sm = p.config.labelCol.md = p.config.labelCol.lg = p.config.labelCol.xl = p.config.labelCol.xxl = o, p.config.wrapperCol.xs = p.config.wrapperCol.sm = p.config.wrapperCol.md = p.config.wrapperCol.lg = p.config.wrapperCol.xl = p.config.wrapperCol.xxl = 24 - o;
    }
    return (o, r) => {
      const V = D("a-form-item"), g = D("a-radio-button"), y = D("a-radio-group"), T = D("a-slider"), O = D("a-input-number"), U = D("a-input"), J = D("a-form");
      return u(), L("div", Ja, [
        B("div", Ka, [
          a(J, { labelAlign: "left" }, {
            default: d(() => [
              a(V, { label: "" }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.config.print,
                    "onUpdate:modelValue": r[0] || (r[0] = (R) => e.config.print = R),
                    label: "表单打印"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              typeof e.config.layout < "u" ? (u(), m(V, {
                key: 0,
                label: "表单布局",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  a(y, {
                    buttonStyle: "solid",
                    modelValue: e.config.layout,
                    "onUpdate:modelValue": r[1] || (r[1] = (R) => e.config.layout = R)
                  }, {
                    default: d(() => [
                      a(g, { value: "horizontal" }, {
                        default: d(() => [...r[7] || (r[7] = [
                          C("水平", -1)
                        ])]),
                        _: 1
                      }),
                      a(g, { value: "vertical" }, {
                        default: d(() => [...r[8] || (r[8] = [
                          C("垂直", -1)
                        ])]),
                        _: 1
                      }),
                      a(g, { value: "inline" }, {
                        default: d(() => [...r[9] || (r[9] = [
                          C("行内", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof e.config.layout < "u" ? (u(), m(V, {
                key: 1,
                label: "标签对齐",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  a(y, {
                    buttonStyle: "solid",
                    modelValue: e.config.labelAlign,
                    "onUpdate:modelValue": r[2] || (r[2] = (R) => e.config.labelAlign = R)
                  }, {
                    default: d(() => [
                      a(g, { value: "left" }, {
                        default: d(() => [...r[10] || (r[10] = [
                          C("左对齐", -1)
                        ])]),
                        _: 1
                      }),
                      a(g, { value: "right" }, {
                        default: d(() => [...r[11] || (r[11] = [
                          C("右对齐", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              a(V, {
                label: "标签布局",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  B("div", za, [
                    a(T, {
                      id: "test",
                      max: 24,
                      min: 0,
                      modelValue: e.config.labelCol.xs,
                      "onUpdate:modelValue": r[3] || (r[3] = (R) => e.config.labelCol.xs = R),
                      onChange: l
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                _: 1
              }),
              a(V, {
                label: "预览模态框宽度",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  a(O, {
                    style: { width: "100%" },
                    modelValue: e.config.width,
                    "onUpdate:modelValue": r[4] || (r[4] = (R) => e.config.width = R)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              a(V, {
                label: "表单CSS",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  a(U, {
                    modelValue: e.config.customStyle,
                    "onUpdate:modelValue": r[5] || (r[5] = (R) => e.config.customStyle = R)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              a(V, {
                label: "表单属性",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [
                  typeof e.config.hideRequiredMark < "u" ? (u(), m(z, {
                    key: 0,
                    modelValue: e.config.hideRequiredMark,
                    "onUpdate:modelValue": r[6] || (r[6] = (R) => e.config.hideRequiredMark = R),
                    label: "隐藏必选标记"
                  }, null, 8, ["modelValue"])) : v("", !0)
                ]),
                _: 1
              }),
              a(V, {
                label: "提示",
                labelCol: s,
                wrapperCol: i
              }, {
                default: d(() => [...r[12] || (r[12] = [
                  B("span", null, "实际预览效果请点击预览查看", -1)
                ])]),
                _: 1
              })
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), Ya = /* @__PURE__ */ be(Ea, [["__scopeId", "data-v-c56cefe7"]]), Ga = { class: "left" }, Wa = { class: "right" }, Xa = /* @__PURE__ */ Object.assign({
  name: "KFormDesign"
}, {
  __name: "index",
  props: {
    title: {
      type: String,
      default: "表单设计器 --by simple-ui"
    },
    showHead: {
      type: Boolean,
      default: !0
    },
    toolbarsTop: {
      type: Boolean,
      default: !1
    },
    toolbars: {
      type: Array,
      default: () => [
        "save",
        "preview",
        "importJson",
        "exportJson",
        "exportCode",
        "reset",
        "close"
      ]
    },
    showToolbarsText: {
      type: Boolean,
      default: !1
    },
    fields: {
      type: Array,
      default: () => [
        "input",
        "textarea",
        "number",
        "select",
        "checkbox",
        "radio",
        "date",
        "time",
        "rate",
        "slider",
        "uploadFile",
        "uploadImg",
        "cascader",
        "treeSelect",
        "batch",
        "editor",
        "switch",
        "button",
        "alert",
        "text",
        "html",
        "divider",
        "card",
        "tabs",
        "grid",
        "table"
      ]
    },
    hideModel: {
      // 隐藏数据字段
      type: Boolean,
      default: !1
    }
  },
  emits: ["save", "close"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = Ke, r = N(0);
    N(0);
    const V = N(!1), g = N(""), y = N([
      "button",
      "divider",
      "card",
      "grid",
      "table",
      "alert",
      "text",
      "html"
    ]), T = N({
      list: [],
      config: {
        layout: "horizontal",
        labelCol: { xs: 4, sm: 4, md: 4, lg: 4, xl: 4, xxl: 4 },
        wrapperCol: { xs: 18, sm: 18, md: 18, lg: 18, xl: 18, xxl: 18 },
        hideRequiredMark: !1,
        customStyle: "",
        columns: "one",
        labelAlign: "right",
        print: !1,
        width: 850
      }
    }), O = N({
      key: ""
    }), U = N(!1), J = N(!1), R = N(null), $ = N(null), b = N(null), w = N(null), S = N(null), k = le(() => !1), P = le(() => Sa.filter((G) => i.fields.includes(G.type))), K = le(() => gl.filter((G) => i.fields.includes(G.type)));
    le(() => {
      let G = window.localStorage.getItem(
        "collapseDefaultActiveKey"
      );
      return G ? G.split(",") : ["1"];
    }), Ve(() => {
    });
    function M() {
      U.value = !0, J.value = !0;
    }
    function n(G, ee) {
      const ye = G[ee].type + "_" + (/* @__PURE__ */ new Date()).getTime();
      G[ee] = {
        ...G[ee],
        key: ye,
        model: ye
      }, y.value.includes(G[ee].type) && delete G[ee].model;
    }
    function x(G) {
      if (!O.value.key) {
        const ee = G.type + "_" + (/* @__PURE__ */ new Date()).getTime();
        G = {
          ...G,
          key: ee,
          model: ee
        }, y.value.includes(G.type) && delete G.model;
        const ye = JSON.stringify(G), ve = JSON.parse(ye);
        return delete ve.icon, delete ve.component, T.value.list.push(ve), h(ve), !1;
      }
      R.value.handleCopy(!1, G);
    }
    function t() {
      $.value.jsonData = T.value, $.value.visible = !0;
    }
    function j() {
      b.value.formData = T.value, b.value.visible = !0, b.value.onOpen();
    }
    function H() {
      w.value.jsonData = T.value, w.value.visible = !0;
    }
    function I() {
      S.value.jsonData = T.value, S.value.previewWidth = T.value.config.width, S.value.visible = !0;
    }
    function A() {
      nl.confirm({
        title: "警告",
        content: "是否确认清空内容?",
        okText: "是",
        okType: "danger",
        cancelText: "否",
        onOk: () => {
          T.value.list = [], h({ key: "" }), te.success("已清空");
        }
      });
    }
    function h(G) {
      let ee = (/* @__PURE__ */ new Date()).getTime();
      if (ee - r.value < 100)
        return !1;
      r.value = ee, O.value = G, G.key ? (g.value = G.type, V.value = !0) : V.value = !1;
    }
    function _(G) {
      try {
        return typeof G != "object" ? !1 : (G.value = G, h({ key: "" }), !0);
      } catch (ee) {
        return console.error(ee), !1;
      }
    }
    function q(G) {
      g.value = G;
    }
    function Y() {
      l("save", JSON.stringify(T.value));
    }
    function ce() {
      l("close");
    }
    return p({ handleSetData: _, handleSetSelectItem: h, handleDownload: M }), (G, ee) => {
      const ye = D("a-tab-pane"), ve = D("a-tabs"), me = D("a-config-provider");
      return u(), m(me, { locale: F(o) }, {
        default: d(() => [
          B("div", {
            class: W([
              "form-designer-container-9136076486841527",
              { mobile: k.value }
            ])
          }, [
            e.toolbarsTop ? (u(), m(Ae, {
              key: 0,
              showToolbarsText: e.showToolbarsText,
              toolbars: e.toolbars,
              emptyElement: !0,
              onHandleSave: Y,
              onHandlePreview: I,
              onHandleOpenImportJsonModal: H,
              onHandleOpenCodeModal: j,
              onHandleOpenJsonModal: t,
              onHandleReset: A,
              onHandleClose: ce,
              onHandleDownloads: M
            }, {
              '"left-action"': d(() => [
                Ce(G.$slots, "left-action")
              ]),
              '"right-action"': d(() => [
                Ce(G.$slots, "right-action")
              ]),
              _: 3
            }, 8, ["showToolbarsText", "toolbars"])) : v("", !0),
            B("div", {
              class: W(["content", {
                "show-head": e.showHead,
                "toolbars-top": e.toolbarsTop,
                "show-head-and-toolbars-top": e.toolbarsTop && e.showHead
              }])
            }, [
              B("aside", Ga, [
                a(Te, {
                  title: "基础控件",
                  list: P.value,
                  onGenerateKey: n,
                  onHandleListPush: x,
                  onStart: q
                }, null, 8, ["list"]),
                a(Te, {
                  title: "布局控件",
                  list: K.value,
                  onGenerateKey: n,
                  onHandleListPush: x,
                  onStart: q
                }, null, 8, ["list"]),
                a(Te, {
                  title: "自定义组件",
                  list: F(Ua),
                  onGenerateKey: n,
                  onHandleListPush: x,
                  onStart: q
                }, null, 8, ["list"])
              ]),
              B("section", null, [
                e.toolbarsTop ? v("", !0) : (u(), m(Ae, {
                  key: 0,
                  showToolbarsText: e.showToolbarsText,
                  toolbars: e.toolbars,
                  emptyElement: !0,
                  onHandleSave: Y,
                  onHandlePreview: I,
                  onHandleOpenImportJsonModal: H,
                  onHandleOpenCodeModal: j,
                  onHandleOpenJsonModal: t,
                  onHandleReset: A,
                  onHandleClose: ce,
                  onHandleDownloads: M
                }, {
                  '"left-action"': d(() => [
                    Ce(G.$slots, "left-action")
                  ]),
                  '"right-action"': d(() => [
                    Ce(G.$slots, "right-action")
                  ]),
                  _: 3
                }, 8, ["showToolbarsText", "toolbars"])),
                a(yl, {
                  class: W({ "no-toolbars-top": !e.toolbarsTop }),
                  data: T.value,
                  selectItem: O.value,
                  noModel: y.value,
                  hideModel: e.hideModel,
                  startType: g.value,
                  ref_key: "KFCP",
                  ref: R,
                  onHandleSetSelectItem: h
                }, null, 8, ["class", "data", "selectItem", "noModel", "hideModel", "startType"]),
                a(Ee, {
                  ref_key: "jsonModal",
                  ref: $
                }, null, 512),
                a(pa, {
                  ref_key: "codeModal",
                  ref: b
                }, null, 512),
                a(bl, {
                  ref_key: "importJsonModalRef",
                  ref: w,
                  onHandleSetSelectItem: h
                }, null, 512),
                a(Ye, {
                  ref_key: "previewModalRef",
                  ref: S
                }, null, 512)
              ]),
              B("aside", Wa, [
                a(ve, { "default-active-key": "1" }, {
                  default: d(() => [
                    a(ye, {
                      key: "1",
                      tab: "组件属性",
                      "force-render": ""
                    }, {
                      default: d(() => [
                        a(qa, {
                          class: W([{ "show-properties": !0 }, "form-item-properties"]),
                          selectItem: O.value,
                          hideModel: e.hideModel,
                          onHandleHide: ee[0] || (ee[0] = (we) => V.value = !1)
                        }, null, 8, ["selectItem", "hideModel"])
                      ]),
                      _: 1
                    }),
                    a(ye, {
                      key: "2",
                      tab: "表单属性"
                    }, {
                      default: d(() => [
                        a(Ya, {
                          config: T.value.config
                        }, null, 8, ["config"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])
            ], 2)
          ], 2)
        ]),
        _: 3
      }, 8, ["locale"]);
    };
  }
}), Qa = ["colspan", "rowspan"], Za = { key: 4 }, _a = { key: 5 }, eo = /* @__PURE__ */ Object.assign({
  name: "buildBlocks",
  inheritAttrs: !1
}, {
  __name: "buildBlocks",
  props: {
    record: {
      type: Object,
      required: !0
    },
    tableName: {
      type: String
    },
    isMultiForm: {
      type: String
    },
    formConfig: {
      type: Object,
      required: !0
    },
    config: {
      type: Object,
      default: () => ({})
    },
    dynamicData: {
      type: Object,
      required: !0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formUuid: {
      type: String
    }
  },
  emits: ["change", "handleReset"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = N([]);
    ue(
      () => i.record,
      (g) => {
        const { options: y, model: T } = g;
        y && y.type === "associate" && y.defaultValue && l("change", y.defaultValue, T);
      },
      { immediate: !0 }
    );
    function r() {
      let g = o.value;
      if (typeof g == "object" && g instanceof Array) {
        for (let y = 0; g.length > y; y++)
          if (!g[y].validationSubform())
            return !1;
        return !0;
      } else return typeof g < "u" ? g.validationSubform() : !0;
    }
    function V(g, y) {
      l("change", g, y);
    }
    return p({ validationSubform: r }), (g, y) => {
      const T = D("buildBlocks", !0), O = D("a-tab-pane"), U = D("a-tabs"), J = D("a-col"), R = D("a-row"), $ = D("a-card");
      return e.record.type === "tabs" ? (u(), m(U, {
        key: 0,
        class: "grid-row",
        "default-active-key": 0,
        tabBarGutter: e.record.options.tabBarGutter,
        type: e.record.options.type,
        size: e.record.options.size,
        tabPosition: e.record.options.tabPosition,
        animated: e.record.options.animated
      }, {
        default: d(() => [
          (u(!0), L(Q, null, ne(e.record.columns, (b, w) => (u(), m(O, {
            key: w,
            tab: b.label
          }, {
            default: d(() => [
              (u(!0), L(Q, null, ne(b.list, (S) => (u(), m(T, ge({
                ref_for: !0,
                ref_key: "nestedComponents",
                ref: o,
                onHandleReset: y[0] || (y[0] = (k) => g.$emit("handleReset")),
                onChange: V,
                disabled: e.disabled,
                dynamicData: e.dynamicData,
                key: S.key,
                record: S,
                formConfig: e.formConfig,
                config: e.config
              }, { ref_for: !0 }, g.$attrs), null, 16, ["disabled", "dynamicData", "record", "formConfig", "config"]))), 128))
            ]),
            _: 2
          }, 1032, ["tab"]))), 128))
        ]),
        _: 1
      }, 8, ["tabBarGutter", "type", "size", "tabPosition", "animated"])) : e.record.type === "grid" ? (u(), m(R, ge({
        key: 1,
        class: [
          "grid-row",
          e.record.options.tableStyle ? "grid-row-tabel" : "",
          e.record.options.formBorder ? "grid-row-form-border" : ""
        ],
        gutter: e.record.options.gutter || 0
      }, {
        type: e.record.options.type === "default" ? void 0 : "flex",
        align: e.record.options.type === "default" ? void 0 : e.record.options.align,
        justify: e.record.options.type === "default" ? void 0 : e.record.options.justify
      }), {
        default: d(() => [
          (u(!0), L(Q, null, ne(e.record.columns, (b, w) => (u(), m(J, {
            class: "grid-col",
            key: w,
            span: b.span || 0
          }, {
            default: d(() => [
              (u(!0), L(Q, null, ne(b.list, (S) => (u(), m(T, ge({
                ref_for: !0,
                ref_key: "nestedComponents",
                ref: o,
                onHandleReset: y[1] || (y[1] = (k) => g.$emit("handleReset")),
                onChange: V,
                disabled: e.disabled,
                dynamicData: e.dynamicData,
                key: S.key,
                record: S,
                formConfig: e.formConfig,
                config: e.config
              }, { ref_for: !0 }, g.$attrs), null, 16, ["disabled", "dynamicData", "record", "formConfig", "config"]))), 128))
            ]),
            _: 2
          }, 1032, ["span"]))), 128))
        ]),
        _: 1
      }, 16, ["class", "gutter"])) : e.record.type === "card" ? (u(), m($, {
        key: 2,
        class: "grid-row",
        title: e.record.label,
        bordered: e.record.options.bordered ? e.record.options.bordered : !1
      }, {
        default: d(() => [
          (u(!0), L(Q, null, ne(e.record.list, (b) => (u(), m(T, ge({
            ref_for: !0,
            ref_key: "nestedComponents",
            ref: o,
            onHandleReset: y[2] || (y[2] = (w) => g.$emit("handleReset")),
            onChange: V,
            disabled: e.disabled,
            dynamicData: e.dynamicData,
            key: b.key,
            record: b,
            formConfig: e.formConfig,
            config: e.config
          }, { ref_for: !0 }, g.$attrs), null, 16, ["disabled", "dynamicData", "record", "formConfig", "config"]))), 128))
        ]),
        _: 1
      }, 8, ["title", "bordered"])) : e.record.type === "table" ? (u(), L("table", {
        key: 3,
        class: W(["kk-table-9136076486841527", {
          bright: e.record.options.bright,
          small: e.record.options.small,
          bordered: e.record.options.bordered,
          formBorder: e.record.options.formBorder
        }]),
        style: Z(e.record.options.customStyle)
      }, [
        (u(!0), L(Q, null, ne(e.record.trs, (b, w) => (u(), L("tr", { key: w }, [
          (u(!0), L(Q, null, ne(b.tds, (S, k) => (u(), L("td", {
            class: "table-td",
            key: k,
            colspan: S.colspan,
            rowspan: S.rowspan
          }, [
            (u(!0), L(Q, null, ne(S.list, (P) => (u(), m(T, ge({
              ref_for: !0,
              ref_key: "nestedComponents",
              ref: o,
              onHandleReset: y[3] || (y[3] = (K) => g.$emit("handleReset")),
              onChange: V,
              disabled: e.disabled,
              dynamicData: e.dynamicData,
              key: P.key,
              record: P,
              formConfig: e.formConfig,
              config: e.config
            }, { ref_for: !0 }, g.$attrs), null, 16, ["disabled", "dynamicData", "record", "formConfig", "config"]))), 128))
          ], 8, Qa))), 128))
        ]))), 128))
      ], 6)) : e.record.type === "nestedColumn" ? (u(), L("div", Za, [
        (u(!0), L(Q, null, ne(e.record.list, (b) => (u(), m(T, ge({
          ref_for: !0,
          ref_key: "nestedComponents",
          ref: o,
          onHandleReset: y[4] || (y[4] = (w) => g.$emit("handleReset")),
          onChange: V,
          disabled: e.disabled,
          dynamicData: e.dynamicData,
          key: b.key,
          record: b,
          formConfig: e.formConfig,
          config: e.config
        }, { ref_for: !0 }, g.$attrs), null, 16, ["disabled", "dynamicData", "record", "formConfig", "config"]))), 128))
      ])) : e.record.type === "hidden" ? (u(), L("div", _a)) : (u(), L("div", {
        key: 6,
        class: W([e.formConfig.columns === "two" ? "flexColumnsItem" : ""])
      }, [
        (u(), m(ze, ge({
          class: [e.record.options.hidden ? "hiddenItem" : ""],
          ref_key: "nestedComponents",
          ref: o,
          onHandleReset: y[5] || (y[5] = (b) => g.$emit("handleReset")),
          onChange: V,
          disabled: e.disabled || e.record.options.disabled,
          dynamicData: e.dynamicData,
          key: e.record.key,
          record: e.record,
          tableName: e.tableName,
          isMultiForm: e.isMultiForm,
          formConfig: e.formConfig,
          config: e.config,
          formUuid: e.formUuid
        }, g.$attrs), null, 16, ["class", "disabled", "dynamicData", "record", "tableName", "isMultiForm", "formConfig", "config", "formUuid"]))
      ], 2));
    };
  }
}), lo = /* @__PURE__ */ Object.assign({
  name: "KFormBuild",
  inheritAttrs: !1
}, {
  __name: "index",
  props: {
    value: {
      type: Object,
      required: !0
    },
    tableName: {
      type: String
    },
    isMultiForm: {
      type: String
    },
    dynamicData: {
      type: Object,
      default: () => ({})
    },
    config: {
      type: Object,
      default: () => ({})
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    outputString: {
      type: Boolean,
      default: !1
    },
    defaultValue: {
      type: Object,
      default: () => ({})
    },
    formUuid: {
      type: String
    }
  },
  emits: ["submit", "change"],
  setup(e, { expose: p, emit: s }) {
    const i = e, l = s, o = Ke, r = xl({}), V = N(null), g = N([]);
    al("formModel", r);
    function y() {
      l("submit", O);
    }
    function T() {
      V.value.resetFields();
    }
    function O() {
      return new Promise((k, P) => {
        try {
          V.value.validate().then(async () => {
            for (const M of g.value)
              if (!await M.validationSubform()) {
                P(new Error("subform validation failed"));
                return;
              }
            let K = { ...r };
            if (i.outputString)
              for (let M in K) {
                let n = typeof K[M];
                n === "string" || n === "undefined" || (n === "object" ? K[M] = `k-form-design#${n}#${JSON.stringify(K[M])}` : K[M] = `k-form-design#${n}#${String(K[M])}`);
              }
            k(K);
          }).catch((K) => {
            P(K);
          });
        } catch (K) {
          P(K);
        }
      });
    }
    function U(k) {
      return new Promise((P, K) => {
        try {
          if (k = k || {}, i.outputString) {
            const M = {};
            for (let n in k) {
              let x = k[n];
              if (typeof x == "string" && x.startsWith("k-form-design#")) {
                let t = x.split("#");
                t[1] === "object" ? x = JSON.parse(t[2]) : t[1] === "number" ? x = Number(t[2]) : t[1] === "boolean" && (x = !!t[2]);
              }
              M[n] = x;
            }
            k = M;
          }
          Object.keys(k).forEach((M) => {
            r[M] = k[M];
          }), P();
        } catch (M) {
          K(M);
        }
      });
    }
    function J(k, P, K) {
      k = new Set(k);
      const M = (n) => {
        n.forEach((x) => {
          k.has(x.model) && (x.options[P] = K), x.type === "grid" || x.type === "tabs" ? x.columns.forEach((t) => {
            M(t.list);
          }) : x.type === "card" || x.type === "batch" || x.type === "nestedColumn" || x.type === "hidden" ? M(x.list) : x.type === "table" && x.trs.forEach((t) => {
            t.tds.forEach((j) => {
              M(j.list);
            });
          });
        });
      };
      M(i.value.list);
    }
    function R(k) {
      J(k, "hidden", !0);
    }
    function $(k) {
      J(k, "hidden", !1);
    }
    function b(k) {
      J(k, "disabled", !0);
    }
    function w(k) {
      J(k, "disabled", !1);
    }
    function S(k, P) {
      l("change", k, P), r[P] = k;
    }
    return Ve(() => {
      tl(() => {
        U(i.defaultValue);
      });
    }), p({ getData: O, setData: U, setOptions: J, hide: R, show: $, disable: b, enable: w, reset: T }), (k, P) => {
      const K = D("a-form"), M = D("a-config-provider");
      return u(), m(M, { locale: F(o) }, {
        default: d(() => [
          e.value && typeof e.value.list < "u" && typeof e.value.config < "u" ? (u(), m(K, {
            key: 0,
            ref_key: "formRef",
            ref: V,
            class: W(["k-form-build-9136076486841527", [e.value.config.columns === "two" ? "flexColumns" : ""]]),
            layout: e.value.config.layout,
            labelAlign: e.value.config.labelAlign,
            hideRequiredMark: e.value.config.hideRequiredMark,
            model: r,
            onFinish: y,
            style: Z(e.value.config.customStyle)
          }, {
            default: d(() => [
              (u(!0), L(Q, null, ne(e.value.list, (n, x) => (u(), m(eo, ge({
                ref_for: !0,
                ref_key: "buildBlocksRef",
                ref: g,
                onHandleReset: T,
                list: e.value.list,
                record: n,
                tableName: e.tableName,
                isMultiForm: e.isMultiForm,
                dynamicData: e.dynamicData,
                config: e.config,
                disabled: e.disabled,
                formConfig: e.value.config,
                key: x,
                formUuid: e.formUuid,
                onChange: S
              }, { ref_for: !0 }, k.$attrs), null, 16, ["list", "record", "tableName", "isMultiForm", "dynamicData", "config", "disabled", "formConfig", "formUuid"]))), 128))
            ]),
            _: 1
          }, 8, ["class", "layout", "labelAlign", "hideRequiredMark", "model", "style"])) : v("", !0)
        ]),
        _: 1
      }, 8, ["locale"]);
    };
  }
}), to = `<template>
  <div>
    <k-form-build
      :value="jsonData"
      ref="KFB"
      @submit="handleSubmit"
    />
    <button @click="getData">提交</button>
  </div>
</template>
<script>
export default {
  name: 'Demo',
  data () {
    return {
      jsonData: `, ao = `
    }
  },
  methods: {
    handleSubmit(p) {
       // 通过表单提交按钮触发，获取promise对象
       p().then(res => {
         // 获取数据成功
         alert(JSON.stringify(res))
       })
         .catch(err => {
         })
     },
     getData() {
       // 通过函数获取数据
       this.$refs.KFB.getData().then(res => {
         // 获取数据成功
         alert(JSON.stringify(res))
       })
         .catch(err => {
         })
     }
  }
}
<\/script>`, oo = `<!DOCTYPE html>
<html>

<head>
  <title>表单设计器</title>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="http://unpkg.com/k-form-design/lib/k-form-design.css">
</head>

<body>
  <div class="app">
    <k-form-build ref="KFB" @submit="handleSubmit" :value="jsonData"></k-form-build>
    <button @click="getData">提交</button>
  </div>
  <script src="http://cdn.kcz66.com/vue.min.js"><\/script>
  <script src="http://unpkg.com/k-form-design/lib/k-form-design.umd.min.js"><\/script>
  <script>
    let jsonData = `, no = `
    let vm = new Vue({
      el: '.app',
      data: {
        jsonData
      },
      methods: {
        handleSubmit(p) {
          // 通过表单提交按钮触发，获取promise对象
          p().then(res => {
            // 获取数据成功
            alert(JSON.stringify(res))
          })
            .catch(err => {
            })
        },
        getData() {
          // 通过函数获取数据
          this.$refs.KFB.getData().then(res => {
            // 获取数据成功
            alert(JSON.stringify(res))
          })
            .catch(err => {
            })
        }
      }
    })
  <\/script>
</body>

</html>`, uo = /* @__PURE__ */ Object.assign({
  name: "CodeModal"
}, {
  __name: "codeModal",
  setup(e, { expose: p }) {
    const s = N(!1), i = N(""), l = N(""), o = N({});
    ue(s, (V) => {
      V && (i.value = to + JSON.stringify(o.value) + ao, l.value = oo + JSON.stringify(o.value) + no);
    });
    function r() {
      s.value = !1;
    }
    return p({ visible: s, jsonData: o, handleCancel: r }), () => {
    };
  }
}), ro = /* @__PURE__ */ Object.assign({
  name: "MultiFieldsRuleItem"
}, {
  __name: "multiFieldsRuleItem",
  props: {
    modelValue: {
      type: Object
    },
    fieldList: {
      type: Array,
      default: () => []
    },
    nodeId: {
      type: String
    }
  },
  emits: ["onDeleteItem"],
  setup(e, { emit: p }) {
    const s = e, i = p, l = [{
      label: "<",
      value: "lt"
    }, {
      label: "<=",
      value: "le"
    }, {
      label: "=",
      value: "eq"
    }, {
      label: ">",
      value: "gt"
    }, {
      label: ">=",
      value: "ge"
    }, {
      label: "!=",
      value: "ne"
    }, {
      label: "必填",
      value: "require"
    }], o = [{
      label: "必填",
      value: "require"
    }];
    ue(
      () => s.nodeId,
      (T, O) => {
        T && T !== O && (r.value.nodeId = T);
      }
    );
    const r = le(() => s.modelValue), V = le(() => s.fieldList.filter((T) => T.type === "number" || T.type === "input").map((T) => T.model)), g = le(() => V.value.indexOf(r.value.key) === -1 ? o : l);
    function y() {
      i("onDeleteItem");
    }
    return (T, O) => {
      const U = D("a-select-option"), J = D("a-select"), R = D("a-input"), $ = D("a-button");
      return u(), L("div", null, [
        a(J, {
          style: { width: "120px" },
          modelValue: r.value.key,
          "onUpdate:modelValue": O[0] || (O[0] = (b) => r.value.key = b),
          class: "item"
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(e.fieldList, (b) => (u(), m(U, {
              value: b.model,
              key: b.model
            }, {
              default: d(() => [
                C(oe(b.label), 1)
              ]),
              _: 2
            }, 1032, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        a(J, {
          style: { width: "80px" },
          modelValue: r.value.operator,
          "onUpdate:modelValue": O[1] || (O[1] = (b) => r.value.operator = b),
          class: "item"
        }, {
          default: d(() => [
            (u(!0), L(Q, null, ne(g.value, (b) => (u(), m(U, {
              value: b.value,
              key: b.value
            }, {
              default: d(() => [
                C(oe(b.label), 1)
              ]),
              _: 2
            }, 1032, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        r.value.operator !== "require" ? (u(), m(R, {
          key: 0,
          style: { width: "80px" },
          modelValue: r.value.value,
          "onUpdate:modelValue": O[2] || (O[2] = (b) => r.value.value = b),
          class: "item"
        }, null, 8, ["modelValue"])) : v("", !0),
        a($, {
          type: "link",
          style: { color: "red" },
          onClick: y,
          class: "item"
        }, {
          default: d(() => [...O[3] || (O[3] = [
            C("删除", -1)
          ])]),
          _: 1
        })
      ]);
    };
  }
}), io = /* @__PURE__ */ be(ro, [["__scopeId", "data-v-1c126e9f"]]), so = { key: 0 }, mo = { key: 1 }, fo = /* @__PURE__ */ Object.assign({
  name: "MultiFieldsRuleGroup"
}, {
  __name: "multiFieldsRuleGroup",
  props: {
    modelValue: {
      type: Object
    },
    fieldList: {
      type: Array,
      default: () => []
    },
    nodeId: {
      type: String
    }
  },
  emits: ["update:modelValue", "onDeleteItem"],
  setup(e, { emit: p }) {
    const s = {
      dataType: "key",
      key: "",
      operator: "require",
      value: 0,
      nodeId: ""
    }, i = {
      logic: "and",
      dataType: "nodes",
      //nodes
      nodes: []
    }, l = e, o = p, r = [{
      label: "与",
      value: "and"
    }, {
      label: "或",
      value: "or"
    }], V = le(() => l.modelValue);
    ue(
      () => l.nodeId,
      (J, R) => {
        J && J !== R && (V.value.nodeId = J);
      }
    );
    function g() {
      V.value.nodes.push($e.cloneDeep(s)), o("update:modelValue", V.value);
    }
    function y() {
      V.value.nodes.push($e.cloneDeep(i)), o("update:modelValue", V.value);
    }
    function T(J) {
      return l.nodeId + "-" + J;
    }
    function O() {
      o("onDeleteItem");
    }
    function U(J) {
      V.value.nodes.splice(J, 1), o("update:modelValue", V.value);
    }
    return (J, R) => {
      const $ = D("a-select-option"), b = D("a-select"), w = D("a-button"), S = D("a-menu-item"), k = D("a-menu"), P = D("a-dropdown"), K = D("MultiFieldsRuleGroup", !0), M = D("a-card");
      return V.value ? (u(), m(M, {
        key: 0,
        style: { margin: "5px" }
      }, {
        default: d(() => [
          a(b, {
            style: { width: "50px" },
            modelValue: V.value.logic,
            "onUpdate:modelValue": R[0] || (R[0] = (n) => V.value.logic = n)
          }, {
            default: d(() => [
              (u(), L(Q, null, ne(r, (n) => a($, {
                value: n.value,
                key: n.value
              }, {
                default: d(() => [
                  C(oe(n.label), 1)
                ]),
                _: 2
              }, 1032, ["value"])), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          e.nodeId !== "0" ? (u(), m(w, {
            key: 0,
            type: "link",
            style: { color: "red" },
            onClick: O
          }, {
            default: d(() => [...R[1] || (R[1] = [
              C("删除", -1)
            ])]),
            _: 1
          })) : v("", !0),
          a(P, null, {
            overlay: d(() => [
              a(k, null, {
                default: d(() => [
                  a(S, null, {
                    default: d(() => [
                      B("a", {
                        href: "javascript:;",
                        onClick: g
                      }, "条件")
                    ]),
                    _: 1
                  }),
                  a(S, null, {
                    default: d(() => [
                      B("a", {
                        href: "javascript:;",
                        onClick: y
                      }, "条件组")
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            default: d(() => [
              a(w, { type: "link" }, {
                default: d(() => [
                  R[2] || (R[2] = C("新增", -1)),
                  a(F(Ll))
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          (u(!0), L(Q, null, ne(V.value.nodes, (n, x) => (u(), L("div", {
            key: x,
            style: { margin: "5px" }
          }, [
            n.dataType === "key" ? (u(), L("div", so, [
              a(io, {
                modelValue: V.value.nodes[x],
                "onUpdate:modelValue": (t) => V.value.nodes[x] = t,
                fieldList: e.fieldList,
                nodeId: T(x),
                onOnDeleteItem: (t) => U(x)
              }, null, 8, ["modelValue", "onUpdate:modelValue", "fieldList", "nodeId", "onOnDeleteItem"])
            ])) : v("", !0),
            n.dataType === "nodes" ? (u(), L("div", mo, [
              a(K, {
                modelValue: V.value.nodes[x],
                "onUpdate:modelValue": (t) => V.value.nodes[x] = t,
                fieldList: e.fieldList,
                nodeId: T(x),
                onOnDeleteItem: (t) => U(x)
              }, null, 8, ["modelValue", "onUpdate:modelValue", "fieldList", "nodeId", "onOnDeleteItem"])
            ])) : v("", !0)
          ]))), 128))
        ]),
        _: 1
      })) : v("", !0);
    };
  }
}), co = /* @__PURE__ */ be(fo, [["__scopeId", "data-v-877fec71"]]), Vl = {
  logic: "and",
  dataType: "nodes",
  //nodes, key
  nodes: [{
    dataType: "key",
    key: "",
    operator: "require",
    value: 0
  }]
}, el = {
  required: !1,
  message: "",
  vmulti: !1,
  vData: $e.cloneDeep(Vl),
  vMode: "normal",
  vRequired: 0,
  validator: void 0,
  type: "any"
}, yo = {
  name: "MultiFieldsRule"
}, vo = /* @__PURE__ */ Object.assign(yo, {
  name: "MultiFieldsRule"
}, {
  props: {
    fieldList: {
      type: Array,
      default: () => []
    },
    modelValue: {
      type: Object,
      default: () => $e.cloneDeep(el)
    },
    fieldItem: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: p }) {
    const s = ["input", "textarea", "number", "select", "radio", "date", "time", "rate"], i = e, l = p, o = N(!1), r = N($e.cloneDeep(Vl)), V = [{
      label: "必填",
      value: 1
    }, {
      label: "非必填",
      value: 0
    }], g = N(1), y = N(null);
    Ve(() => {
      const b = Object.assign({}, $e.cloneDeep(el), i.modelValue);
      l("update:modelValue", b);
    });
    const T = le(() => i.modelValue), O = le(() => i.fieldList.filter((b) => !!~s.indexOf(b.type)));
    function U() {
      g.value = T.value.vRequired || 0, r.value = $e.cloneDeep(T.value.vData), o.value = !0;
    }
    function J() {
      o.value = !1, r.value = $e.cloneDeep(T.value.vData);
    }
    function R() {
      o.value = !1, T.value.vRequired = g.value, T.value.vData = $e.cloneDeep(r.value);
    }
    function $() {
      const b = T.value.vMode === "multi" ? "normal" : "multi";
      T.value.vMode = b, b === "multi" && (T.value.required = !1);
    }
    return (b, w) => {
      const S = D("a-button"), k = D("a-col"), P = D("a-row"), K = D("a-input"), M = D("a-select-option"), n = D("a-select"), x = D("a-modal");
      return u(), L("div", null, [
        a(P, {
          type: "flex",
          justify: "space-between"
        }, {
          default: d(() => [
            a(k, { order: 1 }, {
              default: d(() => [
                T.value.vMode !== "multi" ? (u(), m(z, {
                  key: 0,
                  modelValue: T.value.required,
                  "onUpdate:modelValue": w[0] || (w[0] = (t) => T.value.required = t),
                  label: "必填"
                }, null, 8, ["modelValue"])) : (u(), m(S, {
                  key: 1,
                  onClick: U
                }, {
                  default: d(() => [...w[4] || (w[4] = [
                    C("编辑", -1)
                  ])]),
                  _: 1
                }))
              ]),
              _: 1
            }),
            a(k, { order: 0 }, {
              default: d(() => [
                a(S, {
                  type: "link",
                  onClick: $
                }, {
                  default: d(() => [
                    C(oe(T.value.vMode === "multi" ? "切换至常规模式" : "切换至多字段模式"), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        a(K, {
          modelValue: T.value.message,
          "onUpdate:modelValue": w[1] || (w[1] = (t) => T.value.message = t),
          placeholder: "必填校验提示信息"
        }, null, 8, ["modelValue"]),
        a(x, {
          title: "校验编辑",
          width: 800,
          open: o.value,
          onCancel: J,
          onOk: R
        }, {
          default: d(() => [
            a(P, { style: { margin: "10px 0" } }, {
              default: d(() => [
                B("span", null, oe(e.fieldItem.fieldItemName), 1),
                a(n, {
                  style: { "margin-left": "15px", width: "80px" },
                  modelValue: g.value,
                  "onUpdate:modelValue": w[2] || (w[2] = (t) => g.value = t)
                }, {
                  default: d(() => [
                    (u(), L(Q, null, ne(V, (t) => a(M, {
                      value: t.value,
                      key: t.label
                    }, {
                      default: d(() => [
                        C(oe(t.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["value"])), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            w[5] || (w[5] = B("span", null, "其他条件：", -1)),
            a(co, {
              ref_key: "firstRuleGroup",
              ref: y,
              fieldList: O.value,
              modelValue: r.value,
              "onUpdate:modelValue": w[3] || (w[3] = (t) => r.value = t),
              nodeId: "0"
            }, null, 8, ["fieldList", "modelValue"])
          ]),
          _: 1
        }, 8, ["open"])
      ]);
    };
  }
}), po = /* @__PURE__ */ be(vo, [["__scopeId", "data-v-b145fd4d"]]), bo = { class: "properties-centent kk-checkbox" }, go = { class: "properties-body" }, Vo = { class: "hint-box" }, wo = { class: "flex" }, Co = { class: "flex" }, ko = /* @__PURE__ */ Object.assign({
  name: "formItemPropertieMult"
}, {
  __name: "formItemPropertiesMult",
  props: {
    selectItem: {
      type: Object,
      required: !0
    },
    hideModel: {
      type: Boolean,
      default: !1
    },
    fieldList: {
      type: Array,
      default: () => []
    },
    fieldItem: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["titleChange"],
  setup(e, { emit: p }) {
    const s = [
      "input",
      "textarea",
      "date",
      "time",
      "number",
      "radio",
      "checkbox",
      "select",
      "rate",
      "switch",
      "slider",
      "uploadImg",
      "uploadFile",
      "cascader",
      "treeSelect"
    ], i = e, l = N({});
    N(!1);
    const o = {
      xs: {
        span: 24
      },
      sm: {
        span: 7
      }
    }, r = {
      xs: {
        span: 24
      },
      sm: {
        span: 17
      }
    }, V = N([]), g = {
      children: "children",
      title: "text",
      key: "id",
      value: "id"
    }, y = N("");
    N([]), N("");
    const T = {
      tips: "",
      //提示属性
      showValueInWorkFlow: !1
    }, O = {
      dictUsingText: 0,
      showValueInWorkFlow: !1
    };
    ue(
      () => i.selectItem,
      {
        handler(x) {
          if (~["select", "checkbox", "radio"].indexOf(x.type)) {
            let t = x.model.split("_");
            x.model = x.options.dataType == "code" ? x.model : x.type + x.options.dataType + "_" + t.splice(1).join("_");
          }
          ~s.indexOf(x.type) && (i.selectItem.options = {
            ...T,
            ...i.selectItem.options
          }), x.type === "select" && (i.selectItem.options = {
            ...O,
            ...i.selectItem.options
          }), y.value = x.model, l.value = x.options || {};
        },
        immediate: !0
      }
    ), ue(
      () => l.value.disabled,
      (x) => {
        x && (i.selectItem.rules[0].required = !1);
      }
    ), ue(
      () => i.selectItem.rules,
      {
        deep: !0,
        handler(x, t) {
          x && x[0].required && (l.value.disabled = !1);
        }
      }
    ), ue(
      () => l.value.defaultValue,
      {
        deep: !0,
        handler(x, t) {
          ~["html", "editor"].indexOf(i.selectItem.type) && J(x);
        }
      }
    ), Ve(() => {
      P();
    });
    function U(x) {
      l.value.defaultValue = x;
    }
    function J(x) {
      var t = [
        "alert",
        "eval",
        "onblur",
        "onload",
        "onfocus",
        "onerror",
        "onclick",
        "onMouseOver",
        "onMouseOut",
        "onSelect",
        "onChange",
        "onSubmit",
        "console",
        "href",
        "<iframe>",
        "</iframe>",
        "<img>",
        "</img>",
        "<iframe>",
        "</iframe>",
        "<video>",
        "</video>",
        "<canvas>",
        "</canvas>",
        "<label>",
        "</label>",
        "<span>",
        "</span>",
        "document",
        "location",
        "javascript"
      ];
      for (let j = 0; j < t.length; j++)
        if (x.indexOf(t[j]) != -1) {
          te.error("检测到非法字符！“" + t[j] + "”"), l.value.defaultValue = "", window.alert = function() {
            return !1;
          };
          break;
        }
    }
    function R(x) {
      let t = i.selectItem.type, j = y.value.split("_");
      x.target.value === "dynamic" && y.value.split("_")[0] != t + "dynamic" ? y.value = t + "dynamic_" + j.splice(1).join("_") : x.target.value === "static" && y.value.split("_")[0] != t + "static" ? y.value = t + "static_" + j.splice(1).join("_") : x.target.value === "code" && y.value.split("_")[0] != t ? y.value = t + "_" + j.splice(1).join("_") : y.value = x.target.value === "code" ? t + "_" + j.join("_") : t + x.target.value + "_" + j.join("_");
    }
    function $(x) {
      i.selectItem.options.textColor = x;
    }
    function b(x) {
      x && (i.selectItem.options.format = "h:mm:ss a");
    }
    function w(x) {
      i.selectItem.options.defaultValue = x;
    }
    function S(x) {
      x === "archive" ? (i.selectItem.options.action = "/system/attachment/upload", i.selectItem.options.data = "{}") : x === "fastdfs" ? (i.selectItem.options.action = "/document/minio/uploadfile", i.selectItem.options.data = "{bucket:zysd-test02}") : x === "oss" ? (i.selectItem.options.action = "/document/oss/multiUpload", i.selectItem.options.data = "{bucketName:zysd-test2,endpoint:oss-cn-beijing.aliyuncs.com}") : x === "minio" ? (i.selectItem.options.action = "/document/minio/uploadfile", i.selectItem.options.data = "{bucket:zysd-test02}") : x === "custom" && (i.selectItem.options.action = "/system/attachment/upload", i.selectItem.options.data = "{}");
    }
    function k(x) {
      x ? i.selectItem.options.format = "YYYY-MM-DD HH:mm:ss" : i.selectItem.options.format = "YYYY-MM-DD";
    }
    function P() {
      se.post("/system/codeItem/getListByLevelId", {
        levelId: 1
      }).then((x) => {
        x.statusCode !== 300 && x.length && (V.value = x);
      });
    }
    function K(x) {
      return new Promise((t) => {
        if (x.$vnode.children) {
          t();
          return;
        }
        let j = x.dataRef.id;
        se.post("/system/codeItem/getListByPid", { pid: j }).then((H) => {
          const I = H;
          x.dataRef.children = I, V.value = [...V.value], t();
        }).catch((H) => {
        });
      });
    }
    function M(x, t, j) {
      i.selectItem.options.codeParams = {
        codeSetId: j.triggerNode.dataRef.codeSetId,
        levelId: j.triggerNode.dataRef.levelId
      };
    }
    function n(x) {
      const t = ["text", "textOne", "textTwo"];
      i.selectItem.type === "select" && (i.selectItem.options.textFeild = t[x]);
    }
    return (x, t) => {
      const j = D("a-select-option"), H = D("a-select"), I = D("a-form-item"), A = D("a-input"), h = D("a-input-number"), _ = D("a-divider"), q = D("a-radio-button"), Y = D("a-radio-group"), ce = D("a-tree-select"), G = D("a-input-group"), ee = D("a-textarea"), ye = D("a-switch"), ve = D("a-rate"), me = D("a-date-picker"), we = D("a-tooltip"), c = D("a-radio"), E = D("a-card"), X = D("a-form");
      return u(), L("div", bo, [
        B("div", go, [
          ae(B("p", Vo, "未选择控件", 512), [
            [de, !e.selectItem.key]
          ]),
          ae(a(X, { labelAlign: "left" }, {
            default: d(() => [
              e.selectItem.type === "input" ? (u(), m(I, {
                key: 0,
                labelCol: o,
                wrapperCol: r,
                label: "输入框type"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: l.value.type,
                    "onUpdate:modelValue": t[0] || (t[0] = (f) => l.value.type = f)
                  }, {
                    default: d(() => [
                      a(j, { value: "text" }, {
                        default: d(() => [...t[148] || (t[148] = [
                          C("普通文本框", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "password" }, {
                        default: d(() => [...t[149] || (t[149] = [
                          C("密码框", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.rangePlaceholder < "u" && l.value.range ? (u(), m(I, {
                key: 1,
                labelCol: o,
                wrapperCol: r,
                label: "占位内容"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "请输入",
                    modelValue: l.value.rangePlaceholder[0],
                    "onUpdate:modelValue": t[1] || (t[1] = (f) => l.value.rangePlaceholder[0] = f)
                  }, null, 8, ["modelValue"]),
                  a(A, {
                    placeholder: "请输入",
                    modelValue: l.value.rangePlaceholder[1],
                    "onUpdate:modelValue": t[2] || (t[2] = (f) => l.value.rangePlaceholder[1] = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              l.value.tips !== void 0 ? (u(), m(I, {
                key: 2,
                labelCol: o,
                wrapperCol: r,
                label: "提示内容"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "请输入",
                    modelValue: l.value.tips,
                    "onUpdate:modelValue": t[3] || (t[3] = (f) => l.value.tips = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.placeholder < "u" ? (u(), m(I, {
                key: 3,
                labelCol: o,
                wrapperCol: r,
                label: "占位内容"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "请输入",
                    modelValue: l.value.placeholder,
                    "onUpdate:modelValue": t[4] || (t[4] = (f) => l.value.placeholder = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.sequenceNumberPrefix < "u" ? (u(), m(I, {
                key: 4,
                labelCol: o,
                wrapperCol: r,
                label: "流水前缀"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "请输入",
                    modelValue: l.value.sequenceNumberPrefix,
                    "onUpdate:modelValue": t[5] || (t[5] = (f) => l.value.sequenceNumberPrefix = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "textarea" ? (u(), m(I, {
                key: 5,
                labelCol: o,
                wrapperCol: r,
                label: "内容高度"
              }, {
                default: d(() => [
                  a(h, {
                    style: { width: "100%" },
                    modelValue: l.value.minRows,
                    "onUpdate:modelValue": t[6] || (t[6] = (f) => l.value.minRows = f),
                    min: 0,
                    placeholder: "最小高度"
                  }, null, 8, ["modelValue"]),
                  a(h, {
                    min: 0,
                    style: { width: "100%" },
                    modelValue: l.value.maxRows,
                    "onUpdate:modelValue": t[7] || (t[7] = (f) => l.value.maxRows = f),
                    placeholder: "最大高度"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.width < "u" ? (u(), m(I, {
                key: 6,
                labelCol: o,
                wrapperCol: r,
                label: "宽度"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "百分比或像素,如：100%/100px",
                    modelValue: l.value.width,
                    "onUpdate:modelValue": t[8] || (t[8] = (f) => l.value.width = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.height < "u" ? (u(), m(I, {
                key: 7,
                labelCol: o,
                wrapperCol: r,
                label: "高度"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.height,
                    "onUpdate:modelValue": t[9] || (t[9] = (f) => l.value.height = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.step < "u" ? (u(), m(I, {
                key: 8,
                labelCol: o,
                wrapperCol: r,
                label: "步长"
              }, {
                default: d(() => [
                  a(h, {
                    min: 1,
                    modelValue: l.value.step,
                    "onUpdate:modelValue": t[10] || (t[10] = (f) => l.value.step = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.min < "u" ? (u(), m(I, {
                key: 9,
                labelCol: o,
                wrapperCol: r,
                label: "最小值"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 100,
                    modelValue: l.value.min,
                    "onUpdate:modelValue": t[11] || (t[11] = (f) => l.value.min = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.max < "u" ? (u(), m(I, {
                key: 10,
                labelCol: o,
                wrapperCol: r,
                label: "最大值"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 100,
                    modelValue: l.value.max,
                    "onUpdate:modelValue": t[12] || (t[12] = (f) => l.value.max = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.tabBarGutter < "u" ? (u(), m(I, {
                key: 11,
                labelCol: o,
                wrapperCol: r,
                label: "标签间距"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.tabBarGutter,
                    "onUpdate:modelValue": t[13] || (t[13] = (f) => l.value.tabBarGutter = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.precision < "u" ? (u(), m(I, {
                key: 12,
                labelCol: o,
                wrapperCol: r,
                label: "数值精度"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    max: 50,
                    modelValue: l.value.precision,
                    "onUpdate:modelValue": t[14] || (t[14] = (f) => l.value.precision = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.sequenceNumberLength < "u" ? (u(), m(I, {
                key: 13,
                labelCol: o,
                wrapperCol: r,
                label: "流水位数"
              }, {
                default: d(() => [
                  a(h, {
                    min: 1,
                    modelValue: l.value.sequenceNumberLength,
                    "onUpdate:modelValue": t[15] || (t[15] = (f) => l.value.sequenceNumberLength = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type == "treeSelect" || e.selectItem.type == "cascader" ? (u(), L(Q, { key: 14 }, [
                a(_, null, {
                  default: d(() => [...t[150] || (t[150] = [
                    C("选项配置", -1)
                  ])]),
                  _: 1
                }),
                e.selectItem.type == "treeSelect" ? (u(), m(Y, {
                  key: 0,
                  buttonStyle: "solid",
                  modelValue: l.value.dataType,
                  "onUpdate:modelValue": t[16] || (t[16] = (f) => l.value.dataType = f),
                  class: "margin-bottom-xs"
                }, {
                  default: d(() => [
                    a(q, { value: "code" }, {
                      default: d(() => [...t[151] || (t[151] = [
                        C(" 树形字典 ", -1)
                      ])]),
                      _: 1
                    }),
                    a(q, { value: "dynamic" }, {
                      default: d(() => [...t[152] || (t[152] = [
                        C(" 动态数据 ", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])) : v("", !0),
                ae(a(G, null, {
                  default: d(() => [
                    a(I, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "字典项"
                    }, {
                      default: d(() => [
                        a(ce, {
                          modelValue: l.value.codeValue,
                          "onUpdate:modelValue": t[17] || (t[17] = (f) => l.value.codeValue = f),
                          "tree-data-simple-mode": "",
                          style: { width: "100%" },
                          "dropdown-style": { maxHeight: "400px", overflow: "auto" },
                          placeholder: "Please select",
                          "tree-data": V.value,
                          "load-data": K,
                          replaceFields: g,
                          onChange: M
                        }, null, 8, ["modelValue", "tree-data"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [de, l.value.dataType === "code"]
                ]),
                ae(a(G, { compact: "" }, {
                  default: d(() => [
                    a(I, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "请求方式",
                      style: { width: "100%" }
                    }, {
                      default: d(() => [
                        a(H, {
                          modelValue: l.value.method,
                          "onUpdate:modelValue": t[18] || (t[18] = (f) => l.value.method = f),
                          style: { width: "100%" }
                        }, {
                          default: d(() => [
                            a(j, { value: "get" }, {
                              default: d(() => [...t[153] || (t[153] = [
                                C("get", -1)
                              ])]),
                              _: 1
                            }),
                            a(j, { value: "post" }, {
                              default: d(() => [...t[154] || (t[154] = [
                                C("post", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(I, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "数据接口"
                    }, {
                      default: d(() => [
                        a(A, {
                          modelValue: l.value.url,
                          "onUpdate:modelValue": t[19] || (t[19] = (f) => l.value.url = f),
                          title: l.value.url,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"]),
                        a(ee, {
                          row: 4,
                          modelValue: l.value.parameter,
                          "onUpdate:modelValue": t[20] || (t[20] = (f) => l.value.parameter = f),
                          placeholder: "接口参数"
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    }),
                    a(I, {
                      labelCol: o,
                      wrapperCol: r,
                      label: "子级接口配置"
                    }, {
                      default: d(() => [
                        a(A, {
                          modelValue: l.value.expandUrl,
                          "onUpdate:modelValue": t[21] || (t[21] = (f) => l.value.expandUrl = f),
                          title: l.value.expandUrl,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"]),
                        a(A, {
                          modelValue: l.value.childParams.key,
                          "onUpdate:modelValue": t[22] || (t[22] = (f) => l.value.childParams.key = f),
                          title: l.value.childParams.key,
                          placeholder: "参数名",
                          style: { width: "50%" }
                        }, null, 8, ["modelValue", "title"]),
                        a(H, {
                          "allow-clear": "",
                          placeholder: "父级节点参数",
                          modelValue: l.value.childParams.parentNode,
                          "onUpdate:modelValue": t[23] || (t[23] = (f) => l.value.childParams.parentNode = f),
                          style: { width: "50%" }
                        }, {
                          default: d(() => [
                            (u(!0), L(Q, null, ne(l.value.parentKey, (f) => (u(), m(j, { key: f }, {
                              default: d(() => [
                                C(oe(f), 1)
                              ]),
                              _: 2
                            }, 1024))), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [de, l.value.dataType === "dynamic"]
                ])
              ], 64)) : v("", !0),
              ~["select", "radio", "checkbox"].indexOf(e.selectItem.type) ? (u(), L(Q, { key: 15 }, [
                a(_, null, {
                  default: d(() => [...t[155] || (t[155] = [
                    C("选项配置", -1)
                  ])]),
                  _: 1
                }),
                typeof l.value.options < "u" ? (u(), m(I, {
                  key: 0,
                  label: ""
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.dataType,
                      "onUpdate:modelValue": t[24] || (t[24] = (f) => l.value.dataType = f),
                      class: "margin-bottom-xs",
                      onChange: R
                    }, {
                      default: d(() => [
                        a(q, { value: "dynamic" }, {
                          default: d(() => [...t[156] || (t[156] = [
                            C(" 动态 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "static" }, {
                          default: d(() => [...t[157] || (t[157] = [
                            C(" 静态 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "code" }, {
                          default: d(() => [...t[158] || (t[158] = [
                            C("字典 ", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    ae(a(G, { compact: "" }, {
                      default: d(() => [
                        a(H, {
                          modelValue: l.value.method,
                          "onUpdate:modelValue": t[25] || (t[25] = (f) => l.value.method = f)
                        }, {
                          default: d(() => [
                            a(j, { value: "get" }, {
                              default: d(() => [...t[159] || (t[159] = [
                                C("get", -1)
                              ])]),
                              _: 1
                            }),
                            a(j, { value: "post" }, {
                              default: d(() => [...t[160] || (t[160] = [
                                C("post", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue"]),
                        a(A, {
                          style: { width: "72%" },
                          modelValue: l.value.url,
                          "onUpdate:modelValue": t[26] || (t[26] = (f) => l.value.url = f),
                          title: l.value.url,
                          placeholder: "请输入接口地址",
                          "allow-clear": ""
                        }, null, 8, ["modelValue", "title"])
                      ]),
                      _: 1
                    }, 512), [
                      [de, l.value.dataType === "dynamic" && e.selectItem.type != "treeSelect"]
                    ]),
                    ae(a(ee, {
                      modelValue: l.value.dynamicKey,
                      "onUpdate:modelValue": t[27] || (t[27] = (f) => l.value.dynamicKey = f),
                      placeholder: "接口参数"
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.dataType === "dynamic"]
                    ]),
                    ae(a(A, {
                      placeholder: "请输入值字段名",
                      modelValue: l.value.valueField,
                      "onUpdate:modelValue": t[28] || (t[28] = (f) => l.value.valueField = f)
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.dataType === "dynamic"]
                    ]),
                    ae(a(A, {
                      placeholder: "请输入标签字段名",
                      modelValue: l.value.textFeild,
                      "onUpdate:modelValue": t[29] || (t[29] = (f) => l.value.textFeild = f)
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.dataType === "dynamic"]
                    ]),
                    ae(a(xe, {
                      modelValue: l.value.options,
                      "onUpdate:modelValue": t[30] || (t[30] = (f) => l.value.options = f),
                      type: ~["cascader", "treeSelect"].indexOf(e.selectItem.type) ? "tab" : "option"
                    }, null, 8, ["modelValue", "type"]), [
                      [de, l.value.dataType === "static"]
                    ]),
                    ae(a(A, {
                      modelValue: l.value.dictCode,
                      "onUpdate:modelValue": t[32] || (t[32] = (f) => l.value.dictCode = f),
                      placeholder: "接口参数"
                    }, {
                      addonBefore: d(() => [
                        a(H, {
                          "default-value": 0,
                          style: { width: "120px" },
                          onChange: n,
                          value: l.value.dictUsingText,
                          "onUpdate:value": t[31] || (t[31] = (f) => l.value.dictUsingText = f)
                        }, {
                          default: d(() => [
                            a(j, { value: 0 }, {
                              default: d(() => [...t[161] || (t[161] = [
                                C("字典名称1", -1)
                              ])]),
                              _: 1
                            }),
                            a(j, { value: 1 }, {
                              default: d(() => [...t[162] || (t[162] = [
                                C("字典名称2", -1)
                              ])]),
                              _: 1
                            }),
                            a(j, { value: 2 }, {
                              default: d(() => [...t[163] || (t[163] = [
                                C("字典名称3", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["value"])
                      ]),
                      _: 1
                    }, 8, ["modelValue"]), [
                      [de, l.value.dataType === "code"]
                    ])
                  ]),
                  _: 1
                })) : v("", !0)
              ], 64)) : v("", !0),
              e.selectItem.type === "tabs" ? (u(), m(I, {
                key: 16,
                labelCol: o,
                wrapperCol: r,
                label: "页签配置"
              }, {
                default: d(() => [
                  a(xe, {
                    modelValue: e.selectItem.columns,
                    "onUpdate:modelValue": t[33] || (t[33] = (f) => e.selectItem.columns = f),
                    type: "tab"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(I, {
                key: 17,
                labelCol: o,
                wrapperCol: r,
                label: "表格样式"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.selectItem.options.tableStyle,
                    "onUpdate:modelValue": t[34] || (t[34] = (f) => e.selectItem.options.tableStyle = f),
                    label: "启用表格样式"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.formBorder,
                    "onUpdate:modelValue": t[35] || (t[35] = (f) => e.selectItem.options.formBorder = f),
                    label: "隐藏组件边框样式"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(I, {
                key: 18,
                labelCol: o,
                wrapperCol: r,
                label: "栅格间距"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: e.selectItem.options.gutter,
                    "onUpdate:modelValue": t[36] || (t[36] = (f) => e.selectItem.options.gutter = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(I, {
                key: 19,
                labelCol: o,
                wrapperCol: r,
                label: "布局模式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": t[37] || (t[37] = (f) => l.value.type = f),
                    class: "margin-bottom-xs"
                  }, {
                    default: d(() => [
                      a(q, { value: "default" }, {
                        default: d(() => [...t[164] || (t[164] = [
                          C(" 默认 ", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "flex" }, {
                        default: d(() => [...t[165] || (t[165] = [
                          C(" 弹性布局 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" && l.value.type === "flex" ? (u(), m(I, {
                key: 20,
                labelCol: o,
                wrapperCol: r,
                label: "水平排列"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: l.value.justify,
                    "onUpdate:modelValue": t[38] || (t[38] = (f) => l.value.justify = f)
                  }, {
                    default: d(() => [
                      a(j, { value: "start" }, {
                        default: d(() => [...t[166] || (t[166] = [
                          C("start", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "end" }, {
                        default: d(() => [...t[167] || (t[167] = [
                          C("end", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "center" }, {
                        default: d(() => [...t[168] || (t[168] = [
                          C("center", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "space-around" }, {
                        default: d(() => [...t[169] || (t[169] = [
                          C("space-around", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "space-between" }, {
                        default: d(() => [...t[170] || (t[170] = [
                          C("space-between", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" && l.value.type === "flex" ? (u(), m(I, {
                key: 21,
                labelCol: o,
                wrapperCol: r,
                label: "垂直排列"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: l.value.align,
                    "onUpdate:modelValue": t[39] || (t[39] = (f) => l.value.align = f)
                  }, {
                    default: d(() => [
                      a(j, { value: "top" }, {
                        default: d(() => [...t[171] || (t[171] = [
                          C("top", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "middle" }, {
                        default: d(() => [...t[172] || (t[172] = [
                          C("middle", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "bottom" }, {
                        default: d(() => [...t[173] || (t[173] = [
                          C("bottom", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "grid" ? (u(), m(I, {
                key: 22,
                labelCol: o,
                wrapperCol: r,
                label: "列配置项"
              }, {
                default: d(() => [
                  a(xe, {
                    modelValue: e.selectItem.columns,
                    "onUpdate:modelValue": t[40] || (t[40] = (f) => e.selectItem.columns = f),
                    type: "colspan"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "switch" ? (u(), m(I, {
                key: 23,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ye, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[41] || (t[41] = (f) => l.value.defaultValue = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "nestedColumn" ? (u(), m(I, {
                key: 24,
                labelCol: o,
                wrapperCol: r,
                label: "表头名"
              }, {
                default: d(() => [
                  a(A, {
                    placeholder: "请输入",
                    modelValue: e.selectItem.options.colName,
                    "onUpdate:modelValue": t[42] || (t[42] = (f) => e.selectItem.options.colName = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "color" ? (u(), m(I, {
                key: 25,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  B("div", wo, [
                    a(A, {
                      style: { width: "80% !important" },
                      modelValue: l.value.defaultValue,
                      "onUpdate:modelValue": t[43] || (t[43] = (f) => l.value.defaultValue = f)
                    }, null, 8, ["modelValue"]),
                    a(F(Se), {
                      style: { "margin-left": "5px" },
                      modelValue: l.value.defaultValue,
                      "onUpdate:modelValue": t[44] || (t[44] = (f) => l.value.defaultValue = f),
                      formatType: l.value.formatType,
                      onChange: w
                    }, null, 8, ["modelValue", "formatType"])
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "userPop" ? (u(), m(I, {
                key: 26,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(je), {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[45] || (t[45] = (f) => l.value.defaultValue = f),
                    multiple: l.value.multiple
                  }, null, 8, ["modelValue", "multiple"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "area" ? (u(), m(I, {
                key: 27,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(He), {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[46] || (t[46] = (f) => l.value.defaultValue = f),
                    type: l.value.areaType
                  }, null, 8, ["modelValue", "type"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "icon" ? (u(), m(I, {
                key: 28,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(Ne, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[47] || (t[47] = (f) => l.value.defaultValue = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "depart" ? (u(), m(I, {
                key: 29,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(F(Re), {
                    multi: !0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[48] || (t[48] = (f) => l.value.defaultValue = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["number", "slider"].indexOf(e.selectItem.type) >= 0 ? (u(), m(I, {
                key: 30,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(h, {
                    step: l.value.step,
                    min: l.value.min || -1 / 0,
                    max: l.value.max || 1 / 0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[49] || (t[49] = (f) => l.value.defaultValue = f)
                  }, null, 8, ["step", "min", "max", "modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "rate" ? (u(), m(I, {
                key: 31,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ve, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[50] || (t[50] = (f) => l.value.defaultValue = f),
                    allowHalf: l.value.allowHalf,
                    count: l.value.max
                  }, null, 8, ["modelValue", "allowHalf", "count"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "date" ? (u(), m(I, {
                key: 32,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  l.value.range ? v("", !0) : (u(), m(A, {
                    key: 0,
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[51] || (t[51] = (f) => l.value.defaultValue = f),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])),
                  l.value.range ? (u(), m(A, {
                    key: 1,
                    modelValue: l.value.rangeDefaultValue[0],
                    "onUpdate:modelValue": t[52] || (t[52] = (f) => l.value.rangeDefaultValue[0] = f),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])) : v("", !0),
                  l.value.range ? (u(), m(A, {
                    key: 2,
                    modelValue: l.value.rangeDefaultValue[1],
                    "onUpdate:modelValue": t[53] || (t[53] = (f) => l.value.rangeDefaultValue[1] = f),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])) : v("", !0)
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "sequenceNumber" ? (u(), m(I, {
                key: 33,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  l.value.inputYear || l.value.inputMonth || l.value.inputDay ? (u(), m(me, {
                    key: 0,
                    modelValue: l.value.defaultValue.date,
                    "onUpdate:modelValue": t[54] || (t[54] = (f) => l.value.defaultValue.date = f),
                    disabled: l.value.isAutoComplete,
                    format: `${l.value.inputYear ? "YYYY" : ""}${l.value.inputMonth ? "MM" : ""}${l.value.inputDay ? "DD" : ""}`,
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["modelValue", "disabled", "format", "placeholder"])) : v("", !0),
                  a(A, {
                    disabled: l.value.isAutoComplete,
                    modelValue: l.value.defaultValue.number,
                    "onUpdate:modelValue": t[55] || (t[55] = (f) => l.value.defaultValue.number = f),
                    placeholder: typeof l.value.format > "u" ? "" : l.value.format
                  }, null, 8, ["disabled", "modelValue", "placeholder"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type == "calculator" ? (u(), L(Q, { key: 34 }, [
                a(_, null, {
                  default: d(() => [...t[174] || (t[174] = [
                    C("计算配置", -1)
                  ])]),
                  _: 1
                }),
                a(Y, {
                  buttonStyle: "solid",
                  modelValue: l.value.calculatorType,
                  "onUpdate:modelValue": t[56] || (t[56] = (f) => l.value.calculatorType = f),
                  class: "margin-bottom-xs"
                }, {
                  default: d(() => [
                    a(q, { value: "GUI" }, {
                      default: d(() => [...t[175] || (t[175] = [
                        C(" 用户图形界面 ", -1)
                      ])]),
                      _: 1
                    }),
                    a(q, {
                      value: "Code",
                      disabled: ""
                    }, {
                      default: d(() => [...t[176] || (t[176] = [
                        C(" 公式字符输入 ", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                ae(a(G, null, {
                  default: d(() => [
                    a(El, {
                      modelValue: l.value.option,
                      "onUpdate:modelValue": t[57] || (t[57] = (f) => l.value.option = f),
                      onChange: U,
                      placeholder: typeof l.value.placeholder > "u" ? "" : l.value.placeholder,
                      disabled: l.value.disabled,
                      fieldList: e.fieldList
                    }, null, 8, ["modelValue", "placeholder", "disabled", "fieldList"])
                  ]),
                  _: 1
                }, 512), [
                  [de, l.value.calculatorType === "GUI"]
                ])
              ], 64)) : v("", !0),
              e.selectItem.type == "associate" ? (u(), L(Q, { key: 35 }, [
                a(_, null, {
                  default: d(() => [...t[177] || (t[177] = [
                    C("关联查询配置", -1)
                  ])]),
                  _: 1
                }),
                a(Yl, {
                  modelValue: l.value.option,
                  "onUpdate:modelValue": t[58] || (t[58] = (f) => l.value.option = f),
                  onChange: U,
                  placeholder: typeof l.value.placeholder > "u" ? "" : l.value.placeholder,
                  disabled: l.value.disabled,
                  fieldList: e.fieldList
                }, null, 8, ["modelValue", "placeholder", "disabled", "fieldList"])
              ], 64)) : v("", !0),
              e.selectItem.type == "ySearchSelect" ? (u(), L(Q, { key: 36 }, [
                a(_, null, {
                  default: d(() => [...t[178] || (t[178] = [
                    C("动态选择", -1)
                  ])]),
                  _: 1
                }),
                l.value.placeholder ? (u(), m(I, {
                  key: 0,
                  labelCol: o,
                  wrapperCol: r,
                  label: "占位内容"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入",
                      modelValue: l.value.placeholder,
                      "onUpdate:modelValue": t[59] || (t[59] = (f) => l.value.placeholder = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                l.value.keyName !== void 0 ? (u(), m(I, {
                  key: 1,
                  labelCol: o,
                  wrapperCol: r,
                  label: "选项唯一值字段"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入接口选项数据唯一值key值字段名",
                      modelValue: l.value.keyName,
                      "onUpdate:modelValue": t[60] || (t[60] = (f) => l.value.keyName = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                l.value.labelName !== void 0 ? (u(), m(I, {
                  key: 2,
                  labelCol: o,
                  wrapperCol: r,
                  label: "选项标签字段"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入接口选项数据显示字段名",
                      modelValue: l.value.labelName,
                      "onUpdate:modelValue": t[61] || (t[61] = (f) => l.value.labelName = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                l.value.valueName !== void 0 ? (u(), m(I, {
                  key: 3,
                  labelCol: o,
                  wrapperCol: r,
                  label: "选项输入值字段"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入接口选项数据输入值字段名",
                      modelValue: l.value.valueName,
                      "onUpdate:modelValue": t[62] || (t[62] = (f) => l.value.valueName = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                l.value.url !== void 0 ? (u(), m(I, {
                  key: 4,
                  labelCol: o,
                  wrapperCol: r,
                  label: "接口地址"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入接口地址",
                      modelValue: l.value.url,
                      "onUpdate:modelValue": t[63] || (t[63] = (f) => l.value.url = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                l.value.method !== void 0 ? (u(), m(I, {
                  key: 5,
                  labelCol: o,
                  wrapperCol: r,
                  label: "请求方式"
                }, {
                  default: d(() => [
                    a(A, {
                      placeholder: "请输入请求方式",
                      modelValue: l.value.method,
                      "onUpdate:modelValue": t[64] || (t[64] = (f) => l.value.method = f)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0),
                a(we, { title: "设置在搜索栏输入内容后，所发送搜索数据的参数的字段" }, {
                  default: d(() => [
                    l.value.searchKeyName !== void 0 ? (u(), m(I, {
                      key: 0,
                      labelCol: o,
                      wrapperCol: r,
                      label: "搜索参数字段"
                    }, {
                      default: d(() => [
                        a(A, {
                          placeholder: "请输入搜索参数字段",
                          modelValue: l.value.searchKeyName,
                          "onUpdate:modelValue": t[65] || (t[65] = (f) => l.value.searchKeyName = f)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })) : v("", !0)
                  ]),
                  _: 1
                }),
                a(we, {
                  title: "设置存在选择值的状态下再次发送请求时，是否发送已经选中的数值，该功能主要用来防止选项缺失",
                  placement: "top"
                }, {
                  default: d(() => [
                    l.value.isPostSelected !== void 0 ? (u(), m(I, {
                      key: 0,
                      labelCol: o,
                      wrapperCol: r,
                      label: "发送选中值"
                    }, {
                      default: d(() => [
                        a(ye, {
                          modelValue: l.value.isPostSelected,
                          "onUpdate:modelValue": t[66] || (t[66] = (f) => l.value.isPostSelected = f)
                        }, null, 8, ["modelValue"])
                      ]),
                      _: 1
                    })) : v("", !0)
                  ]),
                  _: 1
                }),
                l.value.params !== void 0 ? (u(), m(I, {
                  key: 6,
                  labelCol: o,
                  wrapperCol: r,
                  label: "接口额外参数"
                }, {
                  default: d(() => [
                    a(ee, {
                      modelValue: l.value.params,
                      "onUpdate:modelValue": t[67] || (t[67] = (f) => l.value.params = f),
                      placeholder: "根据需求输入接口额外参数，此参数使用json格式如： { type: 1}"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : v("", !0)
              ], 64)) : v("", !0),
              ![
                "divider",
                "card",
                "tabs",
                "grid",
                "table",
                "hidden",
                "button",
                "divider",
                "card",
                "grid",
                "table",
                "alert",
                "text",
                "html"
              ].includes(e.selectItem.type) && l.value.sortValue !== void 0 ? (u(), m(I, {
                key: 37,
                labelCol: o,
                wrapperCol: r,
                label: "排序顺位"
              }, {
                default: d(() => [
                  a(h, {
                    modelValue: l.value.sortValue,
                    "onUpdate:modelValue": t[68] || (t[68] = (f) => l.value.sortValue = f),
                    placeholder: "请输入排序顺位",
                    min: 1,
                    precision: 0,
                    parser: (f) => /^\d+$/.test(f) ? f : 1
                  }, null, 8, ["modelValue", "parser"])
                ]),
                _: 1
              })) : v("", !0),
              ![
                "number",
                "radio",
                "checkbox",
                "date",
                "rate",
                "select",
                "switch",
                "slider",
                "html",
                "userPop",
                "depart",
                "area",
                "icon",
                "color",
                "uploadFile",
                "uploadImg",
                "text",
                "treeSelect",
                "cascader",
                "alert",
                "sequenceNumber",
                "calculator",
                "associate",
                "divider"
              ].includes(e.selectItem.type) && typeof l.value.defaultValue < "u" ? (u(), m(I, {
                key: 38,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[69] || (t[69] = (f) => l.value.defaultValue = f),
                    placeholder: typeof l.value.format > "u" ? "请输入" : l.value.format
                  }, null, 8, ["modelValue", "placeholder"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "area" ? (u(), m(I, {
                key: 39,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.areaType,
                    "onUpdate:modelValue": t[70] || (t[70] = (f) => l.value.areaType = f),
                    class: "margin-bottom-xs"
                  }, {
                    default: d(() => [
                      a(q, { value: "select" }, {
                        default: d(() => [...t[179] || (t[179] = [
                          C(" 下拉框 ", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "cascader" }, {
                        default: d(() => [...t[180] || (t[180] = [
                          C(" 级联 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "html" ? (u(), m(I, {
                key: 40,
                labelCol: o,
                wrapperCol: r,
                label: "默认值"
              }, {
                default: d(() => [
                  a(ee, {
                    modelValue: l.value.defaultValue,
                    "onUpdate:modelValue": t[71] || (t[71] = (f) => l.value.defaultValue = f),
                    autoSize: { minRows: 4, maxRows: 8 }
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["input"].includes(e.selectItem.type) ? (u(), m(I, {
                key: 41,
                labelCol: o,
                wrapperCol: r,
                label: "前缀"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.prefix,
                    "onUpdate:modelValue": t[72] || (t[72] = (f) => l.value.prefix = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              ["input"].includes(e.selectItem.type) ? (u(), m(I, {
                key: 42,
                labelCol: o,
                wrapperCol: r,
                label: "后缀"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.suffix,
                    "onUpdate:modelValue": t[73] || (t[73] = (f) => l.value.suffix = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.format < "u" ? (u(), m(I, {
                key: 43,
                labelCol: o,
                wrapperCol: r,
                label: "时间格式"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.format,
                    "onUpdate:modelValue": t[74] || (t[74] = (f) => l.value.format = f),
                    placeholder: "时间格式如：YYYY-MM-DD HH:mm:ss"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.formatType < "u" && e.selectItem.type === "color" ? (u(), m(I, {
                key: 44,
                labelCol: o,
                wrapperCol: r,
                label: "颜色类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.formatType,
                    "onUpdate:modelValue": t[75] || (t[75] = (f) => l.value.formatType = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "rgba" }, {
                        default: d(() => [...t[181] || (t[181] = [
                          C("rgba", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "hex" }, {
                        default: d(() => [...t[182] || (t[182] = [
                          C("hex", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "hsla" }, {
                        default: d(() => [...t[183] || (t[183] = [
                          C("hsla", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "divider" ? (u(), L(Q, { key: 45 }, [
                a(I, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "显示文字"
                }, {
                  default: d(() => [
                    a(A, {
                      modelValue: l.value.text,
                      "onUpdate:modelValue": t[76] || (t[76] = (f) => l.value.text = f),
                      placeholder: "请输入"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                a(I, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "标题位置"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.orientation,
                      "onUpdate:modelValue": t[77] || (t[77] = (f) => l.value.orientation = f)
                    }, {
                      default: d(() => [
                        a(q, { value: "left" }, {
                          default: d(() => [...t[184] || (t[184] = [
                            C("左边", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "right" }, {
                          default: d(() => [...t[185] || (t[185] = [
                            C("右边", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                a(I, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "是否虚线"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.dashed,
                      "onUpdate:modelValue": t[78] || (t[78] = (f) => l.value.dashed = f)
                    }, {
                      default: d(() => [
                        a(q, { value: !0 }, {
                          default: d(() => [...t[186] || (t[186] = [
                            C("虚线", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: !1 }, {
                          default: d(() => [...t[187] || (t[187] = [
                            C("实线", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ], 64)) : v("", !0),
              e.selectItem.type === "card" ? (u(), m(I, {
                key: 46,
                labelCol: o,
                wrapperCol: r,
                label: "边框"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.bordered,
                    "onUpdate:modelValue": t[79] || (t[79] = (f) => l.value.bordered = f)
                  }, {
                    default: d(() => [
                      a(q, { value: !0 }, {
                        default: d(() => [...t[188] || (t[188] = [
                          C("显示边框", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: !1 }, {
                        default: d(() => [...t[189] || (t[189] = [
                          C("隐藏边框", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "tabs" ? (u(), m(I, {
                key: 47,
                labelCol: o,
                wrapperCol: r,
                label: "页签位置"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.tabPosition,
                    "onUpdate:modelValue": t[80] || (t[80] = (f) => l.value.tabPosition = f)
                  }, {
                    default: d(() => [
                      a(c, { value: "top" }, {
                        default: d(() => [...t[190] || (t[190] = [
                          C("上", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "right" }, {
                        default: d(() => [...t[191] || (t[191] = [
                          C("右", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "bottom" }, {
                        default: d(() => [...t[192] || (t[192] = [
                          C("下", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "left" }, {
                        default: d(() => [...t[193] || (t[193] = [
                          C("左", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.type < "u" && e.selectItem.type === "tabs" ? (u(), m(I, {
                key: 48,
                labelCol: o,
                wrapperCol: r,
                label: "页签类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": t[81] || (t[81] = (f) => l.value.type = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "line" }, {
                        default: d(() => [...t[194] || (t[194] = [
                          C("line", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "card" }, {
                        default: d(() => [...t[195] || (t[195] = [
                          C("card", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "editable-card" }, {
                        default: d(() => [...t[196] || (t[196] = [
                          C("editable-card", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.size < "u" ? (u(), m(I, {
                key: 49,
                labelCol: o,
                wrapperCol: r,
                label: "大小"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.size,
                    "onUpdate:modelValue": t[82] || (t[82] = (f) => l.value.size = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "large" }, {
                        default: d(() => [...t[197] || (t[197] = [
                          C("大", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "default" }, {
                        default: d(() => [...t[198] || (t[198] = [
                          C("中", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "small" }, {
                        default: d(() => [...t[199] || (t[199] = [
                          C("小", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "button" ? (u(), m(I, {
                key: 50,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: l.value.type,
                    "onUpdate:modelValue": t[83] || (t[83] = (f) => l.value.type = f)
                  }, {
                    default: d(() => [
                      a(j, { value: "primary" }, {
                        default: d(() => [...t[200] || (t[200] = [
                          C("主按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "default" }, {
                        default: d(() => [...t[201] || (t[201] = [
                          C("次按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "dashed" }, {
                        default: d(() => [...t[202] || (t[202] = [
                          C("虚线按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "danger" }, {
                        default: d(() => [...t[203] || (t[203] = [
                          C("危险按钮", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "link" }, {
                        default: d(() => [...t[204] || (t[204] = [
                          C("链接按钮", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.downloadWay < "u" ? (u(), m(I, {
                key: 51,
                labelCol: o,
                wrapperCol: r,
                label: "下载方式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.downloadWay,
                    "onUpdate:modelValue": t[84] || (t[84] = (f) => l.value.downloadWay = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "a" }, {
                        default: d(() => [...t[205] || (t[205] = [
                          C("a标签", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "ajax" }, {
                        default: d(() => [...t[206] || (t[206] = [
                          C("ajax", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  ae(a(A, {
                    modelValue: l.value.dynamicFun,
                    "onUpdate:modelValue": t[85] || (t[85] = (f) => l.value.dynamicFun = f),
                    placeholder: "动态函数名"
                  }, null, 8, ["modelValue"]), [
                    [de, l.value.downloadWay === "dynamic"]
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "button" ? (u(), L(Q, { key: 52 }, [
                a(I, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "按钮操作"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.handle,
                      "onUpdate:modelValue": t[86] || (t[86] = (f) => l.value.handle = f)
                    }, {
                      default: d(() => [
                        a(q, { value: "submit" }, {
                          default: d(() => [...t[207] || (t[207] = [
                            C("提交", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "reset" }, {
                          default: d(() => [...t[208] || (t[208] = [
                            C("重置", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    ae(a(A, {
                      modelValue: l.value.dynamicFun,
                      "onUpdate:modelValue": t[87] || (t[87] = (f) => l.value.dynamicFun = f),
                      placeholder: "动态函数名"
                    }, null, 8, ["modelValue"]), [
                      [de, l.value.handle === "dynamic"]
                    ])
                  ]),
                  _: 1
                }),
                a(I, {
                  labelCol: o,
                  wrapperCol: r,
                  label: "按钮形状"
                }, {
                  default: d(() => [
                    a(Y, {
                      buttonStyle: "solid",
                      modelValue: l.value.shape,
                      "onUpdate:modelValue": t[88] || (t[88] = (f) => l.value.shape = f)
                    }, {
                      default: d(() => [
                        a(q, { value: "circle" }, {
                          default: d(() => [...t[209] || (t[209] = [
                            C("圆形", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "round" }, {
                          default: d(() => [...t[210] || (t[210] = [
                            C("弧形 ", -1)
                          ])]),
                          _: 1
                        }),
                        a(q, { value: "" }, {
                          default: d(() => [...t[211] || (t[211] = [
                            C("无", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ], 64)) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(I, {
                key: 53,
                labelCol: o,
                wrapperCol: r,
                label: "辅助描述"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": t[89] || (t[89] = (f) => l.value.description = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(I, {
                key: 54,
                labelCol: o,
                wrapperCol: r,
                label: "类型"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.type,
                    "onUpdate:modelValue": t[90] || (t[90] = (f) => l.value.type = f)
                  }, {
                    default: d(() => [
                      a(c, { value: "success" }, {
                        default: d(() => [...t[212] || (t[212] = [
                          C("成功", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "info" }, {
                        default: d(() => [...t[213] || (t[213] = [
                          C("提示", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "warning" }, {
                        default: d(() => [...t[214] || (t[214] = [
                          C("警告", -1)
                        ])]),
                        _: 1
                      }),
                      a(c, { value: "error" }, {
                        default: d(() => [...t[215] || (t[215] = [
                          C("错误", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(_, { key: 55 }, {
                default: d(() => [...t[216] || (t[216] = [
                  C("操作属性", -1)
                ])]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "alert" ? (u(), m(I, {
                key: 56,
                label: ""
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: l.value.showIcon,
                    "onUpdate:modelValue": t[91] || (t[91] = (f) => l.value.showIcon = f),
                    label: "显示图标"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.banner,
                    "onUpdate:modelValue": t[92] || (t[92] = (f) => l.value.banner = f),
                    label: "无边框"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.closable,
                    "onUpdate:modelValue": t[93] || (t[93] = (f) => l.value.closable = f),
                    label: "可关闭"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "uploadImg" ? (u(), m(I, {
                key: 57,
                labelCol: o,
                wrapperCol: r,
                label: "样式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.listType,
                    "onUpdate:modelValue": t[94] || (t[94] = (f) => l.value.listType = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "text" }, {
                        default: d(() => [...t[217] || (t[217] = [
                          C("文本", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "picture" }, {
                        default: d(() => [...t[218] || (t[218] = [
                          C("图片", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "picture-card" }, {
                        default: d(() => [...t[219] || (t[219] = [
                          C("卡片", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "uploadImg" ? (u(), m(I, {
                key: 58,
                labelCol: o,
                wrapperCol: r,
                label: "上传方式"
              }, {
                default: d(() => [
                  a(H, {
                    modelValue: l.value.uploadWay,
                    "onUpdate:modelValue": t[95] || (t[95] = (f) => l.value.uploadWay = f),
                    onChange: S
                  }, {
                    default: d(() => [
                      a(j, { value: "archive" }, {
                        default: d(() => [...t[220] || (t[220] = [
                          C("本地", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "fastdfs" }, {
                        default: d(() => [...t[221] || (t[221] = [
                          C("分布式", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "oss" }, {
                        default: d(() => [...t[222] || (t[222] = [
                          C("阿里云", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "minio" }, {
                        default: d(() => [...t[223] || (t[223] = [
                          C("minio", -1)
                        ])]),
                        _: 1
                      }),
                      a(j, { value: "custom" }, {
                        default: d(() => [...t[224] || (t[224] = [
                          C("自定义", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.action < "u" ? (u(), m(I, {
                key: 59,
                labelCol: o,
                wrapperCol: r,
                label: "上传地址"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.action,
                    "onUpdate:modelValue": t[96] || (t[96] = (f) => l.value.action = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.limit < "u" ? (u(), m(I, {
                key: 60,
                labelCol: o,
                wrapperCol: r,
                label: "最大上传数量"
              }, {
                default: d(() => [
                  a(h, {
                    min: 1,
                    modelValue: l.value.limit,
                    "onUpdate:modelValue": t[97] || (t[97] = (f) => l.value.limit = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.scrollY < "u" ? (u(), m(I, {
                key: 61,
                labelCol: o,
                wrapperCol: r,
                label: "竖向滚动条"
              }, {
                default: d(() => [
                  a(h, {
                    min: 0,
                    modelValue: l.value.scrollY,
                    "onUpdate:modelValue": t[98] || (t[98] = (f) => l.value.scrollY = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.fileName < "u" ? (u(), m(I, {
                key: 62,
                labelCol: o,
                wrapperCol: r,
                label: "文件name"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: l.value.fileName,
                    "onUpdate:modelValue": t[99] || (t[99] = (f) => l.value.fileName = f),
                    placeholder: "请输入"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.data < "u" ? (u(), m(I, {
                key: 63,
                labelCol: o,
                wrapperCol: r,
                label: "额外参数"
              }, {
                default: d(() => [
                  a(ee, {
                    modelValue: l.value.data,
                    "onUpdate:modelValue": t[100] || (t[100] = (f) => l.value.data = f),
                    placeholder: "严格JSON格式"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(I, {
                key: 64,
                labelCol: o,
                wrapperCol: r,
                label: "文字对齐方式"
              }, {
                default: d(() => [
                  a(Y, {
                    buttonStyle: "solid",
                    modelValue: l.value.textAlign,
                    "onUpdate:modelValue": t[101] || (t[101] = (f) => l.value.textAlign = f)
                  }, {
                    default: d(() => [
                      a(q, { value: "left" }, {
                        default: d(() => [...t[225] || (t[225] = [
                          C("左", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "center" }, {
                        default: d(() => [...t[226] || (t[226] = [
                          C("居中", -1)
                        ])]),
                        _: 1
                      }),
                      a(q, { value: "right" }, {
                        default: d(() => [...t[227] || (t[227] = [
                          C("右", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(I, {
                key: 65,
                labelCol: o,
                wrapperCol: r,
                label: "字体大小"
              }, {
                default: d(() => [
                  B("div", null, [
                    a(h, {
                      style: { width: "80% !important" },
                      modelValue: l.value.textSize,
                      "onUpdate:modelValue": t[102] || (t[102] = (f) => l.value.textSize = f),
                      min: 1,
                      max: 50
                    }, null, 8, ["modelValue"]),
                    t[228] || (t[228] = C(" px ", -1))
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(I, {
                key: 66,
                labelCol: o,
                wrapperCol: r,
                label: "字体颜色"
              }, {
                default: d(() => [
                  B("div", Co, [
                    a(A, {
                      style: { width: "80% !important" },
                      modelValue: l.value.textColor,
                      "onUpdate:modelValue": t[103] || (t[103] = (f) => l.value.textColor = f)
                    }, null, 8, ["modelValue"]),
                    a(F(Se), {
                      style: { "margin-left": "5px" },
                      modelValue: l.value.textColor,
                      "onUpdate:modelValue": t[104] || (t[104] = (f) => l.value.textColor = f),
                      onChange: $
                    }, null, 8, ["modelValue"])
                  ])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "text" ? (u(), m(I, {
                key: 67,
                labelCol: o,
                wrapperCol: r,
                label: "字体样式"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: l.value.textBold,
                    "onUpdate:modelValue": t[105] || (t[105] = (f) => l.value.textBold = f),
                    label: "加粗"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textItalic,
                    "onUpdate:modelValue": t[106] || (t[106] = (f) => l.value.textItalic = f),
                    label: "斜体"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textUnderline,
                    "onUpdate:modelValue": t[107] || (t[107] = (f) => l.value.textUnderline = f),
                    label: "下划线"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: l.value.textStrikethrough,
                    "onUpdate:modelValue": t[108] || (t[108] = (f) => l.value.textStrikethrough = f),
                    label: "删除线"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              typeof l.value.hidden < "u" || typeof l.value.disabled < "u" || typeof l.value.readonly < "u" || typeof l.value.clearable < "u" || typeof l.value.multiple < "u" || typeof l.value.range < "u" || typeof l.value.showTime < "u" || typeof l.value.allowHalf < "u" || typeof l.value.showInput < "u" || typeof l.value.animated < "u" || typeof l.value.showprecolor < "u" || typeof l.value.showhistorycolor < "u" || typeof l.value.showPalette < "u" || typeof l.value.canMove < "u" || typeof l.value.showRequiredMark < "u" || typeof l.value.isStatic < "u" ? (u(), L(Q, { key: 68 }, [
                a(_, { orientation: "left" }, {
                  default: d(() => [...t[229] || (t[229] = [
                    B("span", { class: "text-bold" }, "操作属性", -1)
                  ])]),
                  _: 1
                }),
                a(I, { label: "" }, {
                  default: d(() => [
                    l.value.hidden !== void 0 ? (u(), m(z, {
                      key: 0,
                      modelValue: l.value.hidden,
                      "onUpdate:modelValue": t[109] || (t[109] = (f) => l.value.hidden = f),
                      label: "隐藏"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.disabled !== void 0 ? (u(), m(z, {
                      key: 1,
                      modelValue: l.value.disabled,
                      "onUpdate:modelValue": t[110] || (t[110] = (f) => l.value.disabled = f),
                      label: "禁用"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.ghost !== void 0 ? (u(), m(z, {
                      key: 2,
                      modelValue: l.value.ghost,
                      "onUpdate:modelValue": t[111] || (t[111] = (f) => l.value.ghost = f),
                      label: "背景透明"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showRequiredMark !== void 0 ? (u(), m(z, {
                      key: 3,
                      modelValue: l.value.showRequiredMark,
                      "onUpdate:modelValue": t[112] || (t[112] = (f) => l.value.showRequiredMark = f),
                      label: "显示必选标记"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.block !== void 0 ? (u(), m(z, {
                      key: 4,
                      modelValue: l.value.block,
                      "onUpdate:modelValue": t[113] || (t[113] = (f) => l.value.block = f),
                      label: "block"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.readonly !== void 0 ? (u(), m(z, {
                      key: 5,
                      modelValue: l.value.readonly,
                      "onUpdate:modelValue": t[114] || (t[114] = (f) => l.value.readonly = f),
                      label: "只读"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.clearable !== void 0 ? (u(), m(z, {
                      key: 6,
                      modelValue: l.value.clearable,
                      "onUpdate:modelValue": t[115] || (t[115] = (f) => l.value.clearable = f),
                      label: "可清除"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.multiple !== void 0 ? (u(), m(z, {
                      key: 7,
                      modelValue: l.value.multiple,
                      "onUpdate:modelValue": t[116] || (t[116] = (f) => l.value.multiple = f),
                      label: "多选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.range !== void 0 ? (u(), m(z, {
                      key: 8,
                      modelValue: l.value.range,
                      "onUpdate:modelValue": t[117] || (t[117] = (f) => l.value.range = f),
                      label: "范围选择"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showTime !== void 0 ? (u(), m(z, {
                      key: 9,
                      modelValue: l.value.showTime,
                      "onUpdate:modelValue": t[118] || (t[118] = (f) => l.value.showTime = f),
                      label: "时间选择器",
                      onInput: k
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.use12Hours !== void 0 ? (u(), m(z, {
                      key: 10,
                      modelValue: l.value.use12Hours,
                      "onUpdate:modelValue": t[119] || (t[119] = (f) => l.value.use12Hours = f),
                      onInput: b,
                      label: "12小时制"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.allowHalf !== void 0 ? (u(), m(z, {
                      key: 11,
                      modelValue: l.value.allowHalf,
                      "onUpdate:modelValue": t[120] || (t[120] = (f) => l.value.allowHalf = f),
                      label: "允许半选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showInput !== void 0 ? (u(), m(z, {
                      key: 12,
                      modelValue: l.value.showInput,
                      "onUpdate:modelValue": t[121] || (t[121] = (f) => l.value.showInput = f),
                      label: "显示输入框"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showLabel !== void 0 ? (u(), m(z, {
                      key: 13,
                      modelValue: l.value.showLabel,
                      "onUpdate:modelValue": t[122] || (t[122] = (f) => l.value.showLabel = f),
                      label: "显示Label"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.hideSequence !== void 0 ? (u(), m(z, {
                      key: 14,
                      modelValue: l.value.hideSequence,
                      "onUpdate:modelValue": t[123] || (t[123] = (f) => l.value.hideSequence = f),
                      label: "隐藏序号"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.drag !== void 0 ? (u(), m(z, {
                      key: 15,
                      modelValue: l.value.drag,
                      "onUpdate:modelValue": t[124] || (t[124] = (f) => l.value.drag = f),
                      label: "允许拖拽"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showSearch !== void 0 ? (u(), m(z, {
                      key: 16,
                      modelValue: l.value.showSearch,
                      "onUpdate:modelValue": t[125] || (t[125] = (f) => l.value.showSearch = f),
                      label: "可搜索"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.treeCheckable !== void 0 ? (u(), m(z, {
                      key: 17,
                      modelValue: l.value.treeCheckable,
                      "onUpdate:modelValue": t[126] || (t[126] = (f) => l.value.treeCheckable = f),
                      label: "可勾选"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.animated !== void 0 ? (u(), m(z, {
                      key: 18,
                      modelValue: l.value.animated,
                      "onUpdate:modelValue": t[127] || (t[127] = (f) => l.value.animated = f),
                      label: "动画切换"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showprecolor !== void 0 ? (u(), m(z, {
                      key: 19,
                      modelValue: l.value.showprecolor,
                      "onUpdate:modelValue": t[128] || (t[128] = (f) => l.value.showprecolor = f),
                      label: "显示预制颜色"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showhistorycolor !== void 0 ? (u(), m(z, {
                      key: 20,
                      modelValue: l.value.showhistorycolor,
                      "onUpdate:modelValue": t[129] || (t[129] = (f) => l.value.showhistorycolor = f),
                      label: "显示历史记录"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showPalette !== void 0 ? (u(), m(z, {
                      key: 21,
                      modelValue: l.value.showPalette,
                      "onUpdate:modelValue": t[130] || (t[130] = (f) => l.value.showPalette = f),
                      label: "显示色盘"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.canMove !== void 0 ? (u(), m(z, {
                      key: 22,
                      modelValue: l.value.canMove,
                      "onUpdate:modelValue": t[131] || (t[131] = (f) => l.value.canMove = f),
                      label: "可拖拽"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.inputYear !== void 0 ? (u(), m(z, {
                      key: 23,
                      modelValue: l.value.inputYear,
                      "onUpdate:modelValue": t[132] || (t[132] = (f) => l.value.inputYear = f),
                      label: "输入年份"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.inputMonth !== void 0 ? (u(), m(z, {
                      key: 24,
                      modelValue: l.value.inputMonth,
                      "onUpdate:modelValue": t[133] || (t[133] = (f) => l.value.inputMonth = f),
                      label: "输入月份"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.inputDay !== void 0 ? (u(), m(z, {
                      key: 25,
                      modelValue: l.value.inputDay,
                      "onUpdate:modelValue": t[134] || (t[134] = (f) => l.value.inputDay = f),
                      label: "输入日期"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.isAutoComplete !== void 0 ? (u(), m(z, {
                      key: 26,
                      modelValue: l.value.isAutoComplete,
                      "onUpdate:modelValue": t[135] || (t[135] = (f) => l.value.isAutoComplete = f),
                      disabled: e.selectItem.type === "sequenceNumber",
                      label: "自动完成"
                    }, null, 8, ["modelValue", "disabled"])) : v("", !0),
                    l.value.markOnly !== void 0 ? (u(), m(z, {
                      key: 27,
                      modelValue: l.value.markOnly,
                      "onUpdate:modelValue": t[136] || (t[136] = (f) => l.value.markOnly = f),
                      label: "仅标记"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.isStatic !== void 0 ? (u(), m(z, {
                      key: 28,
                      modelValue: l.value.isStatic,
                      "onUpdate:modelValue": t[137] || (t[137] = (f) => l.value.isStatic = f),
                      label: "是否静态数据"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    a(_, { orientation: "left" }, {
                      default: d(() => [...t[230] || (t[230] = [
                        B("span", { class: "text-bold" }, "搜索属性", -1)
                      ])]),
                      _: 1
                    }),
                    l.value.searchAble !== void 0 && l.value.type !== "associate" || l.value.isStatic === !0 && l.value.type === "associate" ? (u(), m(z, {
                      key: 29,
                      modelValue: l.value.searchAble,
                      "onUpdate:modelValue": t[138] || (t[138] = (f) => l.value.searchAble = f),
                      label: "可搜索"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.searchAble && l.value.type === "associate" && l.value.isStatic ? (u(), m(z, {
                      key: 30,
                      modelValue: l.value.searchDate,
                      "onUpdate:modelValue": t[139] || (t[139] = (f) => l.value.searchDate = f),
                      label: "搜索日期数据"
                    }, null, 8, ["modelValue"])) : v("", !0),
                    l.value.showValueInWorkFlow !== void 0 ? (u(), m(z, {
                      key: 31,
                      modelValue: l.value.showValueInWorkFlow,
                      "onUpdate:modelValue": t[140] || (t[140] = (f) => l.value.showValueInWorkFlow = f),
                      label: "显示在流程标题中"
                    }, null, 8, ["modelValue"])) : v("", !0)
                  ]),
                  _: 1
                })
              ], 64)) : v("", !0),
              typeof e.selectItem.rules < "u" && e.selectItem.rules.length > 0 ? (u(), m(_, {
                key: 69,
                orientation: "left"
              }, {
                default: d(() => [...t[231] || (t[231] = [
                  B("span", { class: "text-bold" }, "校验", -1)
                ])]),
                _: 1
              })) : v("", !0),
              a(E, null, {
                default: d(() => [
                  typeof e.selectItem.rules < "u" && e.selectItem.rules.length > 0 ? (u(), m(I, {
                    key: 0,
                    label: ""
                  }, {
                    default: d(() => [
                      a(po, {
                        modelValue: e.selectItem.rules[0],
                        "onUpdate:modelValue": t[141] || (t[141] = (f) => e.selectItem.rules[0] = f),
                        fieldList: e.fieldList,
                        fieldItem: e.fieldItem
                      }, null, 8, ["modelValue", "fieldList", "fieldItem"])
                    ]),
                    _: 1
                  })) : v("", !0)
                ]),
                _: 1
              }),
              typeof e.selectItem.rules < "u" && e.selectItem.rules.length > 0 ? (u(), m(I, {
                key: 70,
                label: ""
              }, {
                default: d(() => [
                  a(xe, {
                    modelValue: e.selectItem.rules,
                    "onUpdate:modelValue": t[142] || (t[142] = (f) => e.selectItem.rules = f),
                    type: "rules"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(I, {
                key: 71,
                labelCol: o,
                wrapperCol: r,
                label: "表格样式CSS"
              }, {
                default: d(() => [
                  a(A, {
                    modelValue: e.selectItem.options.customStyle,
                    "onUpdate:modelValue": t[143] || (t[143] = (f) => e.selectItem.options.customStyle = f)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(I, {
                key: 72,
                labelCol: o,
                wrapperCol: r,
                label: "属性"
              }, {
                default: d(() => [
                  a(z, {
                    modelValue: e.selectItem.options.bordered,
                    "onUpdate:modelValue": t[144] || (t[144] = (f) => e.selectItem.options.bordered = f),
                    label: "显示边框"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.bright,
                    "onUpdate:modelValue": t[145] || (t[145] = (f) => e.selectItem.options.bright = f),
                    label: "鼠标经过点亮"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.small,
                    "onUpdate:modelValue": t[146] || (t[146] = (f) => e.selectItem.options.small = f),
                    label: "紧凑型"
                  }, null, 8, ["modelValue"]),
                  a(z, {
                    modelValue: e.selectItem.options.formBorder,
                    "onUpdate:modelValue": t[147] || (t[147] = (f) => e.selectItem.options.formBorder = f),
                    label: "隐藏组件边框"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })) : v("", !0),
              e.selectItem.type === "table" ? (u(), m(I, {
                key: 73,
                labelCol: o,
                wrapperCol: r,
                label: "提示"
              }, {
                default: d(() => [...t[232] || (t[232] = [
                  B("p", null, " 请点击右键增加行列，或者合并单元格 ", -1)
                ])]),
                _: 1
              })) : v("", !0)
            ]),
            _: 1
          }, 512), [
            [de, e.selectItem.key]
          ])
        ])
      ]);
    };
  }
}), ho = /* @__PURE__ */ be(ko, [["__scopeId", "data-v-3991838c"]]), $o = { class: "left" }, xo = { class: "right" }, Io = /* @__PURE__ */ Object.assign({
  name: "KMultFormDesign"
}, {
  __name: "formMult",
  props: {
    title: {
      type: String,
      default: "表单设计器"
    },
    showHead: {
      type: Boolean,
      default: !0
    },
    toolbarsTop: {
      type: Boolean,
      default: !1
    },
    toolbars: {
      type: Array,
      default: () => [
        "save",
        "preview",
        "importJson",
        "exportJson",
        "exportCode",
        "reset",
        "close"
      ]
    },
    showToolbarsText: {
      type: Boolean,
      default: !1
    },
    // 可拖拽的组件设置
    fields: {
      type: Array,
      default: () => [
        "input",
        "textarea",
        "number",
        "select",
        "checkbox",
        "radio",
        "date",
        "time",
        "rate",
        "slider",
        "uploadFile",
        "uploadImg",
        "cascader",
        "treeSelect",
        "batch",
        "editor",
        "switch",
        "button",
        "alert",
        "text",
        "html",
        "divider",
        "card",
        "tabs",
        "grid",
        "table"
      ]
    },
    hideModel: {
      // 隐藏数据字段
      type: Boolean,
      default: !1
    },
    tableName: {
      type: String
    }
  },
  emits: ["save", "close"],
  setup(e, { emit: p }) {
    const s = Il(() => Promise.resolve().then(() => qt)), i = {
      layout: "horizontal",
      labelAlign: "right",
      labelCol: {
        xs: 4,
        sm: 4,
        md: 4,
        lg: 4,
        xl: 4,
        xxl: 4
      },
      wrapperCol: {
        xs: 18,
        sm: 18,
        md: 18,
        lg: 18,
        xl: 18,
        xxl: 18
      },
      hideRequiredMark: !1,
      customStyle: "",
      columns: "one",
      print: !1
    }, l = e, o = p, r = Ke, V = N(0);
    N(0);
    const g = N(!1), y = N(""), T = N([]), O = N([
      "button",
      "divider",
      "card",
      "grid",
      "table",
      "alert",
      "text",
      "html"
    ]), U = N([]);
    N({
      width: 850
    });
    const J = N(""), R = N({
      key: ""
    }), $ = N({
      list: [],
      config: i
    }), b = N(["divider", "card", "tabs", "grid", "table", "columnGroup", "nestedColumn", "hidden"]), w = N(null), S = N(null), k = N(null), P = N(null), K = N(null);
    al("isMult", !0);
    const M = le(() => !1);
    le(() => {
      let c = window.localStorage.getItem(
        "collapseDefaultActiveKey"
      );
      return c ? c.split(",") : ["1"];
    });
    const n = le(() => b.value.includes(R.value.type) && R.value || {
      key: ""
    }), x = le(() => T.value.filter((c) => we(j.value).map((E) => typeof E == "string" ? E : E.key).indexOf(c.key) === -1)), t = le(() => gl), j = le(() => U.value && [].concat(U.value) || []);
    ue(j, (c, E) => {
      if ((c && c.toString()) === (E && E.toString())) return;
      const X = me(c).filter((f) => f);
      $.value = {
        list: X,
        config: i
      };
    }), ue($, {
      handler(c) {
        c && (U.value = c.list || []);
      },
      immediate: !0,
      deep: !0
    }), Ve(() => {
      H(l.tableName);
    });
    function H(c) {
      U.value = [], se.post("/form/formMouldFieldJson/getDetailByUuid", {
        uuid: c
      }).then((E) => {
        J.value = E.uuid, se.post("/form/formFieldJson/getDetailByTableName", {
          tableName: l.tableName
        }).then((X) => {
          const f = JSON.parse(X.fieldJson);
          T.value = f ? f.list : [], U.value = E.fieldJson && JSON.parse(E.fieldJson) || [];
        });
      });
    }
    function I(c, E) {
      if (!c[E].key || b.value.includes(c[E].type)) {
        const X = c[E].type + "_" + (/* @__PURE__ */ new Date()).getTime();
        c[E] = {
          ...c[E],
          key: X,
          model: X,
          oldModel: X
        };
      }
    }
    function A(c) {
      if (c.key)
        U.value.push(c), ce(c);
      else {
        const E = c.type + "_" + (/* @__PURE__ */ new Date()).getTime(), X = {
          ...c,
          key: E,
          isComponent: !1
        };
        U.value.push(X), ce(X);
      }
    }
    function h() {
      S.value.jsonData = $.value, S.value.visible = !0;
    }
    function _() {
      k.value.jsonData = $.value, k.value.visible = !0;
    }
    function q() {
      P.value.jsonData = $.value, P.value.handleSetSelectItem = ce, P.value.visible = !0;
    }
    function Y() {
      K.value.jsonData = $.value, K.value.previewWidth = $.value.config.width, K.value.visible = !0;
    }
    function ce(c, E) {
      let X = (/* @__PURE__ */ new Date()).getTime();
      if (X - V.value < 100)
        return !1;
      V.value = X, R.value = c, c.key ? (y.value = c.key, g.value = !0) : g.value = !1;
    }
    function G(c) {
      y.value = c;
    }
    function ee(c) {
      let E = {
        tableName: l.tableName,
        fieldJson: JSON.stringify(U.value)
      };
      c ? ye(c, E) : nl.confirm({
        title: "提示",
        content: "是否发布新版本",
        onOk() {
          E.type = "否", ye(c, E);
        },
        onCancel() {
        }
      });
    }
    function ye(c, E) {
      E.uuid = J.value, se.post("/form/formMouldFieldJson/save", E).then((X) => {
        X.statusCode === 200 ? (c || te.success(X.message), o("save")) : te.error(X.message);
      });
    }
    function ve() {
      o("close"), R.value = { key: "" };
    }
    function me(c) {
      return c.forEach((E, X) => {
        typeof E == "string" ? c[X] = T.value.find((f) => f.key === E) : b.value.includes(E.type) ? E.type === "crad" || E.type === "nestedColumn" || E.type === "hidden" ? me(E.list) : E.type === "grid" || E.type === "tabs" ? E.columns.forEach((f) => {
          me(f.list);
        }) : E.type === "table" && E.trs.forEach((f) => {
          f.tds.forEach((Le) => {
            me(Le.list);
          });
        }) : c[X] = T.value.find((f) => f.key === E.key);
      }), c;
    }
    function we(c) {
      let E = [];
      return c.forEach((X) => {
        X && (typeof X == "string" ? E.push(X) : b.value.includes(X.type) ? X.type === "crad" || X.type === "nestedColumn" || X.type === "hidden" ? E = E.concat(we(X.list)) : X.type === "grid" || X.type === "tabs" ? X.columns.forEach((f) => {
          E = E.concat(we(f.list));
        }) : X.type === "table" && X.trs.forEach((f) => {
          f.tds.forEach((Le) => {
            E = E.concat(we(Le.list));
          });
        }) : E.push(X.key));
      }), E;
    }
    return (c, E) => {
      const X = D("a-config-provider");
      return u(), m(X, { locale: F(r) }, {
        default: d(() => [
          B("div", {
            class: W([
              "form-designer-container-9136076486841527",
              { mobile: M.value }
            ])
          }, [
            e.toolbarsTop ? (u(), m(Ae, {
              key: 0,
              showToolbarsText: e.showToolbarsText,
              toolbars: e.toolbars,
              onHandleSave: ee,
              onHandlePreview: Y,
              onHandleOpenImportJsonModal: q,
              onHandleOpenCodeModal: _,
              onHandleOpenJsonModal: h,
              onHandleClose: ve
            }, {
              '"left-action"': d(() => [
                Ce(c.$slots, "left-action")
              ]),
              '"right-action"': d(() => [
                Ce(c.$slots, "right-action")
              ]),
              _: 3
            }, 8, ["showToolbarsText", "toolbars"])) : v("", !0),
            B("div", {
              class: W(["content", {
                "show-head": e.showHead,
                "toolbars-top": e.toolbarsTop,
                "show-head-and-toolbars-top": e.toolbarsTop && e.showHead
              }])
            }, [
              B("aside", $o, [
                a(Te, {
                  title: "基础控件",
                  list: x.value,
                  onGenerateKey: I,
                  onHandleListPush: A,
                  onStart: G
                }, null, 8, ["list"]),
                a(Te, {
                  title: "布局控件",
                  list: t.value,
                  onGenerateKey: I,
                  onHandleListPush: A,
                  onStart: G
                }, null, 8, ["list"])
              ]),
              B("section", null, [
                e.toolbarsTop ? v("", !0) : (u(), m(Ae, {
                  key: 0,
                  showToolbarsText: e.showToolbarsText,
                  toolbars: e.toolbars,
                  onHandleSave: ee,
                  onHandlePreview: Y,
                  onHandleOpenImportJsonModal: q,
                  onHandleOpenCodeModal: _,
                  onHandleOpenJsonModal: h,
                  onHandleClose: ve
                }, {
                  '"left-action"': d(() => [
                    Ce(c.$slots, "left-action")
                  ]),
                  '"right-action"': d(() => [
                    Ce(c.$slots, "right-action")
                  ]),
                  _: 3
                }, 8, ["showToolbarsText", "toolbars"])),
                a(F(s), {
                  class: W({ "no-toolbars-top": !e.toolbarsTop }),
                  data: $.value,
                  selectItem: R.value,
                  noModel: O.value,
                  hideModel: e.hideModel,
                  startType: y.value,
                  ref_key: "KFCP",
                  ref: w,
                  onHandleSetSelectItem: ce
                }, null, 8, ["class", "data", "selectItem", "noModel", "hideModel", "startType"]),
                a(Ee, {
                  ref_key: "jsonModal",
                  ref: S
                }, null, 512),
                a(uo, {
                  ref_key: "codeModal",
                  ref: k
                }, null, 512),
                a(bl, {
                  ref_key: "importJsonModalRef",
                  ref: P
                }, null, 512),
                a(Ye, {
                  ref_key: "previewModalRef",
                  ref: K
                }, null, 512)
              ]),
              B("aside", xo, [
                a(ho, {
                  tName: e.tableName,
                  class: W([{ "show-properties": !0 }, "form-item-properties"]),
                  selectItem: n.value,
                  hideModel: e.hideModel,
                  onHandleHide: E[0] || (E[0] = (f) => g.value = !1)
                }, null, 8, ["tName", "selectItem", "hideModel"])
              ])
            ], 2)
          ], 2)
        ]),
        _: 3
      }, 8, ["locale"]);
    };
  }
}), Ro = De(Xa), Ho = De(Io), Lo = De(lo), Bo = De(Ye), qo = De(ze);
export {
  Ro as CFormDesign,
  Lo as KFormBuild,
  Ro as KFormDesign,
  qo as KFormItem,
  Ho as KFormMultDesign,
  Bo as KFormPreview
};
