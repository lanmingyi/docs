import { defineComponent as p, useModel as g, ref as M, watch as c, onMounted as y, onBeforeUnmount as h, openBlock as k, createElementBlock as v, mergeModels as _, toValue as w } from "vue";
import * as a from "monaco-editor";
import V from "monaco-editor/esm/vs/editor/editor.worker?worker";
import j from "monaco-editor/esm/vs/language/json/json.worker?worker";
import O from "monaco-editor/esm/vs/language/css/css.worker?worker";
import S from "monaco-editor/esm/vs/language/html/html.worker?worker";
import C from "monaco-editor/esm/vs/language/typescript/ts.worker?worker";
import { useDebounceFn as W } from "@vueuse/core";
import { _ as B } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import { w as E } from "./with-install-DHeMuzV3.js";
function J(s) {
  try {
    return JSON.parse(s), !0;
  } catch {
    return !1;
  }
}
const T = /* @__PURE__ */ p({
  name: "CMonaco",
  __name: "monaco",
  props: /* @__PURE__ */ _({
    readonly: {
      type: Boolean,
      default: !1
    },
    language: {
      type: String,
      default: "json"
    }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(s) {
    const r = s;
    self.MonacoEnvironment = {
      getWorker(o, t) {
        return t === "json" ? new j() : t === "css" ? new O() : t === "html" ? new S() : t === "typescript" || t === "javascript" ? new C() : new V();
      }
    };
    const l = g(s, "modelValue"), u = M();
    let e = null;
    const d = () => {
      const o = w(l);
      return J(o) ? JSON.stringify(JSON.parse(o), null, 2) : o;
    }, f = () => {
      const o = d();
      if (!e) return;
      const t = r.language === "javascript" ? "javascript" : r.language;
      if (e.getValue() !== o) {
        const n = a.editor.createModel(o, t), i = e.getPosition();
        e.setModel(n), i && e.setPosition(i);
      }
    };
    c(
      () => l.value,
      () => {
        f();
      }
    );
    const m = () => {
      const o = d(), t = r.language === "javascript" ? "javascript" : r.language, n = a.editor.createModel(o, t);
      a.editor.defineTheme("myTheme", {
        base: "vs-dark",
        inherit: !0,
        rules: [{ background: "#ffffff01", token: "" }],
        colors: {
          "editor.background": "#ffffff05"
        }
      }), e = a.editor.create(u.value, {
        model: n,
        tabSize: 2,
        automaticLayout: !0,
        scrollBeyondLastLine: !1,
        theme: "myTheme",
        roundedSelection: !1,
        minimap: {
          enabled: !1
        }
      }), e.updateOptions({
        readOnly: r.readonly
      });
      const i = W(() => {
        e && (l.value = e.getValue());
      });
      e.onDidChangeModelContent(i);
    };
    return c(
      () => r.language,
      (o) => {
        if (!e) return;
        const t = a.editor.createModel(d(), o), n = e.getPosition();
        e.setModel(t), n && e.setPosition(n);
      }
    ), c(
      () => r.readonly,
      (o) => {
        e == null || e.updateOptions({ readOnly: o });
      }
    ), y(() => {
      m();
    }), h(() => {
      e == null || e.dispose();
    }), (o, t) => (k(), v("div", {
      ref_key: "editorRef",
      ref: u,
      class: "c-monaco-editor"
    }, null, 512));
  }
}), P = /* @__PURE__ */ B(T, [["__scopeId", "data-v-bd01d808"]]), F = E(P);
export {
  F as CMonaco
};
