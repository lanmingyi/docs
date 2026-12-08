var _t = Object.defineProperty;
var pt = (a, o, e) => o in a ? _t(a, o, { enumerable: !0, configurable: !0, writable: !0, value: e }) : a[o] = e;
var $e = (a, o, e) => pt(a, typeof o != "symbol" ? o + "" : o, e);
import { inject as Fe, h as Oe, toValue as N, defineComponent as G, resolveComponent as T, openBlock as A, createElementBlock as Z, createElementVNode as z, toDisplayString as Ae, renderSlot as ve, createVNode as M, withCtx as k, createTextVNode as J, ref as V, computed as Ue, nextTick as Ie, onBeforeUnmount as he, unref as K, Fragment as ge, renderList as Te, createBlock as Y, useModel as ie, shallowRef as be, createCommentVNode as ue, toRaw as Be, mergeProps as vt, mergeModels as me, withDirectives as Ne, vShow as Pe, normalizeProps as Qe, guardReactiveProps as qe, watch as gt, useCssVars as mt, provide as Ke, onMounted as et, withKeys as yt, withModifiers as Je, isRef as Me } from "vue";
import { cloneFnJSON as bt, useClipboard as St } from "@vueuse/core";
import { _ as ne } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import { Minus as wt, Plus as Ct } from "@element-plus/icons-vue";
import { ArrowUndoOutline as Mt, ArrowRedoOutline as kt } from "@vicons/ionicons5";
import { w as je } from "./with-install-DHeMuzV3.js";
import { ElMessage as tt } from "element-plus";
const Dt = Symbol("behavior-code-generate-api"), We = async () => {
  throw new Error("BEHAVIOR_CODE_GENERATE_API_KEY not provided. Please inject it in your app.");
};
class Rt {
  constructor() {
    this._dict = {};
  }
  clear() {
    this._dict = {};
  }
  set(o, e) {
    this._dict[o] = e;
  }
  get(o) {
    return this._dict[o];
  }
  load(o) {
    for (const e in o)
      this.set(e, o[e]);
  }
}
function ke(a) {
  throw new Error('Could not dynamically require "' + a + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var nt = { exports: {} };
(function(a, o) {
  (function(e) {
    a.exports = e();
  })(function() {
    return function e(t, n, i) {
      function r(d, s) {
        if (!n[d]) {
          if (!t[d]) {
            var u = typeof ke == "function" && ke;
            if (!s && u) return u(d, !0);
            if (l) return l(d, !0);
            var f = new Error("Cannot find module '" + d + "'");
            throw f.code = "MODULE_NOT_FOUND", f;
          }
          var C = n[d] = { exports: {} };
          t[d][0].call(C.exports, function(w) {
            var b = t[d][1][w];
            return r(b || w);
          }, C, C.exports, e, t, n, i);
        }
        return n[d].exports;
      }
      for (var l = typeof ke == "function" && ke, c = 0; c < i.length; c++) r(i[c]);
      return r;
    }({ 1: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../constants"), l = e("../b3.functions"), c = e("../core/Action"), d = i(c);
      n.default = (0, l.Class)(d.default, { name: "Error", tick: function(s) {
        return r.ERROR;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Action": 14 }], 2: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Action"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Failer", tick: function(s) {
        return d.FAILURE;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Action": 14 }], 3: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Action"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Runner", tick: function(s) {
        return d.RUNNING;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Action": 14 }], 4: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Action"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Succeeder", tick: function(s) {
        return d.SUCCESS;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Action": 14 }], 5: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Action"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Wait", title: "Wait <milliseconds>ms", parameters: { milliseconds: 0 }, initialize: function(s) {
        s = s || {}, c.default.prototype.initialize.call(this), this.endTime = s.milliseconds || 0;
      }, open: function(s) {
        var u = (/* @__PURE__ */ new Date()).getTime();
        s.blackboard.set("startTime", u, s.tree.id, this.id);
      }, tick: function(s) {
        var u = (/* @__PURE__ */ new Date()).getTime(), f = s.blackboard.get("startTime", s.tree.id, this.id);
        return u - f > this.endTime ? d.SUCCESS : d.RUNNING;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Action": 14 }], 6: [function(e, t, n) {
      function i(u) {
        return u && u.__esModule ? u : { default: u };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("./Error");
      Object.defineProperty(n, "Error", { enumerable: !0, get: function() {
        return i(r).default;
      } });
      var l = e("./Failer");
      Object.defineProperty(n, "Failer", { enumerable: !0, get: function() {
        return i(l).default;
      } });
      var c = e("./Runner");
      Object.defineProperty(n, "Runner", { enumerable: !0, get: function() {
        return i(c).default;
      } });
      var d = e("./Succeeder");
      Object.defineProperty(n, "Succeeder", { enumerable: !0, get: function() {
        return i(d).default;
      } });
      var s = e("./Wait");
      Object.defineProperty(n, "Wait", { enumerable: !0, get: function() {
        return i(s).default;
      } });
    }, { "./Error": 1, "./Failer": 2, "./Runner": 3, "./Succeeder": 4, "./Wait": 5 }], 7: [function(e, t, n) {
      function i() {
        for (var l = [], c = "0123456789abcdef", d = 0; d < 36; d++) l[d] = c.substr(Math.floor(16 * Math.random()), 1);
        l[14] = "4", l[19] = c.substr(3 & l[19] | 8, 1), l[8] = l[13] = l[18] = l[23] = "-";
        var s = l.join("");
        return s;
      }
      function r(l, c) {
        var d = function(u) {
          this.initialize(u || {});
        };
        if (l && (d.prototype = Object.create(l.prototype), d.prototype.constructor = d), d.prototype.initialize || (d.prototype.initialize = function() {
        }), c) for (var s in c) d.prototype[s] = c[s];
        return d;
      }
      Object.defineProperty(n, "__esModule", { value: !0 }), n.createUUID = i, n.Class = r;
    }, {}], 8: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Composite"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "MemPriority", open: function(s) {
        s.blackboard.set("runningChild", 0, s.tree.id, this.id);
      }, tick: function(s) {
        for (var u = s.blackboard.get("runningChild", s.tree.id, this.id), f = u; f < this.children.length; f++) {
          var C = this.children[f]._execute(s);
          if (C !== d.FAILURE) return C === d.RUNNING && s.blackboard.set("runningChild", f, s.tree.id, this.id), C;
        }
        return d.FAILURE;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Composite": 18 }], 9: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Composite"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "MemSequence", open: function(s) {
        s.blackboard.set("runningChild", 0, s.tree.id, this.id);
      }, tick: function(s) {
        for (var u = s.blackboard.get("runningChild", s.tree.id, this.id), f = u; f < this.children.length; f++) {
          var C = this.children[f]._execute(s);
          if (C !== d.SUCCESS) return C === d.RUNNING && s.blackboard.set("runningChild", f, s.tree.id, this.id), C;
        }
        return d.SUCCESS;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Composite": 18 }], 10: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Composite"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Priority", tick: function(s) {
        for (var u = 0; u < this.children.length; u++) {
          var f = this.children[u]._execute(s);
          if (f !== d.FAILURE) return f;
        }
        return d.FAILURE;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Composite": 18 }], 11: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Composite"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Sequence", tick: function(s) {
        for (var u = 0; u < this.children.length; u++) {
          var f = this.children[u]._execute(s);
          if (f !== d.SUCCESS) return f;
        }
        return d.SUCCESS;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Composite": 18 }], 12: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("./MemPriority");
      Object.defineProperty(n, "MemPriority", { enumerable: !0, get: function() {
        return i(r).default;
      } });
      var l = e("./MemSequence");
      Object.defineProperty(n, "MemSequence", { enumerable: !0, get: function() {
        return i(l).default;
      } });
      var c = e("./Priority");
      Object.defineProperty(n, "Priority", { enumerable: !0, get: function() {
        return i(c).default;
      } });
      var d = e("./Sequence");
      Object.defineProperty(n, "Sequence", { enumerable: !0, get: function() {
        return i(d).default;
      } });
    }, { "./MemPriority": 8, "./MemSequence": 9, "./Priority": 10, "./Sequence": 11 }], 13: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", { value: !0 }), n.VERSION = "0.2.2", n.SUCCESS = 1, n.FAILURE = 2, n.RUNNING = 3, n.ERROR = 4, n.COMPOSITE = "composite", n.DECORATOR = "decorator", n.ACTION = "action", n.CONDITION = "condition";
    }, {}], 14: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/BaseNode"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { category: d.ACTION, initialize: function(s) {
        c.default.prototype.initialize.call(this);
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/BaseNode": 15 }], 15: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", { value: !0 });
      var i = e("../b3.functions"), r = e("../constants");
      n.default = (0, i.Class)(null, { id: null, name: null, category: null, title: null, description: null, parameters: null, properties: null, initialize: function(l) {
        this.id = (0, i.createUUID)(), this.title = this.title || this.name, this.description = "", this.parameters = {}, this.properties = {};
      }, _execute: function(l) {
        this._enter(l), l.blackboard.get("isOpen", l.tree.id, this.id) || this._open(l);
        var c = this._tick(l);
        return c !== r.RUNNING && this._close(l), this._exit(l), c;
      }, _enter: function(l) {
        l._enterNode(this), this.enter(l);
      }, _open: function(l) {
        l._openNode(this), l.blackboard.set("isOpen", !0, l.tree.id, this.id), this.open(l);
      }, _tick: function(l) {
        return l._tickNode(this), this.tick(l);
      }, _close: function(l) {
        l._closeNode(this), l.blackboard.set("isOpen", !1, l.tree.id, this.id), this.close(l);
      }, _exit: function(l) {
        l._exitNode(this), this.exit(l);
      }, enter: function(l) {
      }, open: function(l) {
      }, tick: function(l) {
      }, close: function(l) {
      }, exit: function(l) {
      } });
    }, { "../b3.functions": 7, "../constants": 13 }], 16: [function(e, t, n) {
      function i(h) {
        return h && h.__esModule ? h : { default: h };
      }
      function r(h) {
        if (h && h.__esModule) return h;
        var g = {};
        if (h != null) for (var m in h) Object.prototype.hasOwnProperty.call(h, m) && (g[m] = h[m]);
        return g.default = h, g;
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var l = e("../b3.functions"), c = e("../constants"), d = e("../decorators"), s = r(d), u = e("../composites"), f = r(u), C = e("../actions"), w = r(C), b = e("./Tick"), p = i(b);
      n.default = (0, l.Class)(null, { id: null, title: null, description: null, properties: null, root: null, debug: null, initialize: function() {
        this.id = (0, l.createUUID)(), this.title = "The behavior tree", this.description = "Default description", this.properties = {}, this.root = null, this.debug = null;
      }, load: function(h, g) {
        g = g || {}, this.title = h.title || this.title, this.description = h.description || this.description, this.properties = h.properties || this.properties;
        var m, v, S, R = {};
        for (m in h.nodes) {
          v = h.nodes[m];
          var _;
          if (v.name in g) _ = g[v.name];
          else if (v.name in s) _ = s[v.name];
          else if (v.name in f) _ = f[v.name];
          else {
            if (!(v.name in w)) throw new EvalError('BehaviorTree.load: Invalid node name + "' + v.name + '".');
            _ = w[v.name];
          }
          S = new _(v.properties), S.id = v.id || S.id, S.title = v.title || S.title, S.description = v.description || S.description, S.properties = v.properties || S.properties, R[m] = S;
        }
        for (m in h.nodes) if (v = h.nodes[m], S = R[m], S.category === c.COMPOSITE && v.children) for (var y = 0; y < v.children.length; y++) {
          var O = v.children[y];
          S.children.push(R[O]);
        }
        else S.category === c.DECORATOR && v.child && (S.child = R[v.child]);
        this.root = R[h.root];
      }, dump: function() {
        var h = {}, g = [];
        if (h.title = this.title, h.description = this.description, h.root = this.root ? this.root.id : null, h.properties = this.properties, h.nodes = {}, h.custom_nodes = [], !this.root) return h;
        for (var m = [this.root]; m.length > 0; ) {
          var v = m.pop(), S = {};
          S.id = v.id, S.name = v.name, S.title = v.title, S.description = v.description, S.properties = v.properties, S.parameters = v.parameters;
          var R = v.constructor && v.constructor.prototype, _ = R && R.name || v.name;
          if (!s[_] && !f[_] && !w[_] && g.indexOf(_) < 0) {
            var y = {};
            y.name = _, y.title = R && R.title || v.title, y.category = v.category, g.push(_), h.custom_nodes.push(y);
          }
          if (v.category === c.COMPOSITE && v.children) {
            for (var O = [], F = v.children.length - 1; F >= 0; F--) O.push(v.children[F].id), m.push(v.children[F]);
            S.children = O;
          } else v.category === c.DECORATOR && v.child && (m.push(v.child), S.child = v.child.id);
          h.nodes[v.id] = S;
        }
        return h;
      }, tick: function(g, m) {
        if (!m) throw "The blackboard parameter is obligatory and must be an instance of b3.Blackboard";
        var v = new p.default();
        v.debug = this.debug, v.target = g, v.blackboard = m, v.tree = this;
        var S, R = this.root._execute(v), _ = m.get("openNodes", this.id), y = v._openNodes.slice(0), O = 0;
        for (S = 0; S < Math.min(_.length, y.length) && (O = S + 1, _[S] === y[S]); S++) ;
        for (S = _.length - 1; S >= O; S--) _[S]._close(v);
        return m.set("openNodes", y, this.id), m.set("nodeCount", v._nodeCount, this.id), R;
      } });
    }, { "../actions": 6, "../b3.functions": 7, "../composites": 12, "../constants": 13, "../decorators": 28, "./Tick": 21 }], 17: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", { value: !0 });
      var i = e("../b3.functions");
      n.default = (0, i.Class)(null, { initialize: function() {
        this._baseMemory = {}, this._treeMemory = {};
      }, _getTreeMemory: function(r) {
        return this._treeMemory[r] || (this._treeMemory[r] = { nodeMemory: {}, openNodes: [], traversalDepth: 0, traversalCycle: 0 }), this._treeMemory[r];
      }, _getNodeMemory: function(r, l) {
        var c = r.nodeMemory;
        return c[l] || (c[l] = {}), c[l];
      }, _getMemory: function(r, l) {
        var c = this._baseMemory;
        return r && (c = this._getTreeMemory(r), l && (c = this._getNodeMemory(c, l))), c;
      }, set: function(r, l, c, d) {
        var s = this._getMemory(c, d);
        s[r] = l;
      }, get: function(r, l, c) {
        var d = this._getMemory(l, c);
        return d[r];
      } });
    }, { "../b3.functions": 7 }], 18: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/BaseNode"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { category: d.COMPOSITE, initialize: function(s) {
        c.default.prototype.initialize.call(this), this.children = (s.children || []).slice(0);
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/BaseNode": 15 }], 19: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("./BaseNode"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { category: d.CONDITION, initialize: function(s) {
        c.default.prototype.initialize.call(this);
      } });
    }, { "../b3.functions": 7, "../constants": 13, "./BaseNode": 15 }], 20: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("./BaseNode"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { category: d.DECORATOR, initialize: function(s) {
        c.default.prototype.initialize.call(this), this.child = s.child || null;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "./BaseNode": 15 }], 21: [function(e, t, n) {
      Object.defineProperty(n, "__esModule", { value: !0 });
      var i = e("../b3.functions");
      n.default = (0, i.Class)(null, { tree: null, debug: null, target: null, blackboard: null, _openNodes: [], _nodeCount: 0, initialize: function() {
        this.tree = null, this.debug = null, this.target = null, this.blackboard = null, this._openNodes = [], this._nodeCount = 0;
      }, _enterNode: function(r) {
        this._nodeCount++, this._openNodes.push(r);
      }, _openNode: function(r) {
      }, _tickNode: function(r) {
      }, _closeNode: function(r) {
        this._openNodes.pop();
      }, _exitNode: function(r) {
      } });
    }, { "../b3.functions": 7 }], 22: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Inverter", tick: function(s) {
        if (!this.child) return d.ERROR;
        var u = this.child._execute(s);
        return u == d.SUCCESS ? u = d.FAILURE : u == d.FAILURE && (u = d.SUCCESS), u;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 23: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Limiter", title: "Limit <maxLoop> Activations", parameters: { maxLoop: 1 }, initialize: function(s) {
        if (c.default.prototype.initialize.call(this, s), !s.maxLoop) throw "maxLoop parameter in Limiter decorator is an obligatory parameter";
        this.maxLoop = s.maxLoop;
      }, open: function(s) {
        s.blackboard.set("i", 0, s.tree.id, this.id);
      }, tick: function(s) {
        if (!this.child) return d.ERROR;
        var u = s.blackboard.get("i", s.tree.id, this.id);
        if (u < this.maxLoop) {
          var f = this.child._execute(s);
          return f != d.SUCCESS && f != d.FAILURE || s.blackboard.set("i", u + 1, s.tree.id, this.id), f;
        }
        return d.FAILURE;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 24: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "MaxTime", title: "Max <maxTime>ms", parameters: { maxTime: 0 }, initialize: function(s) {
        if (c.default.prototype.initialize.call(this, s), !s.maxTime) throw "maxTime parameter in MaxTime decorator is an obligatory parameter";
        this.maxTime = s.maxTime;
      }, open: function(s) {
        var u = (/* @__PURE__ */ new Date()).getTime();
        s.blackboard.set("startTime", u, s.tree.id, this.id);
      }, tick: function(s) {
        if (!this.child) return d.ERROR;
        var u = (/* @__PURE__ */ new Date()).getTime(), f = s.blackboard.get("startTime", s.tree.id, this.id), C = this.child._execute(s);
        return u - f > this.maxTime ? d.FAILURE : C;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 25: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "RepeatUntilFailure", title: "Repeat Until Failure", parameters: { maxLoop: -1 }, initialize: function(s) {
        c.default.prototype.initialize.call(this, s), this.maxLoop = s.maxLoop || -1;
      }, open: function(s) {
        s.blackboard.set("i", 0, s.tree.id, this.id);
      }, tick: function(s) {
        if (!this.child) return d.ERROR;
        for (var u = s.blackboard.get("i", s.tree.id, this.id), f = d.ERROR; (this.maxLoop < 0 || u < this.maxLoop) && (f = this.child._execute(s), f == d.SUCCESS); ) u++;
        return u = s.blackboard.set("i", u, s.tree.id, this.id), f;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 26: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "RepeatUntilSuccess", title: "Repeat Until Success", parameters: { maxLoop: -1 }, initialize: function(s) {
        c.default.prototype.initialize.call(this, s), this.maxLoop = s.maxLoop || -1;
      }, open: function(s) {
        s.blackboard.set("i", 0, s.tree.id, this.id);
      }, tick: function(s) {
        if (!this.child) return d.ERROR;
        for (var u = s.blackboard.get("i", s.tree.id, this.id), f = d.ERROR; (this.maxLoop < 0 || u < this.maxLoop) && (f = this.child._execute(s), f == d.FAILURE); ) u++;
        return u = s.blackboard.set("i", u, s.tree.id, this.id), f;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 27: [function(e, t, n) {
      function i(s) {
        return s && s.__esModule ? s : { default: s };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("../b3.functions"), l = e("../core/Decorator"), c = i(l), d = e("../constants");
      n.default = (0, r.Class)(c.default, { name: "Repeater", title: "Repeat <maxLoop>x", parameters: { maxLoop: -1 }, initialize: function(s) {
        c.default.prototype.initialize.call(this, s), this.maxLoop = s.maxLoop || -1;
      }, open: function(s) {
        s.blackboard.set("i", 0, s.tree.id, this.id);
      }, tick: function(s) {
        if (!this.child) return d.ERROR;
        for (var u = s.blackboard.get("i", s.tree.id, this.id), f = d.SUCCESS; (this.maxLoop < 0 || u < this.maxLoop) && (f = this.child._execute(s), f == b3.SUCCESS || f == b3.FAILURE); ) u++;
        return s.blackboard.set("i", u, s.tree.id, this.id), f;
      } });
    }, { "../b3.functions": 7, "../constants": 13, "../core/Decorator": 20 }], 28: [function(e, t, n) {
      function i(f) {
        return f && f.__esModule ? f : { default: f };
      }
      Object.defineProperty(n, "__esModule", { value: !0 });
      var r = e("./Inverter");
      Object.defineProperty(n, "Inverter", { enumerable: !0, get: function() {
        return i(r).default;
      } });
      var l = e("./Limiter");
      Object.defineProperty(n, "Limiter", { enumerable: !0, get: function() {
        return i(l).default;
      } });
      var c = e("./MaxTime");
      Object.defineProperty(n, "MaxTime", { enumerable: !0, get: function() {
        return i(c).default;
      } });
      var d = e("./RepeatUntilFailure");
      Object.defineProperty(n, "RepeatUntilFailure", { enumerable: !0, get: function() {
        return i(d).default;
      } });
      var s = e("./RepeatUntilSuccess");
      Object.defineProperty(n, "RepeatUntilSuccess", { enumerable: !0, get: function() {
        return i(s).default;
      } });
      var u = e("./Repeater");
      Object.defineProperty(n, "Repeater", { enumerable: !0, get: function() {
        return i(u).default;
      } });
    }, { "./Inverter": 22, "./Limiter": 23, "./MaxTime": 24, "./RepeatUntilFailure": 25, "./RepeatUntilSuccess": 26, "./Repeater": 27 }], 29: [function(e, t, n) {
      function i(Ce) {
        return Ce && Ce.__esModule ? Ce : { default: Ce };
      }
      Object.defineProperty(n, "__esModule", { value: !0 }), n.Repeater = n.RepeatUntilSuccess = n.RepeatUntilFailure = n.MaxTime = n.Limiter = n.Inverter = n.Tick = n.Decorator = n.Condition = n.Composite = n.Blackboard = n.BehaviorTree = n.BaseNode = n.Action = n.Sequence = n.Priority = n.MemSequence = n.MemPriority = n.Wait = n.Succeeder = n.Runner = n.Failer = n.Error = n.createUUID = n.Class = n.CONDITION = n.ACTION = n.DECORATOR = n.COMPOSITE = n.ERROR = n.RUNNING = n.FAILURE = n.SUCCESS = n.VERSION = void 0;
      var r = e("./constants"), l = e("./b3.functions"), c = e("./actions/Error"), d = i(c), s = e("./actions/Failer"), u = i(s), f = e("./actions/Runner"), C = i(f), w = e("./actions/Succeeder"), b = i(w), p = e("./actions/Wait"), h = i(p), g = e("./composites/MemPriority"), m = i(g), v = e("./composites/MemSequence"), S = i(v), R = e("./composites/Priority"), _ = i(R), y = e("./composites/Sequence"), O = i(y), F = e("./core/Action"), Q = i(F), D = e("./core/BaseNode"), x = i(D), j = e("./core/BehaviorTree"), q = i(j), oe = e("./core/Blackboard"), se = i(oe), de = e("./core/Composite"), we = i(de), ce = e("./core/Condition"), B = i(ce), P = e("./core/Decorator"), I = i(P), E = e("./core/Tick"), L = i(E), ee = e("./decorators/Inverter"), U = i(ee), W = e("./decorators/Limiter"), ae = i(W), te = e("./decorators/MaxTime"), xe = i(te), Ee = e("./decorators/RepeatUntilFailure"), ct = i(Ee), dt = e("./decorators/RepeatUntilSuccess"), ut = i(dt), ht = e("./decorators/Repeater"), ft = i(ht);
      n.VERSION = r.VERSION, n.SUCCESS = r.SUCCESS, n.FAILURE = r.FAILURE, n.RUNNING = r.RUNNING, n.ERROR = r.ERROR, n.COMPOSITE = r.COMPOSITE, n.DECORATOR = r.DECORATOR, n.ACTION = r.ACTION, n.CONDITION = r.CONDITION, n.Class = l.Class, n.createUUID = l.createUUID, n.Error = d.default, n.Failer = u.default, n.Runner = C.default, n.Succeeder = b.default, n.Wait = h.default, n.MemPriority = m.default, n.MemSequence = S.default, n.Priority = _.default, n.Sequence = O.default, n.Action = Q.default, n.BaseNode = x.default, n.BehaviorTree = q.default, n.Blackboard = se.default, n.Composite = we.default, n.Condition = B.default, n.Decorator = I.default, n.Tick = L.default, n.Inverter = U.default, n.Limiter = ae.default, n.MaxTime = xe.default, n.RepeatUntilFailure = ct.default, n.RepeatUntilSuccess = ut.default, n.Repeater = ft.default;
    }, { "./actions/Error": 1, "./actions/Failer": 2, "./actions/Runner": 3, "./actions/Succeeder": 4, "./actions/Wait": 5, "./b3.functions": 7, "./composites/MemPriority": 8, "./composites/MemSequence": 9, "./composites/Priority": 10, "./composites/Sequence": 11, "./constants": 13, "./core/Action": 14, "./core/BaseNode": 15, "./core/BehaviorTree": 16, "./core/Blackboard": 17, "./core/Composite": 18, "./core/Condition": 19, "./core/Decorator": 20, "./core/Tick": 21, "./decorators/Inverter": 22, "./decorators/Limiter": 23, "./decorators/MaxTime": 24, "./decorators/RepeatUntilFailure": 25, "./decorators/RepeatUntilSuccess": 26, "./decorators/Repeater": 27 }] }, {}, [29])(29);
  });
})(nt);
var X = nt.exports;
const Ot = {
  name: "Root",
  category: "root",
  title: "A behavior tree",
  hostFOMObject: []
};
class Bt extends createjs.Shape {
  constructor() {
    super(), this._settings = null, this.alpha = 0.3, this.visible = !1;
  }
  _applySettings(o) {
    this._settings = o, this._redraw();
  }
  _redraw(o, e, t, n) {
    var i = this._settings.get("selection_color"), r = this.graphics, l = Math.min(o, t), c = Math.min(e, n), d = Math.abs(o - t), s = Math.abs(e - n);
    r.clear(), r.beginFill(i), r.drawRect(l, c, d, s), r.endFill();
  }
}
class H {
  constructor(o, e) {
    if (o.length !== 3) throw "Invalid undo command, must have [target, method, args]";
    if (e.length !== 3) throw "Invalid redo command, must have [target, method, args]";
    this.context = null, this._undo = o, this._redo = e;
  }
  execute(o, e, t) {
    e.apply(o, t);
  }
  redo() {
    const o = this._redo;
    this.execute(o[0], o[1], o[2]);
  }
  undo() {
    const o = this._undo;
    this.execute(o[0], o[1], o[2]);
  }
}
class Tt {
  constructor(o) {
    this.context = null, this.commands = o;
  }
  redo() {
    for (let o = 0; o < this.commands.length; o++)
      this.commands[o].redo();
  }
  undo() {
    for (let o = this.commands.length - 1; o >= 0; o--)
      this.commands[o].undo();
  }
}
function le(a, o, e, t, n, i, r) {
  a.graphics.beginFill(n), a.graphics.setStrokeStyle(i, "round"), a.graphics.beginStroke(r), a.graphics.drawCircle(o, e, t), a.graphics.endStroke(), a.graphics.endFill();
}
function Le(a, o, e, t, n, i, r) {
  a.graphics.beginFill(n), a.graphics.setStrokeStyle(i, "round"), a.graphics.beginStroke(r), a.graphics.drawRoundRect(-o / 2, -e / 2, o, e, t), a.graphics.endStroke(), a.graphics.endFill();
}
function xt(a, o, e, t, n, i, r) {
  a.graphics.beginFill(n), a.graphics.setStrokeStyle(i, "round"), a.graphics.beginStroke(r), a.graphics.moveTo(-o / 2, 0), a.graphics.lineTo(-o / 2 + 10, -e / 2), a.graphics.lineTo(o / 2 - 10, -e / 2), a.graphics.lineTo(o / 2, 0), a.graphics.lineTo(o / 2 - 10, e / 2), a.graphics.lineTo(-o / 2 + 10, e / 2), a.graphics.lineTo(-o / 2, 0), a.graphics.endStroke(), a.graphics.endFill();
}
function Et(a, o, e, t, n, i) {
  a.graphics.beginFill(t), a.graphics.setStrokeStyle(n, "round"), a.graphics.beginStroke(i), a.graphics.drawEllipse(-o / 2, -e / 2, o, e), a.graphics.endStroke(), a.graphics.endFill();
}
function Nt(a, o, e, t, n, i) {
  a.graphics.beginFill(t), a.graphics.setStrokeStyle(n, "round"), a.graphics.beginStroke(i), a.graphics.moveTo(0, e / 2), a.graphics.lineTo(o / 2, 0), a.graphics.lineTo(0, -e / 2), a.graphics.lineTo(-o / 2, 0), a.graphics.lineTo(0, e / 2), a.graphics.endStroke(), a.graphics.endFill();
}
function Pt(a, o) {
  a.hostFOMObject = [];
  var e = a._width, t = a._height, n = o.get("anchor_offset_x"), i = a._displayShape, r = 0, l = 0;
  return o.get("layout") === "horizontal" ? r = e / 2 + n : l = t / 2 + n, le(
    i,
    r,
    l,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), Le(i, e, t, 15, o.get("root_color"), o.get("block_border_width"), o.get("block_border_color")), i;
}
function Ft(a, o) {
  var e = a._displaySymbol.getBounds(), t = 0;
  e && (t = e.width + 20);
  var n = Math.max(t, a._width), i = a._height, r = o.get("anchor_offset_x"), l = a._displayShape;
  a._width = n, a._height = i;
  var c = 0, d = 0;
  return o.get("layout") === "horizontal" ? c = n / 2 + r : d = i / 2 + r, le(
    l,
    c,
    d,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), le(
    l,
    -c,
    -d,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), Le(l, n, i, 15, o.get("composite_color"), o.get("block_border_width"), o.get("block_border_color")), l;
}
function At(a, o) {
  var e = a._displaySymbol.getBounds(), t = Math.max(e.width + 40, a._width), n = Math.max(e.height + 50, a._height), i = o.get("anchor_offset_x"), r = a._displayShape;
  a._width = t, a._height = n;
  var l = 0, c = 0;
  return o.get("layout") === "horizontal" ? l = t / 2 + i : c = n / 2 + i, le(
    r,
    l,
    c,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), le(
    r,
    -l,
    -c,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), Nt(r, t, n, o.get("decorator_color"), o.get("block_border_width"), o.get("block_border_color")), r;
}
function Ut(a, o) {
  var e = a._displaySymbol.getBounds(), t = Math.max(e.width + 15, a._width), n = Math.max(e.height + 15, a._height), i = o.get("anchor_offset_x"), r = a._displayShape;
  a._width = t, a._height = n;
  var l = 0, c = 0;
  return o.get("layout") === "horizontal" ? l = t / 2 + i : c = n / 2 + i, le(
    r,
    -l,
    -c,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), Le(r, t, n, 15, o.get("action_color"), o.get("block_border_width"), o.get("block_border_color")), r;
}
function It(a, o) {
  var e = a._displaySymbol.getBounds(), t = Math.max(e.width + 15, a._width), n = Math.max(e.height + 15, a._height), i = o.get("anchor_offset_x"), r = a._displayShape;
  return a._width = t, a._height = n, le(
    r,
    -t / 2 - i,
    0,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), Et(r, t, n, o.get("condition_color"), o.get("block_border_width"), o.get("block_border_color")), r;
}
function jt(a, o) {
  var e = a._displaySymbol.getBounds(), t = Math.max(e.width + 15, a._width), n = Math.max(e.height + 15, a._height), i = o.get("anchor_offset_x"), r = a._displayShape;
  a._width = t, a._height = n;
  var l = 0, c = 0;
  return o.get("layout") === "horizontal" ? l = t / 2 + i : c = n / 2 + i, le(
    r,
    -l,
    -c,
    o.get("anchor_radius"),
    o.get("anchor_background_color"),
    o.get("anchor_border_width"),
    o.get("block_border_color")
  ), xt(r, t, n, 15, o.get("tree_color"), o.get("block_border_width"), o.get("block_border_color")), r;
}
const Xe = {
  root: Pt,
  tree: jt,
  composite: Ft,
  decorator: At,
  action: Ut,
  condition: It
};
function Lt(a, o) {
  var e = new createjs.Shape();
  a._width;
  var t = a._height, n = t / 20, i = t / 5, r = o.get("block_symbol_color");
  return e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.drawCircle(0, 0, i), e.graphics.moveTo(-i, i), e.graphics.lineTo(i, -i), e.graphics.endStroke(), e;
}
function zt(a, o) {
  var e = new createjs.Shape();
  a._width;
  var t = a._height, n = t / 20, i = t / 4, r = o.get("block_symbol_color");
  return e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.beginFill(r), e.graphics.moveTo(-i, 0), e.graphics.lineTo(i, 0), e.graphics.drawPolyStar(i / 2, 0, i / 2, 3, 0, 0), e.graphics.endFill(), e.graphics.endStroke(), e;
}
function Vt(a, o) {
  var e = new createjs.Shape();
  a._width;
  var t = a._height, n = t / 20, i = t / 4, r = o.get("block_symbol_color");
  return e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.beginFill(r), e.graphics.drawPolyStar(0, -i * 0.75, i / 2, 6, i / 10, 0), e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.beginFill(r), e.graphics.moveTo(-i, i / 2), e.graphics.lineTo(i, i / 2), e.graphics.drawPolyStar(i / 2, i / 2, i / 2, 3, 0, 0), e.graphics.endFill(), e.graphics.endStroke(), e;
}
function $t(a, o) {
  var e = new createjs.Shape();
  a._width;
  var t = a._height, n = t / 20, i = t / 8, r = o.get("block_symbol_color");
  return e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.arc(0, -i, i, 3.141561, 1.570796, !1), e.graphics.lineTo(0, i), e.graphics.beginFill(r), e.graphics.drawCircle(0, i * 2, n / 2), e.graphics.endFill(), e.graphics.endStroke(), e;
}
function Kt(a, o) {
  var e = new createjs.Shape();
  a._width;
  var t = a._height, n = t / 20, i = t / 8, r = o.get("block_symbol_color");
  return e.graphics.setStrokeStyle(n, "round"), e.graphics.beginStroke(r), e.graphics.arc(-i, -i, i, 3.141561, 1.570796, !1), e.graphics.lineTo(-i, i), e.graphics.beginFill(r), e.graphics.drawCircle(-i, i * 2, n / 2), e.graphics.drawPolyStar(i * 1.5, 0, i / 2, 6, i / 10, 0), e.graphics.endFill(), e.graphics.endStroke(), e;
}
function Jt(a, o) {
  var e = new createjs.Text(a.getTitle(), "18px Arial", o.get("block_symbol_color"));
  e.textAlign = "center";
  var t = e.getBounds();
  return e.regY = t.height / 2, e;
}
const Wt = {
  Root: Lt,
  Sequence: zt,
  Priority: $t,
  MemSequence: Vt,
  MemPriority: Kt
};
class _e extends createjs.Container {
  constructor(o) {
    super();
    var e = o.prototype || o;
    this.id = b3.createUUID(), this.node = o, this.name = e.name, this.title = e.title || this.name, this.category = e.category, this.description = e.description || "", this.properties = tine.merge({}, e.properties), this.DMNRefs = e.DMNRefs || [], this._settings = null, this._inConnection = null, this._outConnections = [], this._isSelected = null, this._isDragging = null, this._dragOffsetX = null, this._dragOffsetY = null, this._width = null, this._height = null, this._displayShape = new createjs.Shape(), this._displaySymbol = null, this._displayShadow = null;
  }
  _applySettings(o) {
    this._settings = o;
    var e = this._settings.get("selection_color");
    this._displayShadow = new createjs.Shadow(e, 0, 0, 5), this._redraw();
  }
  _redraw() {
    var o = this.name, e = this.category.toLowerCase(), t = Xe[e] || Xe.action, n = Wt[o] || Jt;
    this._width = this._settings.get("block_" + e + "_width"), this._height = this._settings.get("block_" + e + "_height"), this.removeAllChildren(), this._displaySymbol = n(this, this._settings), this._displayShape.graphics.clear(), this._displayShape = t(this, this._settings), this.addChild(this._displayShape), this.addChild(this._displaySymbol);
  }
  _copy() {
    var o = new _e(this.node);
    return o.category = this.category, o.title = this.title, o.description = this.description, o.properties = tine.merge({}, this.properties), o.DMNRefs = this.DMNRefs, o._applySettings(this._settings), o.x = this.x, o.y = this.y, o;
  }
  /**
   * Snap the block according to the snap settings.
   *
   * @method _snap
   * @protected
   */
  _snap() {
    var o = this._settings.get("snap_x"), e = this._settings.get("snap_y"), t = this.x % o, n = this.y % e;
    t < 0 && (t = o + t), n < 0 && (n = e + n), this.x -= t, this.y -= n;
  }
  /**
   * Returns the center position of the in anchor.
   *
   * @method _getInAnchorPosition
   * @returns {Object} An object {x, y}.
   * @protected
   */
  _getInAnchorPosition() {
    return {
      x: this.x - this._width / 2 - this._settings.get("anchor_offset_x"),
      y: this.y - this._height / 2 - this._settings.get("anchor_offset_x")
    };
  }
  /**
   * Returns the center position of the out anchor.
   *
   * @method _getOutAnchorPosition
   * @returns {Object} An object {x, y}.
   * @protected
   */
  _getOutAnchorPosition() {
    return {
      x: this.x + this._width / 2 + this._settings.get("anchor_offset_x"),
      y: this.y + this._height / 2 + this._settings.get("anchor_offset_x")
    };
  }
  /**
   * Select a block, adding a shadow effect to it.
   *
   * @method _select
   * @protected
   */
  _select() {
    this._isSelected = !0, this._displayShape.shadow = this._displayShadow;
  }
  /**
   * Deselect a block, removing the shadow effect.
   *
   * @method _deselect
   * @protected
   */
  _deselect() {
    this._isSelected = !1, this._displayShape.shadow = null;
  }
  _collapse() {
  }
  _expand() {
  }
  /**
   * Verifies if the position (x, y) hits any part of the block. This is
   * equivalent to:
   *
   *     block._hitBody(x, y) || block._hitInAnchor(x, y) || block._hitOutAnchor(x, y)
   *
   * @method _hitTest
   * @param {number} x The x position.
   * @param {number} y The y position.
   * @returns {Boolean} Whether hit the block or not.
   * @protected
   */
  _hitTest(o, e) {
    return this._displayShape.hitTest(o - this.x, e - this.y);
  }
  /**
   * Verifies if the position (x, y) hits the body of the block.
   *
   * @method _hitBody
   * @param {number} x The x position.
   * @param {number} y The y position.
   * @returns {Boolean} Whether hit the block's body or not.
   * @protected
   */
  _hitBody(o, e) {
    return this._settings.get("layout") === "horizontal" ? Math.abs(o - this.x) < this._width / 2 : Math.abs(e - this.y) < this._height / 2;
  }
  /**
   * Verifies if the position (x, y) hits the in anchor of the block.
   *
   * @method _hitInAnchor
   * @param {number} x The x position.
   * @param {number} y The y position.
   * @returns {Boolean} Whether hit the in anchor or not.
   * @protected
   */
  _hitInAnchor(o, e) {
    if (this._settings.get("layout") === "horizontal") {
      var t = o - this.x;
      return Math.abs(t) > this._width / 2 && t < 0;
    }
    var n = e - this.y;
    return Math.abs(n) > this._height / 2 && n < 0;
  }
  /**
   * Verifies if the position (x, y) hits the out anchor of the block.
   *
   * @method _hitInAnchor
   * @param {number} x The x position.
   * @param {number} y The y position.
   * @returns {Boolean} Whether hit the out anchor or not.
   * @protected
   */
  _hitOutAnchor(o, e) {
    if (this._settings.get("layout") === "horizontal") {
      var t = o - this.x;
      return Math.abs(t) > this._width / 2 && t > 0;
    }
    var n = e - this.y;
    return Math.abs(n) > this._height / 2 && n > 0;
  }
  /**
   * Verifies if this block is contained inside a given rectangle.
   *
   * @method _isContainedIn
   * @param {number} x1 The x position.
   * @param {number} y1 The y position.
   * @param {number} x2 The x+w position.
   * @param {number} y2 The y+h position.
   * @returns {Boolean} Whether the block is contained in the rectangle or not.
   * @protected
   */
  _isContainedIn(o, e, t, n) {
    return o < this.x - this._width / 2 && e < this.y - this._height / 2 && t > this.x + this._width / 2 && n > this.y + this._height / 2;
  }
  /**
   * Get the compiled title of the block. You can use patterns like `<varname>`
   * in the block title and this method will look through block properties for
   * the var name. For example.
   *
   *     block.title = 'A <thing> title';
   *     block.properties['thing'] = 'pretty';
   *     block.getTitle() === 'A pretty title';
   *
   * @method getTitle
   * @returns {String} The compiled title.
   */
  getTitle() {
    var o = this.title || this.name, e = this;
    return o.replace(/(<\w+>)/g, function(t, n) {
      var i = n.substring(1, n.length - 1);
      return e.properties.hasOwnProperty(i) ? e.properties[i] : t;
    });
  }
  /**
   * Runs a traversal over the subtree which this block is root.
   *
   *     block.traversal(function(block) {
   *     })
   *
   * @method traversal
   * @param {Function} callback The callback called for each block in the
   *                            subtree. The current block will be passed as
   *                            argument to the callback.
   * @param {Object} thisarg The object for `this` reference.
   */
  traversal(o, e) {
    for (var t = [this]; t.length > 0; ) {
      var n = t.pop();
      if (o.call(e, n) === !1) return;
      for (var i = n._outConnections.length - 1; i >= 0; i--) {
        var r = n._outConnections[i];
        r._outBlock && t.push(r._outBlock);
      }
    }
  }
}
function Xt(a, o, e) {
  this._move = function(t, n, i) {
    t.x = n, t.y = i, t._redraw(), t._inConnection && t._inConnection._redraw();
    for (var r = 0; r < t._outConnections.length; r++)
      t._outConnections[r]._redraw();
  }, this.add = function(t, n, i) {
    var r;
    if (t instanceof _e)
      r = t, r._snap(), e._blocks.addChild(r), a.trigger("blockadded", r);
    else {
      n = n || 0, i = i || 0;
      var l = t;
      typeof t == "string" && (l = o.nodes.get(t)), r = new _e(l), r._applySettings(a._settings), r.x = n, r.y = i, r._snap(), e._blocks.addChild(r), e.selection.deselectAll(), e.selection.select(r), a.trigger("blockadded", r);
    }
    var c = [this, this.remove, [r]], d = [this, this.add, [r, r.x, r.y]];
    return o.history._add(new H(c, d)), r;
  }, this.get = function(t) {
    if (typeof t == "string") {
      for (var n = e._blocks.children, i = 0; i < n.length; i++)
        if (n[i].id === t)
          return n[i];
      return;
    }
    return t;
  }, this.getUnderPoint = function(t, n) {
    if (!t || !n) {
      var i = e.view.getLocalPoint();
      t = i.x, n = i.y;
    }
    for (var r = this.getAll(), l = r.length - 1; l >= 0; l--) {
      var c = r[l];
      if (c._hitTest(t, n)) return c;
    }
  }, this.getSelected = function() {
    return e._selectedBlocks.slice();
  }, this.getAll = function() {
    return e._blocks.children;
  }, this.getRoot = function() {
    return e._root;
  }, this.update = function(t, n, i) {
    var r = !!n, l = {
      name: t.name,
      title: t.title,
      description: t.description,
      properties: t.properties,
      hostFOMObject: t.hostFOMObject,
      DMNRefs: t.DMNRefs
    };
    n = n || {};
    var c = t.node;
    typeof n.name < "u" ? t.name = n.name : t.name = c.name || t.name, typeof n.title < "u" ? t.title = n.title : t.title = c.title || t.title, typeof n.description < "u" ? t.description = n.description : t.description = c.description || t.description, typeof n.properties < "u" ? t.properties = tine.merge({}, c.properties, n.properties) : t.properties = tine.merge({}, c.properties, t.properties), n.hostFOMObject && n.hostFOMObject instanceof Array ? t.hostFOMObject = n.hostFOMObject : t.hostFOMObject = c.hostFOMObject, n.DMNRefs && n.DMNRefs instanceof Array ? t.DMNRefs = n.DMNRefs : t.DMNRefs = c.DMNRefs, t._redraw();
    var d = {
      name: t.name,
      title: t.title,
      description: t.description,
      properties: t.properties,
      hostFOMObject: t.hostFOMObject
    };
    t._inConnection && t._inConnection._redraw();
    for (var s = 0; s < t._outConnections.length; s++)
      t._outConnections[s]._redraw();
    r || o.history._lock(), o.history._beginBatch(), t.category === "root" && o.nodes.update(e._id, { title: t.title || "A behavior tree" });
    var u = [this, this.update, [t, l]], f = [this, this.update, [t, d]];
    o.history._add(new H(u, f)), o.history._endBatch(), r || o.history._unlock(), a.trigger("blockchanged", t);
  }, this.remove = function(t) {
    if (o.history._beginBatch(), e._blocks.removeChild(t), t._inConnection && e.connections.remove(t._inConnection), t._outConnections.length > 0)
      for (var n = t._outConnections.length - 1; n >= 0; n--)
        e.connections.remove(t._outConnections[n]);
    t._isSelected && e.selection.deselect(t);
    var i = [this, this.add, [t, t.x, t.y]], r = [this, this.remove, [t]];
    o.history._add(new H(i, r)), o.history._endBatch(), a.trigger("blockremoved", t);
  }, this.cut = function(t) {
    if (o.history._beginBatch(), e._blocks.removeChild(t), t._inConnection && (t._inConnection._outBlock._isSelected ? t._inConnection.visible = !1 : e.connections.remove(t._inConnection)), t._outConnections.length > 0)
      for (var n = t._outConnections.length - 1; n >= 0; n--)
        t._outConnections[n]._inBlock._isSelected ? t._outConnections[n].visible = !1 : e.connections.remove(t._outConnections[n]);
    var i = [this, this.add, [t, t.x, t.y]], r = [this, this.remove, [t]];
    o.history._add(new H(i, r)), a.trigger("blockremoved", t), o.history._endBatch();
  }, this.each = function(t, n) {
    e._blocks.children.forEach(t, n);
  }, this._applySettings = function(t) {
    this.each(function(n) {
      n._applySettings(t);
    });
  };
}
class Yt extends createjs.Shape {
  constructor() {
    super(), this._settings = null, this._inBlock = null, this._outBlock = null;
  }
  _applySettings(o) {
    this._settings = o, this._redraw();
  }
  _redraw(o, e, t, n) {
    if ((this._inBlock || o || e) && (this._outBlock || t || n)) {
      var i = this._settings, r = this.graphics, l = i.get("connection_width"), c = i.get("connection_color"), d = i.get("anchor_radius") + i.get("anchor_border_width"), s = i.get("anchor_radius") / 2, u = i.get("layout"), f = 0, C = 0, w = 0, b = 0, p = 0;
      if (!(o === 0 || o)) {
        var h = this._inBlock._getOutAnchorPosition();
        u === "horizontal" ? (o = h.x, e = this._inBlock.y) : (o = this._inBlock.x, e = h.y);
      }
      if (!(t === 0 || t)) {
        var g = this._outBlock._getInAnchorPosition();
        u === "horizontal" ? (t = g.x - d, n = this._outBlock.y) : (t = this._outBlock.x, n = g.y - d);
      }
      u === "horizontal" ? (f = 2.5 * (t - o) / 4, b = -s) : (C = 2.5 * (n - e) / 4, p = -s, w = 90), r.clear(), r.setStrokeStyle(l, "round"), r.beginStroke(c), r.moveTo(o, e), r.bezierCurveTo(o + f, e + C, t - f, n - C, t, n), r.beginFill(c), r.drawPolyStar(t + b, n + p, s, 3, 0, w), r.endFill(), r.endStroke();
    }
  }
}
function Ht(a, o, e) {
  this._remove = function(t) {
    o.history._lock(), this.remove(t._inConnection), o.history._unlock();
  }, this.add = function(t, n) {
    var i = new Yt();
    if (t && (i._inBlock = t, t._outConnections.push(i), a.trigger("blockconnectstart", t, {
      connection: i,
      type: "outConnection",
      other: n
    })), n && (i._outBlock = n, n._inConnection = i, a.trigger("blockconnectstart", n, {
      connection: i,
      type: "inConnection",
      other: t
    })), t && n) {
      var r = [this, this._remove, [n]], l = [this, this.add, [t, n]];
      o.history._add(new H(r, l));
    }
    return i._applySettings(a._settings), e._connections.addChild(i), a.trigger("connectionadded", i), i;
  }, this.remove = function(t) {
    if (t._inBlock && t._outBlock) {
      var n = [this, this.add, [t._inBlock, t._outBlock]], i = [this, this._remove, [t._outBlock]];
      o.history._add(new H(n, i));
    }
    if (t._inBlock) {
      const r = t._inBlock._outConnections.indexOf(t);
      r > -1 && t._inBlock._outConnections.splice(r, 1), t._inBlock = null;
    }
    t._outBlock && (t._outBlock._inConnection = null, t._outBlock = null), e._connections.removeChild(t), a.trigger("connectionremoved", t);
  }, this.each = function(t, n) {
    e._connections.children.forEach(t, n);
  }, this._applySettings = function(t) {
    this.each(function(n) {
      n._applySettings(t);
    });
  };
}
function Gt(a, o, e) {
  this._selectionToClipboard = function() {
    var t = { blocks: {}, connections: [] }, n = e._selectedBlocks, i, r, l, c;
    for (i = 0; i < n.length; i++)
      if (l = n[i], l.category !== "root") {
        var d = {};
        d.id = l.id, d.node = l.node, d.name = l.name, d.title = l.title, d.category = l.category, d.description = l.description, d.properties = l.properties, d._settings = l._settings, d.x = l.x, d.y = l.y, t.blocks[l.id] = d;
      }
    for (i = 0; i < n.length; i++)
      if (l = n[i], l.category !== "root")
        for (r = 0; r < l._outConnections.length; r++)
          c = l._outConnections[r]._outBlock, t.blocks[c.id] && t.connections.push([l.id, c.id]);
    o._clipboard = t;
  }, this.copy = function() {
    this._selectionToClipboard();
  }, this.cut = function() {
    this._selectionToClipboard(), o.history._beginBatch();
    for (var t = e._selectedBlocks.length - 1; t >= 0; t--) {
      var n = e._selectedBlocks[t];
      n.category != "root" && e.blocks.remove(e._selectedBlocks[t]);
    }
    o.history._endBatch(), e._selectedBlocks = [];
  }, this.paste = function() {
    if (o._clipboard !== null) {
      var t, n = {}, i = [];
      o.history._beginBatch();
      for (var r in o._clipboard.blocks) {
        var l = o._clipboard.blocks[r], c = new _e(l);
        l.x += 50, l.y += 50, c._applySettings(l._settings), c.x = l.x, c.y = l.y, e.blocks.add(c), n[r] = c, i.push(c);
      }
      for (t = 0; t < o._clipboard.connections.length; t++) {
        var d = o._clipboard.connections[t], s = n[d[0]], u = n[d[1]];
        e.connections.add(s, u);
      }
      for (e.selection.deselectAll(), t = 0; t < i.length; t++)
        e.selection.select(i[t]);
      o.history._endBatch();
    }
  }, this.duplicate = function() {
    o.history._beginBatch();
    var t = o._clipboard;
    this.copy(), this.paste(), o._clipboard = t, o.history._endBatch();
  }, this.remove = function() {
    o.history._beginBatch();
    for (var t = e._selectedBlocks.length - 1; t >= 0; t--)
      e._selectedBlocks[t].category === "root" ? e._selectedBlocks[t] : e.blocks.remove(e._selectedBlocks[t]);
    o.history._endBatch();
  }, this.removeConnections = function() {
    o.history._beginBatch();
    for (var t = 0; t < e._selectedBlocks.length; t++) {
      var n = e._selectedBlocks[t];
      if (n._inConnection && e.connections.remove(n._inConnection), n._outConnections.length > 0)
        for (var i = n._outConnections.length - 1; i >= 0; i--)
          e.connections.remove(n._outConnections[i]);
    }
    o.history._endBatch();
  }, this.removeInConnections = function() {
    o.history._beginBatch();
    for (var t = 0; t < e._selectedBlocks.length; t++) {
      var n = e._selectedBlocks[t];
      n._inConnection && e.connections.remove(n._inConnection);
    }
    o.history._endBatch();
  }, this.removeOutConnections = function() {
    o.history._beginBatch();
    for (var t = 0; t < e._selectedBlocks.length; t++) {
      var n = e._selectedBlocks[t];
      if (n._outConnections.length > 0)
        for (var i = n._outConnections.length - 1; i >= 0; i--)
          e.connections.remove(n._outConnections[i]);
    }
    o.history._endBatch();
  }, this._applySettings = function(t) {
  };
}
function Zt(a, o, e) {
  this.select = function(t) {
    t._isSelected || (t._select(), e._selectedBlocks.push(t), a.trigger("blockselected", t));
  }, this.deselect = function(t) {
    if (!t._isSelected) return;
    t._deselect();
    const n = e._selectedBlocks.indexOf(t);
    n > -1 && e._selectedBlocks.splice(n, 1), a.trigger("blockdeselected", t);
  }, this.selectAll = function() {
    e.blocks.each(function(t) {
      this.select(t);
    }, this);
  }, this.deselectAll = function() {
    for (var t = e._selectedBlocks.length - 1; t >= 0; t--)
      this.deselect(e._selectedBlocks[t]);
  }, this.invertSelection = function(t) {
    var n = t ? [t] : e.blocks.getAll();
    n.forEach(function(i) {
      i._isSelected ? this.deselect(i) : this.select(i);
    }, this);
  }, this.selectSubtree = function(t) {
    for (var n = t ? [t] : e._selectedBlocks, i = function(r) {
      var l = n.indexOf(r);
      l > -1 && n.splice(l, 1), this.select(r);
    }; n.length > 0; )
      n.pop().traversal(i, this);
  }, this.deselectSubtree = function(t) {
    for (var n = t ? [t] : e._selectedBlocks, i = function(r) {
      var l = n.indexOf(r);
      l > -1 && n.splice(l, 1), this.deselect(r);
    }; n.length > 0; )
      n.pop().traversal(i, this);
  }, this._applySettings = function(t) {
  };
}
function Qt(a, o, e) {
  this.reset = function() {
    e.x = 0, e.y = 0, e.scaleX = 1, e.scaleY = 1;
  }, this.zoom = function(t) {
    e.scaleX = t, e.scaleY = t;
  }, this.zoomIn = function() {
    var t = a._settings.get("zoom_min"), n = a._settings.get("zoom_max"), i = a._settings.get("zoom_step"), r = e.scaleX;
    this.zoom(tine.clip(r + i, t, n));
  }, this.zoomOut = function() {
    var t = a._settings.get("zoom_min"), n = a._settings.get("zoom_max"), i = a._settings.get("zoom_step"), r = e.scaleX;
    this.zoom(tine.clip(r - i, t, n));
  }, this.pan = function(t, n) {
    e.x += t, e.y += n;
  }, this.setCam = function(t, n) {
    e.x = t, e.y = n;
  }, this.center = function() {
    var t = a._game.canvas, n = t.width / 2, i = t.height / 2;
    this.setCam(n, i);
  }, this.getLocalPoint = function(t, n) {
    return typeof t > "u" && (t = a._game.mouse.x), typeof n > "u" && (n = a._game.mouse.y), e.globalToLocal(t, n);
  }, this._applySettings = function(t) {
  };
}
function qt(a, o, e) {
  var t = null, n = 0, i = 0, r = 208, l = 88, c = 42, d = !1;
  this.orderByIndex = !1;
  var s = [], u = [];
  function f(w) {
    var b, p;
    if (u.push(w), w._outConnections.length === 0)
      i++, b = n * r, p = i * l;
    else {
      var h = 0, g;
      d ? g = w._outConnections : (g = w._outConnections.slice(0), g.sort(function(v, S) {
        return v._outBlock.y - S._outBlock.y;
      }));
      for (var m = 0; m < g.length; m++)
        n++, s.push(g[m]), h += f(g[m]._outBlock), n--;
      b = n * r, p = h / w._outConnections.length;
    }
    return w.x = b, w.y = p, p;
  }
  function C(w) {
    var b, p;
    if (u.push(w), w._outConnections.length === 0)
      i++, b = i * r, p = n * (l + c);
    else {
      var h = 0, g;
      d ? g = w._outConnections : (g = w._outConnections.slice(0), g.sort(function(v, S) {
        return v._outBlock.x - S._outBlock.x;
      }));
      for (var m = 0; m < g.length; m++)
        n++, s.push(g[m]), h += C(g[m]._outBlock), n--;
      b = h / w._outConnections.length, p = n * (l + c);
    }
    return w.x = b, w.y = p, b;
  }
  this.organize = function(w, b) {
    w = w || e.blocks.getRoot(), n = 0, i = 0, s = [], u = [], d = this.orderByIndex;
    var p = w.x, h = w.y, g = [];
    w.traversal(function(_) {
      g.push([_, _.x, _.y]);
    }), a._settings.get("layout") === "horizontal" ? f(w) : C(w), p -= w.x, h -= w.y;
    var m;
    for (m = 0; m < u.length; m++)
      u[m].x += p, u[m].y += h, u[m]._snap();
    for (m = 0; m < s.length; m++)
      s[m]._redraw();
    var v = [];
    for (w.traversal(function(_) {
      v.push([_, _.x, _.y]);
    }), o.history._beginBatch(), m = 0; m < u.length; m++) {
      var S = [e.blocks, e.blocks._move, g[m]], R = [e.blocks, e.blocks._move, v[m]];
      o.history._add(new H(S, R));
    }
    o.history._endBatch();
  }, this._applySettings = function(w) {
    var b = w.get("layout");
    t && b !== t && this.organize(), t = b;
  };
}
class Ye extends createjs.Container {
  constructor(o, e) {
    super(), this._id = X.createUUID(), this._editor = o, this._project = e, this._selectedBlocks = [], this._selectionBox = null, this._root = null, this._blocks = new createjs.Container(), this._connections = new createjs.Container(), this._overlay = new createjs.Container(), this.blocks = null, this.connections = null, this.edit = null, this.selection = null, this.view = null, this.organizer = null, this._initialize();
  }
  _initialize() {
    this.blocks = new Xt(this._editor, this._project, this), this.connections = new Ht(this._editor, this._project, this), this.edit = new Gt(this._editor, this._project, this), this.selection = new Zt(this._editor, this._project, this), this.view = new Qt(this._editor, this._project, this), this.organize = new qt(this._editor, this._project, this), this.addChild(this._connections), this.addChild(this._blocks), this.addChild(this._overlay), this._selectionBox = new Bt(), this._overlay.addChild(this._selectionBox), this._root = this.blocks.add("Root", 0, 0), this._applySettings(this._editor._settings), this.view.center();
  }
  _applySettings(o) {
    this._selectionBox._applySettings(o), this.blocks._applySettings(o), this.connections._applySettings(o), this.edit._applySettings(o), this.selection._applySettings(o), this.view._applySettings(o), this.organize._applySettings(o);
  }
}
function en(a, o) {
  this.add = function(e) {
    var t;
    if (e instanceof Ye)
      t = e, o.addChild(t), a.trigger("treeadded", t), this.select(t);
    else {
      o.history._beginBatch(), t = new Ye(a, o);
      let n = t.blocks.getRoot();
      o.addChild(t), a.trigger("treeadded", t), e && (t._id = e);
      let i = {
        name: t._id,
        title: n.title,
        category: "tree",
        hostFOAMObject: n.hostFOAMObject
      };
      o.nodes.add(i, !0), this.select(t);
      let r = [this, this.remove, [t]], l = [this, this.add, [t]];
      o.history._add(new H(r, l)), o.history._endBatch();
    }
    return t;
  }, this.get = function(e) {
    if (typeof e == "string") {
      for (let t = 0; t < o.children.length; t++)
        if (o.children[t]._id === e)
          return o.children[t];
      return;
    }
    return e;
  }, this.getSelected = function() {
    return o._selectedTree;
  }, this.select = function(e) {
    e = this.get(e), !(!e || o.getChildIndex(e) < 0) && o._selectedTree !== e && (o._selectedTree && (o._selectedTree.visible = !1, a.trigger("treedeselected", o._selectedTree)), e.visible = !0, o._selectedTree = e, a.trigger("treeselected", e));
  }, this.remove = function(e) {
    o.history._beginBatch(), e = this.get(e);
    let t = o.children.indexOf(e);
    o.removeChild(e), o.nodes.remove(e._id), a.trigger("treeremoved", e), o.children.length === 0 ? this.add() : e === o._selectedTree && this.select(t === 0 ? o.children[t] : o.children[t - 1]);
    let n = [this, this.add, [e]], i = [this, this.remove, [e]];
    o.history._add(new H(n, i)), o.history._endBatch();
  }, this.each = function(e, t) {
    o.children.forEach(e, t);
  }, this._applySettings = function(e) {
    this.each(function(t) {
      t._applySettings(e);
    });
  };
}
class ye {
  /**
   *
   * @param {boolean} [isDefault]
   */
  constructor(o) {
    /**
     * Copy this node.
     *
     * @method copy
     * @returns {Node} A copy of this node
     */
    $e(this, "copy", function() {
      var o = new ye(this.isDefault);
      return o.spec = this.spec, o.name = this.name, o.title = this.title, o.parent = this.parent, o.category = this.category, o.description = this.description, o.properties = this.properties, o.DMNRefs = this.DMNRefs, o;
    });
    this.spec = null, this.name = null, this.title = null, this.category = null, this.description = null, this.parent = "", this.properties = {}, this.DMNRefs = [], this.isDefault = !!o;
  }
}
function tn(a, o) {
  this.add = function(e, t) {
    if (e.prototype && (e = e.prototype), o._nodes[e.name])
      return !1;
    if (!(e instanceof ye)) {
      var n = new ye(t);
      n.name = e.name, n.category = e.category, n.title = e.title, n.description = e.description, n.parent = e.parent, n.properties = tine.merge({}, e.properties || e.parameters), n.DMNRefs = e.DMNRefs || [], e = n;
    }
    o._nodes[e.name] = e, t !== !0 && a.trigger("nodeadded", e);
    var i = [this, this.remove, [e]], r = [this, this.add, [e]];
    return o.history._add(new H(i, r)), e;
  }, this.get = function(e) {
    return typeof e != "string" ? e : o._nodes[e];
  }, this.update = function(e, t) {
    e = this.get(e);
    var n = e.name;
    if (delete o._nodes[e.name], e.name !== t.name && this.get(t.name)) return !1;
    var i = {
      name: e.name,
      title: e.title,
      description: e.description,
      parent: e.parent,
      category: e.category,
      properties: e.properties,
      DMNRefs: e.DMNRefs
    };
    typeof t.name < "u" && (e.name = t.name), typeof t.title < "u" && (e.title = t.title), typeof t.category < "u" && (e.category = t.category), typeof t.parent < "u" && (e.parent = t.parent), typeof t.description < "u" && (e.description = t.description), typeof t.properties < "u" && (e.properties = tine.merge({}, t.properties)), typeof t.DMNRefs < "u" && (e.DMNRefs = t.DMNRefs || []);
    var r = {
      name: e.name,
      title: e.title,
      description: e.description,
      category: e.category,
      parent: e.parent,
      properties: e.properties,
      DMNRefs: e.DMNRefs
    };
    typeof t.hostFOMObject < "u" && (e.hostFOMObject = t.hostFOMObject || [], r.hostFOMObject = e.hostFOMObject), o.history._beginBatch(), o.trees.each(function(d) {
      for (var s = d.blocks.getAll(), u = s.length - 1; u >= 0; u--)
        s[u].name === n && d.blocks.update(s[u]);
    }), o._nodes[e.name] = e;
    var l = [this, this.update, [e, i]], c = [this, this.update, [e, r]];
    o.history._add(new H(l, c)), o.history._endBatch(), a.trigger("nodechanged", e);
  }, this.remove = function(e) {
    o.history._beginBatch();
    var t = e.name || e;
    delete o._nodes[t], o.trees.each(function(r) {
      for (var l = r.blocks.getAll(), c = l.length - 1; c >= 0; c--)
        l[c].name === t && r.blocks.remove(l[c]);
    });
    var n = [this, this.add, [e]], i = [this, this.remove, [e]];
    o.history._add(new H(n, i)), o.history._endBatch(), a.trigger("noderemoved", e);
  }, this.each = function(e, t) {
    Object.keys(o._nodes).forEach(function(n) {
      e.call(t, o._nodes[n]);
    });
  }, this._applySettings = function(e) {
  };
}
function nn(a, o) {
  var e = [], t = 0, n = 0, i = 0, r = [];
  this.clear = function() {
    e = [], t = 0;
  }, this.undo = function() {
    this._lock(), this.canUndo() && (t--, e[t].undo(), o.trees.select(e[t].context)), this._unlock(), a._dirty--;
  }, this.redo = function() {
    this._lock(), this.canRedo() && (e[t].redo(), o.trees.select(e[t].context), t++), this._unlock(), a._dirty++;
  }, this.canUndo = function() {
    return t > 0;
  }, this.canRedo = function() {
    return t < e.length;
  }, this._add = function(l, c) {
    if (!(n > 0)) {
      e.length > t && e.splice(t, e.length - t), i > 0 ? r.push(l) : (t++, l.context = o.trees.getSelected(), e.push(l), a._dirty < 0 && (a._dirty = 0), a._dirty++);
      var d = a._settings.get("max_history");
      e.length > d && e.splice(0, 1);
    }
  }, this._lock = function() {
    n++;
  }, this._unlock = function() {
    n--;
  }, this._beginBatch = function() {
    i++;
  }, this._endBatch = function() {
    if (i = Math.max(0, i - 1), i === 0) {
      if (r.length > 0) {
        var l = new Tt(r);
        l.context = o.trees.getSelected(), this._add(l);
      }
      r = [];
    }
  }, this._applySettings = function(l) {
    var c = l.get("max_history");
    e.length > c && e.splice(0, e.length - c);
  };
}
class pe {
  /**
   *
   * @param {boolean} [isDefault]
   */
  constructor(o) {
    this.spec = null, this.name = b3.createUUID(), this.title = null, this.category = null, this.description = null, this.parent = null, this.isDefault = !!o;
  }
  copy() {
    const o = new pe(this.isDefault);
    return o.spec = this.spec, o.name = this.name, o.title = this.title, o.category = this.category, o.parent = this.parent, o;
  }
}
function on(a, o) {
  this.add = function(e, t) {
    if (e.prototype && (e = e.prototype), o._folders[e.name])
      return !1;
    if (!(e instanceof pe)) {
      var n = new pe(t);
      n.name = e.name, n.category = e.category, n.title = e.title, n.description = e.description, n.parent = e.parent, e = n;
    }
    o._folders[e.name] = e, t !== !0 && a.trigger("folderadded", e);
    var i = [this, this.remove, [e]], r = [this, this.add, [e]];
    return o.history._add(new H(i, r)), e;
  }, this.get = function(e) {
    return typeof e != "string" ? e : o._folders[e];
  }, this.changeParent = function(e) {
    typeof e != "string" || o._folders[e];
  }, this.update = function(e, t) {
    e = this.get(e);
    var n = e.name;
    if (delete o._folders[e.name], e.name !== t.name && this.get(t.name)) return !1;
    var i = {
      name: e.name,
      title: e.title,
      description: e.description,
      category: e.category,
      parent: e.parent
    };
    typeof t.name < "u" && (e.name = t.name), typeof t.title < "u" && (e.title = t.title), typeof t.category < "u" && (e.category = t.category), typeof t.description < "u" && (e.description = t.description), typeof t.parent < "u" && (e.parent = t.parent);
    var r = {
      name: e.name,
      title: e.title,
      description: e.description,
      category: e.category,
      parent: e.parent
    };
    o.history._beginBatch(), o.trees.each(function(d) {
      for (var s = d.blocks.getAll(), u = s.length - 1; u >= 0; u--)
        s[u].name === n && d.blocks.update(s[u]);
    }), o._folders[e.name] = e;
    var l = [this, this.update, [e, i]], c = [this, this.update, [e, r]];
    o.history._add(new H(l, c)), o.history._endBatch(), a.trigger("folderchanged", e);
  }, this.remove = function(e) {
    o.history._beginBatch();
    var t = e.name || e;
    delete o._folders[t], o.trees.each(function(r) {
      for (var l = r.blocks.getAll(), c = l.length - 1; c >= 0; c--)
        l[c].name === t && r.blocks.remove(l[c]);
    });
    var n = [this, this.add, [e]], i = [this, this.remove, [e]];
    o.history._add(new H(n, i)), o.history._endBatch(), a.trigger("folderremoved", e);
  }, this.each = function(e, t) {
    Object.keys(o._folders).forEach(function(n) {
      e.call(t, o._folders[n]);
    });
  }, this._applySettings = function(e) {
  };
}
class He extends createjs.Container {
  constructor(o) {
    super(), this._id = X.createUUID(), this._editor = o, this._selectedTree = null, this._clipboard = null, this._nodes = {}, this._folders = {}, this.trees = null, this.nodes = null, this.folders = null, this.history = null, this.DMNRefs = [], this.hostFOMObject = [], this._initialize();
  }
  _initialize() {
    this.trees = new en(this._editor, this), this.nodes = new tn(this._editor, this), this.folders = new on(this._editor, this), this.history = new nn(this._editor, this), this.nodes.add(Ot, !0), this.nodes.add(X.Sequence, !0), this.nodes.add(X.Priority, !0), this.nodes.add(X.MemSequence, !0), this.nodes.add(X.MemPriority, !0), this.nodes.add(X.Repeater, !0), this.nodes.add(X.RepeatUntilFailure, !0), this.nodes.add(X.RepeatUntilSuccess, !0), this.nodes.add(X.MaxTime, !0), this.nodes.add(X.Inverter, !0), this.nodes.add(X.Limiter, !0), this.nodes.add(X.Failer, !0), this.nodes.add(X.Succeeder, !0), this.nodes.add(X.Runner, !0), this.nodes.add(X.Error, !0), this.nodes.add(X.Wait, !0), this._applySettings(this._editor._settings), this.history.clear(), this._editor.clearDirty();
  }
  _applySettings(o) {
    this.trees._applySettings(o), this.nodes._applySettings(o), this.history._applySettings(o), this.folders._applySettings(o);
  }
}
function rn(a) {
  this.create = function() {
    this.close();
    var o = new He(a);
    a.addChild(o), a._project = o, a.trigger("projectcreated", a._project), a._project.trees.add();
  }, this.open = function(o) {
    this.close();
    var e = new He(a);
    a.addChild(e), a._project = e, a.import.projectAsData(o), a.trigger("projectopened", a._project), a.clearDirty();
  }, this.close = function() {
    var o = a._project;
    o && (a.removeChild(o), a.trigger("projectclosed", o));
  }, this.get = function() {
    return a._project;
  }, this._applySettings = function(o) {
    a._project && a._project._applySettings(o);
  };
}
const De = "1.0.0";
function sn(a) {
  function o(e) {
    var i;
    var t = e._outConnections.slice(0);
    a._settings.get("layout") === "horizontal" ? t.sort(function(r, l) {
      return r._outBlock ? r._outBlock.y - l._outBlock.y : -1;
    }) : t.sort(function(r, l) {
      return r._outBlock.x - l._outBlock.x;
    });
    const n = [];
    for (let r = 0; r < t.length; r++)
      ((i = t[r]._outBlock) == null ? void 0 : i.id) && n.push(t[r]._outBlock.id);
    return n;
  }
  this.projectToData = function() {
    var e = a.project.get();
    if (e) {
      var t = e.trees.getSelected(), n = {
        version: De,
        scope: "project",
        selectedTree: t ? t._id : null,
        trees: [],
        custom_nodes: this.nodesToData(),
        custom_folders: this.foldersToData()
      };
      return e.trees.each(function(i) {
        var r = this.treeToData(i, !0);
        r.id = i._id, n.trees.push(r);
      }, this), n;
    }
  }, this.treeToData = function(e, t) {
    var n = a.project.get();
    if (n) {
      if (!e)
        e = n.trees.getSelected();
      else if (e = n.trees.get(e), !e) return;
      var i = e.blocks.getRoot(), r = o(i), l = {
        version: De,
        scope: "tree",
        id: e._id,
        title: i.title,
        description: i.description,
        root: r[0] || null,
        properties: i.properties,
        hostFOMObject: i.hostFOMObject || [],
        nodes: {},
        display: {
          camera_x: e.x,
          camera_y: e.y,
          camera_z: e.scaleX,
          x: i.x,
          y: i.y
        }
      };
      return t || (l.custom_nodes = this.nodesToData(), l.custom_folders = this.foldersToData()), e.blocks.each(function(c) {
        if (c.category !== "root") {
          var d = {
            id: c.id,
            name: c.name,
            title: c.title,
            description: c.description,
            properties: c.properties,
            DMNRefs: c.DMNRefs,
            display: { x: c.x, y: c.y }
          }, s = o(c);
          c.category === "composite" ? d.children = s : c.category === "decorator" && (d.child = s[0]), l.nodes[c.id] = d;
        }
      }), l;
    }
  }, this.nodesToData = function() {
    var e = a.project.get();
    if (e) {
      var t = [];
      return e.nodes.each(function(n) {
        n.isDefault || t.push({
          version: De,
          scope: "node",
          name: n.name,
          category: n.category,
          title: n.title,
          description: n.description,
          properties: n.properties,
          DMNRefs: n.DMNRefs
        });
      }), t;
    }
  }, this.foldersToData = function() {
    var e = a.project.get();
    if (e) {
      var t = [];
      return e.folders.each(function(n) {
        n.isDefault || t.push({
          version: De,
          scope: "folder",
          name: n.name,
          category: n.category,
          title: n.title,
          description: n.description,
          parent: n.parent
        });
      }), t;
    }
  }, this.nodesToJavascript = function() {
  }, this._applySettings = function(e) {
  };
}
function an(a) {
  this.projectAsData = function(o) {
    var e = a.project.get();
    e && (o.custom_nodes && this.nodesAsData(o.custom_nodes), o.custom_folders && this.foldersAsData(o.custom_folders), o.trees && this.treesAsData(o.trees), o.selectedTree && e.trees.select(o.selectedTree), a.trigger("projectimported"));
  }, this.treeAsData = function(o) {
    var e = a.project.get();
    if (e) {
      var t = e.trees.add(o.id), n = t.blocks.getRoot(), i = null, r = o.display || {};
      t.x = r.camera_x || 0, t.y = r.camera_y || 0, t.scaleX = r.camera_z || 1, t.scaleY = r.camera_z || 1;
      var l = e.nodes.get(t._id);
      l.title = o.title, n.title = o.title, n.description = o.description, n.properties = o.properties, n.hostFOMObject = o.hostFOMObject, n.x = r.x || 0, n.y = r.y || 0, o.custom_nodes && this.nodesAsData(o.custom_nodes), o.custom_folders && this.foldersAsData(o.custom_folders);
      var c, d;
      for (c in o.nodes) {
        d = o.nodes[c];
        var s = null;
        r = d.display || {}, s = t.blocks.add(d.name, r.x, r.y), s.id = d.id, s.title = d.title, s.description = d.description, s.properties = tine.merge({}, s.properties, d.properties), s._redraw(), d.id === o.root && (i = s);
      }
      for (c in o.nodes) {
        d = o.nodes[c];
        var u = t.blocks.get(c), f = null;
        if (u.category === "composite" && d.children ? f = d.children : d.child && (u.category === "decorator" || u.category === "root") && (f = [d.child]), f)
          for (var C = 0; C < f.length; C++) {
            var w = t.blocks.get(f[C]);
            t.connections.add(u, w);
          }
      }
      i && t.connections.add(n, i), o.display || t.organize.organize(!0), t.selection.deselectAll(), t.selection.select(n), e.history.clear(), a.trigger("treeimported");
    }
  }, this.treesAsData = function(o) {
    for (var e = 0; e < o.length; e++)
      this.treeAsData(o[e]);
  }, this.nodesAsData = function(o) {
    var e = a.project.get();
    if (e) {
      for (var t = 0; t < o.length; t++) {
        var n = o[t];
        e.nodes.add(n);
      }
      a.trigger("nodeimported");
    }
  }, this.foldersAsData = function(o) {
    var e = a.project.get();
    if (e) {
      for (var t = 0; t < o.length; t++) {
        var n = o[t];
        e.folders.add(n);
      }
      a.trigger("folderimported");
    }
  }, this._applySettings = function(o) {
  };
}
class ln {
  constructor() {
  }
  /**
   * eslint-disable-next-line @typescript-eslint/no-unused-vars
   * @param settings
   * @private
   */
  //eslint-disable-next-line @typescript-eslint/no-unused-vars
  _applySettings(o) {
  }
}
function cn(a) {
  var o = !1, e = 0, t = 0;
  this.update = function(i) {
    var r = a.project.get();
    if (r) {
      var l = r.trees.getSelected();
      if (l) {
        var c = a._game.keyboard, d = tine.keys;
        c.isDown(d.CTRL) ? c.isPressed(d.UP) ? l.view.zoomIn() : c.isPressed(d.DOWN) && l.view.zoomOut() : (c.isDown(d.LEFT) ? l.x += i : c.isDown(d.RIGHT) && (l.x -= i), c.isDown(d.UP) ? l.y += i : c.isDown(d.DOWN) && (l.y -= i));
      }
    }
  }, this.onMouseDown = function(i) {
    if (i.nativeEvent.which === 2) {
      var r = a.project.get();
      if (r) {
        var l = r.trees.getSelected();
        l && (a._game.canvas.className += " grabbing", o = !0, e = a._game.mouse.x - l.x, t = a._game.mouse.y - l.y);
      }
    }
  }, this.onMouseMove = function() {
    if (o) {
      var i = a.project.get();
      if (i) {
        var r = i.trees.getSelected();
        r && (r.x = a._game.mouse.x - e, r.y = a._game.mouse.y - t);
      }
    }
  }, this.onMouseUp = function(i) {
    if (i.nativeEvent.which === 2) {
      var r = a.project.get();
      if (r) {
        var l = r.trees.getSelected();
        l && (a._game.canvas.className = a._game.canvas.className.replace(/(?:^|\s)grabbing(?!\S)/g, ""), o = !1, e = 0, t = 0);
      }
    }
  }, this.onMouseWheel = function(i) {
    var r = a.project.get();
    if (r) {
      var l = r.trees.getSelected();
      l && i.ctrlKey && ((i.wheelDeltaY || i.deltaY) > 0 ? l.view.zoomIn() : l.view.zoomOut());
    }
  };
  var n = this;
  a._game.stage.on("stagemousedown", this.onMouseDown, this), a._game.stage.on("stagemousemove", this.onMouseMove, this), a._game.stage.on("stagemouseup", this.onMouseUp, this), a._game.canvas.addEventListener(
    "wheel",
    function(i) {
      n.onMouseWheel(i);
    },
    !1
  ), a._game.canvas.addEventListener(
    "mousewheel",
    function(i) {
      n.onMouseWheel(i);
    },
    !1
  ), a._game.canvas.addEventListener(
    "DOMMouseScroll ",
    function(i) {
      n.onMouseWheel(i);
    },
    !1
  );
}
function dn(a) {
  var o = null, e = null;
  this.update = function() {
  }, this.onMouseDown = function(t) {
    if (t.nativeEvent.which === 1) {
      var n = a.project.get();
      if (n) {
        var i = n.trees.getSelected();
        if (i) {
          var r = i.view.getLocalPoint(), l = r.x, c = r.y, d = i.blocks.getUnderPoint(l, c);
          if (!(o || !d)) {
            if (d._hitOutAnchor(l, c))
              o = i.connections.add(d, null);
            else if (d._hitInAnchor(l, c)) {
              var s = d._inConnection;
              if (!s) return;
              d._inConnection = null, s._outBlock = null, e = d, o = s;
            }
          }
        }
      }
    }
  }, this.onMouseMove = function() {
    if (o) {
      var t = a.project.get();
      if (t) {
        var n = t.trees.getSelected();
        if (n) {
          var i = n.view.getLocalPoint(), r = i.x, l = i.y;
          o._redraw(null, null, r, l);
        }
      }
    }
  }, this.onMouseUp = function(t) {
    if (t.nativeEvent.which === 1 && o) {
      var n = a.project.get();
      if (n) {
        var i = n.trees.getSelected();
        if (i) {
          var r = i.view.getLocalPoint(), l = r.x, c = r.y, d = i.blocks.getUnderPoint(l, c);
          if (n.history._beginBatch(), !d || d === o._inBlock || d.category === "root")
            e && (e._inConnection = o, o._outBlock = e), i.connections.remove(o);
          else {
            var s;
            d._inConnection && (s = d._inConnection, i.connections.remove(s)), (o._inBlock.category === "root" || o._inBlock.category === "decorator") && o._inBlock._outConnections.length > 1 && (s = o._inBlock._outConnections[0], i.connections.remove(s)), o._outBlock = d, d._inConnection = o;
            var u = [i.connections, i.connections._remove, [d]], f = [i.connections, i.connections.add, [o._inBlock, d]];
            n.history._add(new H(u, f)), a.trigger("blockconnected", d), o._redraw();
          }
          n.history._endBatch(), o = null;
        }
      }
    }
  }, a.config.allowConnect && (a._game.stage.on("stagemousedown", this.onMouseDown, this), a._game.stage.on("stagemousemove", this.onMouseMove, this), a._game.stage.on("stagemouseup", this.onMouseUp, this));
}
function un(a) {
  var o = !1, e = 0, t = 0;
  this.update = function() {
  }, this.onMouseDown = function(n) {
    if (!(n.nativeEvent.which !== 1 || n.nativeEvent.ctrlKey || o)) {
      var i = a.project.get();
      if (i) {
        var r = i.trees.getSelected();
        if (r) {
          var l = r.view.getLocalPoint(), c = l.x, d = l.y, s = r.blocks.getUnderPoint(c, d);
          if (s && s._isSelected && s._hitBody(c, d)) {
            o = !0, e = c, t = d;
            for (var u = 0; u < r._selectedBlocks.length; u++)
              s = r._selectedBlocks[u], s._isDragging = !0, s._dragOffsetX = c - s.x, s._dragOffsetY = d - s.y;
          }
        }
      }
    }
  }, this.onMouseMove = function() {
    if (o) {
      var n = a.project.get();
      if (n) {
        var i = n.trees.getSelected();
        if (i)
          for (var r = i.view.getLocalPoint(), l = r.x, c = r.y, d = 0; d < i._selectedBlocks.length; d++) {
            var s = i._selectedBlocks[d], u = l - s._dragOffsetX, f = c - s._dragOffsetY;
            s.x = u, s.y = f, s._snap(), s._inConnection && s._inConnection._redraw();
            for (var C = 0; C < s._outConnections.length; C++)
              s._outConnections[C]._redraw();
          }
      }
    }
  }, this.onMouseUp = function(n) {
    if (!(n.nativeEvent.which !== 1 || !o)) {
      var i = a.project.get();
      if (i) {
        var r = i.trees.getSelected();
        if (r) {
          o = !1;
          var l = r.view.getLocalPoint();
          l.x, l.y, i.history._beginBatch();
          for (var c = 0; c < r._selectedBlocks.length; c++) {
            var d = r._selectedBlocks[c];
            d._isDragging = !1;
            var s = [d, e - d._dragOffsetX, t - d._dragOffsetY], u = [d, d.x, d.y];
            if (s[1] === u[1] && s[2] === u[2]) break;
            i.history._add(new H([r.blocks, r.blocks._move, s], [r.blocks, r.blocks._move, u]));
          }
          i.history._endBatch();
        }
      }
    }
  }, a._game.stage.on("stagemousedown", this.onMouseDown, this), a._game.stage.on("stagemousemove", this.onMouseMove, this), a._game.stage.on("stagemouseup", this.onMouseUp, this);
}
function hn(a) {
  this.update = function(o) {
  };
}
function fn(a) {
  let o = !1, e = !1, t = !1, n = 0, i = 0;
  this.update = function(r) {
  }, this.onMouseDown = function(r) {
    let l = a.project.get();
    if (!l) return;
    let c = l.trees.getSelected();
    if (!c || r.nativeEvent.which !== 1) return;
    e = r.nativeEvent.ctrlKey, r.nativeEvent.shiftKey, t = r.nativeEvent.altKey;
    let d = c.view.getLocalPoint(), s = d.x, u = d.y, f = c.blocks.getUnderPoint(s, u);
    f && f._isSelected && e ? t ? c.selection.deselectSubtree(f) : c.selection.deselect(f) : f && !f._isSelected && f._hitBody(s, u) ? (e || c.selection.deselectAll(), t ? c.selection.selectSubtree(f) : c.selection.select(f)) : f && f._hitBody(s, u) ? t && c.selection.selectSubtree(f) : f || (o = !0, n = s, i = u, e || c.selection.deselectAll());
  }, this.onMouseMove = function(r) {
    if (!o) return;
    let l = a.project.get();
    if (!l) return;
    let c = l.trees.getSelected();
    if (!c) return;
    let d = c.view.getLocalPoint(), s = d.x, u = d.y;
    c._selectionBox.visible = !0, c._selectionBox._redraw(n, i, s, u);
  }, this.onMouseUp = function(r) {
    if (r.nativeEvent.which !== 1 || !o) return;
    let l = a.project.get();
    if (!l) return;
    let c = l.trees.getSelected();
    if (!c) return;
    let d = c.view.getLocalPoint(), s = d.x, u = d.y, f = Math.min(n, s), C = Math.min(i, u), w = Math.max(n, s), b = Math.max(i, u);
    c.blocks.each(function(p) {
      p._isContainedIn(f, C, w, b) && c.selection.select(p);
    }), c._selectionBox.visible = !1, o = !1;
  }, a._game.stage.on("stagemousedown", this.onMouseDown, this), a._game.stage.on("stagemousemove", this.onMouseMove, this), a._game.stage.on("stagemouseup", this.onMouseUp, this);
}
function _n(a) {
  this.update = function(o) {
    var e = a.project.get();
    if (e) {
      var t = e.trees.getSelected();
      t && (a._game.keyboard, tine.keys);
    }
  };
}
const pn = {
  // CAMERA
  zoom_initial: 1,
  zoom_min: 0.25,
  zoom_max: 2,
  zoom_step: 0.25,
  // EDITOR
  snap_x: 12,
  snap_y: 12,
  snap_offset_x: 0,
  snap_offset_y: 0,
  layout: "horizontal",
  // vertical
  max_history: 100,
  // COLORS
  background_color: "var(--alpha-bg-color)",
  selection_color: "#4BB2FD",
  block_border_color: "#6D6D6D",
  block_symbol_color: "#333333",
  anchor_background_color: "#EFEFEF",
  connection_color: "#6D6D6D",
  root_color: "#FFFFFF",
  decorator_color: "#FFFFFF",
  composite_color: "#FFFFFF",
  tree_color: "#FFFFFF",
  action_color: "#FFFFFF",
  condition_color: "#FFFFFF",
  // CONNECTION
  connection_width: 2,
  // ANCHOR
  anchor_border_width: 2,
  anchor_radius: 7,
  anchor_offset_x: 4,
  anchor_offset_y: 0,
  // BLOCK
  block_border_width: 2,
  block_root_width: 40,
  block_root_height: 40,
  block_tree_width: 160,
  block_tree_height: 40,
  block_composite_width: 40,
  block_composite_height: 40,
  block_decorator_width: 60,
  block_decorator_height: 60,
  block_action_width: 160,
  block_action_height: 40,
  block_condition_width: 160,
  block_condition_height: 40
}, vn = typeof createjs < "u" ? createjs.Container : class {
};
class ot extends vn {
  constructor(o) {
    super(), this.config = {
      allowConnect: !0,
      ...o
    }, this._project = null, this._game = null, this._settings = new Rt(), this._dirty = 0, this._systems = [], this.project = null, this.export = null, this.import = null, this.shortcuts = null, this.container = null, this._createGame();
  }
  _createGame() {
    var o = this;
    this._game = new tine.Game(this.config, {
      update: function() {
        o._update();
      }
    }), this._initialize();
  }
  getContainer() {
    const o = this.config;
    let e;
    return o.container instanceof HTMLElement ? e = o.container : typeof o.container == "string" ? e = document.getElementById(o.container) : e = document.body, e;
  }
  /**
   * Initializes DOM, DOM events, managers and display objects.
   */
  _initialize() {
    const o = this.getContainer(), e = () => {
      this._game.canvas.width = o.clientWidth, this._game.canvas.height = o.clientHeight;
    };
    window.onresize = e, e(), this._game.stage.addChild(this), this.project = new rn(this), this.export = new sn(this), this.import = new an(this), this.shortcuts = new ln(this), this._systems.push(new cn(this)), this._systems.push(new dn(this)), this._systems.push(new fn(this)), this._systems.push(new un(this)), this._systems.push(new hn()), this._systems.push(new _n(this)), this.applySettings("default");
  }
  /**
   * Called by creatine game.
   */
  _update() {
    var o = this._game.time.delta;
    this._systems.forEach(function(e) {
      e.update(o);
    });
  }
  trigger(o, e, t) {
    t = t || {};
    var n = new createjs.Event(o);
    n._target = e, n._data = t, this.dispatchEvent(n);
  }
  applySettings(o) {
    o === "default" && (o = pn, this._settings.clear()), o && this._settings.load(o);
    var e = this._game.canvas;
    e.style.backgroundColor = this._settings.get("background_color"), this.project._applySettings(this._settings), this.export._applySettings(this._settings), this.import._applySettings(this._settings), this.shortcuts._applySettings(this._settings);
  }
  preview(o) {
    var e = document.createElement("canvas"), t = this.project.get();
    if (t) {
      var n = t.nodes.get(o) || t.folders.get(o), i = t.trees.getSelected();
      if (n) {
        var r = new _e(n);
        r._applySettings(this._settings), r.x = r._width, r.y = r._height, e.setAttribute("width", r._width * i.scaleX * 2), e.setAttribute("height", r._height * i.scaleY * 2);
        var l = new createjs.Stage(e);
        return l.scaleX = i.scaleX, l.scaleY = i.scaleY, l.addChild(r), l.update(), e;
      }
    }
  }
  isDirty() {
    return this._dirty !== 0;
  }
  clearDirty() {
    this._dirty = 0;
  }
}
function re() {
  return {
    editor: Fe("editor")
  };
}
function gn() {
  const { editor: a } = re();
  return {
    handleNodeDrop: (n, i) => {
      n.data.parent = i.data.parent;
    },
    handleDragStart: (n) => {
      const i = n.node, r = n.event;
      if (i.type !== "folder") {
        let l = N(a).preview(i.name);
        if (navigator.userAgent.toLowerCase().indexOf("chrome") > -1) {
          const d = document.createElement("img");
          d.src = l.toDataURL();
          let s = (/* @__PURE__ */ new Date()).getTime();
          const u = s + 10;
          for (; s < u; )
            s = (/* @__PURE__ */ new Date()).getTime();
          l = d;
        }
        r.dataTransfer.setDragImage(l, l.width / 2, l.height / 2);
      }
      r.dataTransfer.setData("name", i.name), r.dataTransfer.setData("type", i.type);
    },
    nodeAllowDrop: (n, i, r) => {
      if (["prev", "next"].includes(r)) return !1;
      if (i.type === "folder") return !0;
      if (n.isDefault || i.isDefault)
        return !1;
    }
  };
}
function mn(a) {
  return a.option.type === "folder" ? Oe("i", { class: "c-icon-wenjianjia-fill" }) : null;
}
const it = Symbol("behaviorProvide");
function Se() {
  return Fe(it);
}
const yn = { class: "left-type-box" }, bn = { class: "header" }, Sn = { class: "header-title" }, wn = { class: "header-tool" }, Cn = /* @__PURE__ */ G({
  name: "LeftTypeBox",
  __name: "left-type-box",
  props: {
    title: {
      type: String,
      default: ""
    }
  },
  emits: ["folder"],
  setup(a, { emit: o }) {
    const e = o, t = (n) => {
      e("folder", n);
    };
    return (n, i) => {
      const r = T("c-link");
      return A(), Z("div", yn, [
        z("div", bn, [
          z("span", Sn, Ae(a.title), 1),
          z("span", wn, [
            ve(n.$slots, "tool", {}, void 0, !0),
            M(r, { onClick: t }, {
              default: k(() => [...i[0] || (i[0] = [
                J("Folder", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        z("div", null, [
          ve(n.$slots, "default", {}, void 0, !0)
        ])
      ]);
    };
  }
}), Mn = /* @__PURE__ */ ne(Cn, [["__scopeId", "data-v-f12e69ca"]]), kn = { class: "behavior-left" }, Dn = { class: "behavior-left__header" }, Rn = { class: "behavior-left__content" }, On = /* @__PURE__ */ G({
  name: "CBehaviorLeft",
  __name: "behavior-left",
  setup(a) {
    const { editor: o } = re(), { handleDragStart: e } = gn(), { setFolderShow: t, setNodeShow: n, refreshTree: i } = Se(), r = V([]), l = (p) => {
      const h = {};
      p.forEach((m) => {
        h[m.id] = m;
      });
      const g = {
        composite: {
          name: "composite",
          id: "composite",
          children: []
        },
        decorator: {
          name: "decorator",
          id: "decorator",
          children: []
        },
        action: {
          name: "action",
          id: "action",
          children: []
        },
        condition: {
          name: "condition",
          id: "condition",
          children: []
        }
      };
      return p.forEach((m) => {
        if (m.parent) {
          const S = h[m.parent];
          if (!S) {
            m.parent = "";
            return;
          }
          S.children || (S.children = []), S.children.push(m);
          return;
        }
        const v = m.category || "action";
        if (g[v] || (g[v] = { name: v, id: v, children: [] }), m.type === "folder") {
          g[v].children.unshift(m);
          return;
        }
        g[v].children.push(m);
      }), Object.values(g);
    }, c = Ue(() => l(bt(r.value)));
    function d(p) {
      let h = p.title || p.name;
      return h = h.replace(/(<\w+>)/g, () => "@"), h;
    }
    const s = () => {
      const p = [], h = N(o).project.get();
      h && (h.nodes.each(function(g) {
        ["tree", "root"].includes(g.category) || p.push({
          id: g.name,
          name: g.name,
          title: d(g),
          category: g.category,
          parent: g.parent,
          isDefault: g.isDefault
        });
      }), h.folders.each((g) => {
        g.category !== "tree" && p.push({
          id: g.name,
          name: g.title,
          title: g.title,
          category: g.category,
          parent: g.parent,
          type: "folder",
          index: p.length,
          isDefault: g.isDefault
        });
      }), r.value = p);
    }, u = () => {
      setTimeout(function() {
        s();
      }, 0);
    }, f = () => {
      const p = N(o);
      p.on("nodechanged", u), p.on("noderemoved", u), p.on("nodeadded", u), p.on("blockchanged", u), p.on("folderremoved", u), p.on("folderadded", u), p.on("folderchanged", u);
    };
    function C() {
      const p = N(o);
      p.off("nodechanged", u), p.off("noderemoved", u), p.off("nodeadded", u), p.off("blockchanged", u), p.off("folderremoved", u), p.off("folderadded", u), p.off("folderchanged", u);
    }
    Ie(() => {
      s(), f();
    }), he(() => {
      C();
    });
    const w = T("simLink"), b = (p) => {
      const h = p.option, g = Oe(
        w,
        {
          onClick() {
            if (h.type === "folder") {
              t({ type: h.type, name: h.id });
              return;
            }
            n({ type: h.type, name: h.id });
          }
        },
        () => "编辑"
      ), m = Oe(
        w,
        {
          onClick() {
            n({
              type: h.category,
              parent: h.id
            });
          }
        },
        () => "Node"
      );
      return h.type === "folder" ? [
        g,
        m,
        Oe(
          w,
          {
            onClick() {
              t({ type: h.category });
            }
          },
          () => "Folder"
        )
      ] : h.isDefault ? null : [g];
    };
    return (p, h) => {
      const g = T("c-link"), m = T("n-tree");
      return A(), Z("div", kn, [
        z("div", Dn, [
          h[5] || (h[5] = z("span", null, "编辑", -1)),
          z("span", null, [
            M(g, { onClick: K(i) }, {
              default: k(() => [...h[2] || (h[2] = [
                J("Refresh", -1)
              ])]),
              _: 1
            }, 8, ["onClick"]),
            M(g, {
              onClick: h[0] || (h[0] = (v) => K(n)({}))
            }, {
              default: k(() => [...h[3] || (h[3] = [
                J("Node", -1)
              ])]),
              _: 1
            }),
            M(g, {
              onClick: h[1] || (h[1] = (v) => K(t)({}))
            }, {
              default: k(() => [...h[4] || (h[4] = [
                J("Folder", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        z("div", Rn, [
          (A(!0), Z(ge, null, Te(c.value, (v) => (A(), Y(Mn, {
            key: v.id,
            title: v.name,
            onFolder: (S) => K(t)({ type: v.id })
          }, {
            default: k(() => [
              M(m, {
                data: v.children,
                "key-field": "id",
                "label-field": "title",
                "block-line": "",
                draggable: "",
                "selected-keys": [],
                onDragstart: K(e),
                "allow-drop": () => !1,
                "render-prefix": K(mn),
                "render-suffix": b
              }, null, 8, ["data", "onDragstart", "render-prefix"])
            ]),
            _: 2
          }, 1032, ["title", "onFolder"]))), 128))
        ])
      ]);
    };
  }
}), Bn = /* @__PURE__ */ ne(On, [["__scopeId", "data-v-9c896185"]]), Tn = { class: "behavior-property" }, xn = { class: "behavior-property__handle" }, En = /* @__PURE__ */ G({
  name: "BehaviorProperty",
  __name: "behavior-propert",
  props: {
    modelValue: { default: () => ({}) },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(a, { expose: o }) {
    let e = 0;
    const t = () => ++e, n = ie(a, "modelValue"), i = V([]), r = (u, f, C) => {
      i.value.push({ key: u, value: f, fixed: C, id: t() });
    }, l = () => {
      const u = n.value, f = [];
      for (const C in n.value)
        f.push({ key: C, value: u[C], fixed: !1, id: t() });
      i.value = f;
    };
    l();
    const c = (u) => {
      i.value.splice(u, 1), s();
    }, d = () => {
      const u = {};
      N(i).forEach((f) => {
        u[f.key] = f.value;
      }), n.value = u;
    }, s = () => {
      d();
    };
    return o({
      add: r,
      reset: l
    }), (u, f) => {
      const C = T("el-input"), w = T("el-col"), b = T("el-icon"), p = T("el-row");
      return A(), Z("div", Tn, [
        (A(!0), Z(ge, null, Te(i.value, (h, g) => (A(), Y(p, {
          key: h.id,
          gutter: 8,
          class: "behavior-property__row"
        }, {
          default: k(() => [
            M(w, { span: 9 }, {
              default: k(() => [
                M(C, {
                  modelValue: h.key,
                  "onUpdate:modelValue": (m) => h.key = m,
                  placeholder: "属性名",
                  onChange: s
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              _: 2
            }, 1024),
            M(w, { span: 9 }, {
              default: k(() => [
                M(C, {
                  modelValue: h.value,
                  "onUpdate:modelValue": (m) => h.value = m,
                  placeholder: "属性值",
                  onChange: s
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              _: 2
            }, 1024),
            M(w, { span: 6 }, {
              default: k(() => [
                z("span", xn, [
                  M(b, {
                    onClick: (m) => c(g)
                  }, {
                    default: k(() => [
                      M(K(wt))
                    ]),
                    _: 1
                  }, 8, ["onClick"])
                ])
              ]),
              _: 2
            }, 1024)
          ]),
          _: 2
        }, 1024))), 128))
      ]);
    };
  }
}), rt = /* @__PURE__ */ ne(En, [["__scopeId", "data-v-f8f79e91"]]), Nn = { class: "behavior-right" }, Pn = { key: 0 }, Fn = { class: "behavior-right__title" }, An = /* @__PURE__ */ G({
  name: "BehaviorRight",
  __name: "behavior-right",
  setup(a) {
    const { editor: o } = re(), e = be(null), t = V(null), n = V(), i = () => {
      var u;
      (u = n.value) == null || u.add("", "", !1);
    }, r = () => {
      var w;
      (w = n.value) == null || w.reset();
      const C = o.value.project.get().trees.getSelected().blocks.getSelected();
      if (C.length === 1) {
        const b = C[0];
        e.value = b;
        const p = Object.assign({}, b.properties);
        t.value = {
          title: b.title,
          description: b.description,
          properties: p
        };
        return;
      }
      t.value = null;
    }, l = () => {
      o.value.project.get().trees.getSelected().blocks.update(N(e), N(t));
    }, c = () => {
      setTimeout(() => {
        r();
      }, 0);
    }, d = () => {
      const u = o.value;
      u.on("blockselected", c), u.on("blockdeselected", c), u.on("blockremoved", c), u.on("treeselected", c), u.on("nodechanged", c);
    }, s = () => {
      const u = o.value;
      u.off("blockselected", c), u.off("blockdeselected", c), u.off("blockremoved", c), u.off("treeselected", c), u.off("nodechanged", c);
    };
    return Ie(() => {
      r(), d();
    }), he(() => {
      s();
    }), (u, f) => {
      const C = T("el-input"), w = T("c-icon");
      return A(), Z("div", Nn, [
        f[6] || (f[6] = z("div", null, "属性", -1)),
        t.value ? (A(), Z("div", Pn, [
          f[4] || (f[4] = z("div", { class: "behavior-right__title" }, "标题", -1)),
          z("div", null, [
            M(C, {
              modelValue: t.value.title,
              "onUpdate:modelValue": f[0] || (f[0] = (b) => t.value.title = b),
              onChange: l
            }, null, 8, ["modelValue"])
          ]),
          f[5] || (f[5] = z("div", { class: "behavior-right__title" }, "描述", -1)),
          z("div", null, [
            M(C, {
              type: "textarea",
              modelValue: t.value.description,
              "onUpdate:modelValue": f[1] || (f[1] = (b) => t.value.description = b),
              onChange: l
            }, null, 8, ["modelValue"])
          ]),
          z("div", Fn, [
            f[3] || (f[3] = z("span", null, "属性", -1)),
            M(w, {
              name: "jia",
              size: "middle",
              onClick: i
            })
          ]),
          M(rt, {
            modelValue: t.value.properties,
            "onUpdate:modelValue": f[2] || (f[2] = (b) => t.value.properties = b),
            ref_key: "behaviorPropertyRef",
            ref: n,
            onChange: l
          }, null, 8, ["modelValue"])
        ])) : ue("", !0)
      ]);
    };
  }
}), Un = /* @__PURE__ */ ne(An, [["__scopeId", "data-v-d572b73a"]]);
var st = { exports: {} };
(function(a) {
  (function(o, e, t) {
    if (!o)
      return;
    for (var n = {
      8: "backspace",
      9: "tab",
      13: "enter",
      16: "shift",
      17: "ctrl",
      18: "alt",
      20: "capslock",
      27: "esc",
      32: "space",
      33: "pageup",
      34: "pagedown",
      35: "end",
      36: "home",
      37: "left",
      38: "up",
      39: "right",
      40: "down",
      45: "ins",
      46: "del",
      91: "meta",
      93: "meta",
      224: "meta"
    }, i = {
      106: "*",
      107: "+",
      109: "-",
      110: ".",
      111: "/",
      186: ";",
      187: "=",
      188: ",",
      189: "-",
      190: ".",
      191: "/",
      192: "`",
      219: "[",
      220: "\\",
      221: "]",
      222: "'"
    }, r = {
      "~": "`",
      "!": "1",
      "@": "2",
      "#": "3",
      $: "4",
      "%": "5",
      "^": "6",
      "&": "7",
      "*": "8",
      "(": "9",
      ")": "0",
      _: "-",
      "+": "=",
      ":": ";",
      '"': "'",
      "<": ",",
      ">": ".",
      "?": "/",
      "|": "\\"
    }, l = {
      option: "alt",
      command: "meta",
      return: "enter",
      escape: "esc",
      plus: "+",
      mod: /Mac|iPod|iPhone|iPad/.test(navigator.platform) ? "meta" : "ctrl"
    }, c, d = 1; d < 20; ++d)
      n[111 + d] = "f" + d;
    for (d = 0; d <= 9; ++d)
      n[d + 96] = d.toString();
    function s(_, y, O) {
      if (_.addEventListener) {
        _.addEventListener(y, O, !1);
        return;
      }
      _.attachEvent("on" + y, O);
    }
    function u(_) {
      if (_.type == "keypress") {
        var y = String.fromCharCode(_.which);
        return _.shiftKey || (y = y.toLowerCase()), y;
      }
      return n[_.which] ? n[_.which] : i[_.which] ? i[_.which] : String.fromCharCode(_.which).toLowerCase();
    }
    function f(_, y) {
      return _.sort().join(",") === y.sort().join(",");
    }
    function C(_) {
      var y = [];
      return _.shiftKey && y.push("shift"), _.altKey && y.push("alt"), _.ctrlKey && y.push("ctrl"), _.metaKey && y.push("meta"), y;
    }
    function w(_) {
      if (_.preventDefault) {
        _.preventDefault();
        return;
      }
      _.returnValue = !1;
    }
    function b(_) {
      if (_.stopPropagation) {
        _.stopPropagation();
        return;
      }
      _.cancelBubble = !0;
    }
    function p(_) {
      return _ == "shift" || _ == "ctrl" || _ == "alt" || _ == "meta";
    }
    function h() {
      if (!c) {
        c = {};
        for (var _ in n)
          _ > 95 && _ < 112 || n.hasOwnProperty(_) && (c[n[_]] = _);
      }
      return c;
    }
    function g(_, y, O) {
      return O || (O = h()[_] ? "keydown" : "keypress"), O == "keypress" && y.length && (O = "keydown"), O;
    }
    function m(_) {
      return _ === "+" ? ["+"] : (_ = _.replace(/\+{2}/g, "+plus"), _.split("+"));
    }
    function v(_, y) {
      var O, F, Q, D = [];
      for (O = m(_), Q = 0; Q < O.length; ++Q)
        F = O[Q], l[F] && (F = l[F]), y && y != "keypress" && r[F] && (F = r[F], D.push("shift")), p(F) && D.push(F);
      return y = g(F, D, y), {
        key: F,
        modifiers: D,
        action: y
      };
    }
    function S(_, y) {
      return _ === null || _ === e ? !1 : _ === y ? !0 : S(_.parentNode, y);
    }
    function R(_) {
      var y = this;
      if (_ = _ || e, !(y instanceof R))
        return new R(_);
      y.target = _, y._callbacks = {}, y._directMap = {};
      var O = {}, F, Q = !1, D = !1, x = !1;
      function j(B) {
        B = B || {};
        var P = !1, I;
        for (I in O) {
          if (B[I]) {
            P = !0;
            continue;
          }
          O[I] = 0;
        }
        P || (x = !1);
      }
      function q(B, P, I, E, L, ee) {
        var U, W, ae = [], te = I.type;
        if (!y._callbacks[B])
          return [];
        for (te == "keyup" && p(B) && (P = [B]), U = 0; U < y._callbacks[B].length; ++U)
          if (W = y._callbacks[B][U], !(!E && W.seq && O[W.seq] != W.level) && te == W.action && (te == "keypress" && !I.metaKey && !I.ctrlKey || f(P, W.modifiers))) {
            var xe = !E && W.combo == L, Ee = E && W.seq == E && W.level == ee;
            (xe || Ee) && y._callbacks[B].splice(U, 1), ae.push(W);
          }
        return ae;
      }
      function oe(B, P, I, E) {
        y.stopCallback(P, P.target || P.srcElement, I, E) || B(P, I) === !1 && (w(P), b(P));
      }
      y._handleKey = function(B, P, I) {
        var E = q(B, P, I), L, ee = {}, U = 0, W = !1;
        for (L = 0; L < E.length; ++L)
          E[L].seq && (U = Math.max(U, E[L].level));
        for (L = 0; L < E.length; ++L) {
          if (E[L].seq) {
            if (E[L].level != U)
              continue;
            W = !0, ee[E[L].seq] = 1, oe(E[L].callback, I, E[L].combo, E[L].seq);
            continue;
          }
          W || oe(E[L].callback, I, E[L].combo);
        }
        var ae = I.type == "keypress" && D;
        I.type == x && !p(B) && !ae && j(ee), D = W && I.type == "keydown";
      };
      function se(B) {
        typeof B.which != "number" && (B.which = B.keyCode);
        var P = u(B);
        if (P) {
          if (B.type == "keyup" && Q === P) {
            Q = !1;
            return;
          }
          y.handleKey(P, C(B), B);
        }
      }
      function de() {
        clearTimeout(F), F = setTimeout(j, 1e3);
      }
      function we(B, P, I, E) {
        O[B] = 0;
        function L(te) {
          return function() {
            x = te, ++O[B], de();
          };
        }
        function ee(te) {
          oe(I, te, B), E !== "keyup" && (Q = u(te)), setTimeout(j, 10);
        }
        for (var U = 0; U < P.length; ++U) {
          var W = U + 1 === P.length, ae = W ? ee : L(E || v(P[U + 1]).action);
          ce(P[U], ae, E, B, U);
        }
      }
      function ce(B, P, I, E, L) {
        y._directMap[B + ":" + I] = P, B = B.replace(/\s+/g, " ");
        var ee = B.split(" "), U;
        if (ee.length > 1) {
          we(B, ee, P, I);
          return;
        }
        U = v(B, I), y._callbacks[U.key] = y._callbacks[U.key] || [], q(U.key, U.modifiers, { type: U.action }, E, B, L), y._callbacks[U.key][E ? "unshift" : "push"]({
          callback: P,
          modifiers: U.modifiers,
          action: U.action,
          seq: E,
          level: L,
          combo: B
        });
      }
      y._bindMultiple = function(B, P, I) {
        for (var E = 0; E < B.length; ++E)
          ce(B[E], P, I);
      }, s(_, "keypress", se), s(_, "keydown", se), s(_, "keyup", se);
    }
    R.prototype.bind = function(_, y, O) {
      var F = this;
      return _ = _ instanceof Array ? _ : [_], F._bindMultiple.call(F, _, y, O), F;
    }, R.prototype.unbind = function(_, y) {
      var O = this;
      return O.bind.call(O, _, function() {
      }, y);
    }, R.prototype.trigger = function(_, y) {
      var O = this;
      return O._directMap[_ + ":" + y] && O._directMap[_ + ":" + y]({}, _), O;
    }, R.prototype.reset = function() {
      var _ = this;
      return _._callbacks = {}, _._directMap = {}, _;
    }, R.prototype.stopCallback = function(_, y) {
      var O = this;
      if ((" " + y.className + " ").indexOf(" mousetrap ") > -1 || S(y, O.target))
        return !1;
      if ("composedPath" in _ && typeof _.composedPath == "function") {
        var F = _.composedPath()[0];
        F !== _.target && (y = F);
      }
      return y.tagName == "INPUT" || y.tagName == "SELECT" || y.tagName == "TEXTAREA" || y.isContentEditable;
    }, R.prototype.handleKey = function() {
      var _ = this;
      return _._handleKey.apply(_, arguments);
    }, R.addKeycodes = function(_) {
      for (var y in _)
        _.hasOwnProperty(y) && (n[y] = _[y]);
      c = null;
    }, R.init = function() {
      var _ = R(e);
      for (var y in _)
        y.charAt(0) !== "_" && (R[y] = /* @__PURE__ */ function(O) {
          return function() {
            return _[O].apply(_, arguments);
          };
        }(y));
    }, R.init(), o.Mousetrap = R, a.exports && (a.exports = R);
  })(typeof window < "u" ? window : null, typeof window < "u" ? document : null);
})(st);
var $ = st.exports;
const In = (a) => ({
  version: "0.3.0",
  scope: "tree",
  id: a,
  title: "A Behavior Tree",
  description: "",
  root: null,
  properties: {},
  nodes: {},
  display: {
    camera_x: 400,
    camera_y: 278,
    camera_z: 1,
    x: 0,
    y: 0
  }
}), jn = (a) => {
  const o = b3.createUUID();
  let e = [In(o)], t = [], n = [];
  return {
    version: "0.3.0",
    scope: "project",
    selectedTree: e[0].id,
    trees: e,
    custom_nodes: n,
    custom_folders: t
  };
};
function ze(a) {
  const o = () => N(a), e = () => o().project.get(), t = () => e().trees.getSelected(), n = (v) => {
    o().project.open(v ?? jn());
  }, i = (v) => {
    o().import.treeAsData(v);
  }, r = () => {
    o().export.projectToData();
  }, l = async (v) => {
    const R = await v[0].text(), _ = JSON.parse(R);
    N(a).import.projectAsData(_.data);
  }, c = () => {
    e().trees.add();
  }, d = () => {
    e().history.undo();
  }, s = () => {
    e().history.redo();
  }, u = () => {
    t().edit.copy();
  }, f = () => {
    t().edit.cut();
  }, C = () => {
    t().edit.paste();
  }, w = () => {
    t().edit.remove();
  };
  return {
    getTree: t,
    getProject: e,
    getEditor: o,
    loadTree: i,
    createProject: n,
    handleSaveProject: r,
    handleImportFile: l,
    bindKeyboardEvent: () => {
      $.bind("ctrl+z", d), $.bind("ctrl+shift+z", s), $.bind("ctrl+c", u), $.bind("ctrl+v", C), $.bind("ctrl+x", f), $.bind("del", w);
    },
    unbindKeyboardEvent: () => {
      $.unbind("ctrl+z"), $.unbind("ctrl+shift+z"), $.unbind("ctrl+c"), $.unbind("ctrl+v"), $.unbind("ctrl+x"), $.unbind("del");
    },
    handleNewTree: c,
    handleUndo: d,
    handleRedo: s,
    handleCopy: u,
    handleCut: f,
    handlePaste: C,
    handleDelete: w,
    handleDeleteAllConns: () => {
      t().edit.removeConnections();
    },
    handleDeleteAllInConns: () => {
      t().edit.removeInConnections();
    },
    handleDeleteAllOutConns: () => {
      t().edit.removeOutConnections();
    }
  };
}
function fe(a) {
  return Ve(a).trees.getSelected();
}
function Ve(a) {
  return a.project.get();
}
function Ln(a) {
  const o = () => Be(a.value), e = () => {
    fe(o()).organize.organize();
  }, t = () => {
    fe(o()).view.zoomIn();
  }, n = () => {
    fe(o()).view.zoomOut();
  };
  return {
    onAutoOrganize: e,
    handleZoomIn: t,
    handleZoomOut: n,
    bindViewMousetrap: () => {
      $.bind("ctrl+up", t), $.bind("ctrl+down", n), $.bind("a", e);
    },
    unbindViewMousetrap: () => {
      $.unbind("ctrl+up"), $.unbind("ctrl+down"), $.unbind("a");
    }
  };
}
function zn(a) {
  const o = () => N(a), e = () => {
    fe(o()).selection.selectAll();
  };
  function t() {
    fe(o()).selection.deselectAll();
  }
  function n() {
    fe(o()).selection.invertSelection();
  }
  return {
    onSelectAll: e,
    onDeselectAll: t,
    onInvertSelection: n,
    bindSelectMousetrap: () => {
      $.bind("ctrl+a", e), $.bind("ctrl+i", t);
    },
    unbindSelectMousetrap: () => {
      $.unbind("ctrl+a"), $.unbind("ctrl+i");
    }
  };
}
const Vn = { class: "c-dropdown__handle" }, $n = /* @__PURE__ */ G({
  name: "CDropdown",
  inheritAttrs: !1,
  __name: "dropdown",
  props: {
    options: { default: () => [] },
    trigger: { default: "click" }
  },
  emits: ["select"],
  setup(a, { emit: o }) {
    const e = a, t = o, n = (i) => {
      const r = e.options.find((l) => l.key === i);
      t("select", i, r || { key: i });
    };
    return (i, r) => {
      const l = T("el-dropdown-item"), c = T("el-dropdown-menu"), d = T("el-dropdown");
      return A(), Y(d, vt(i.$attrs, {
        trigger: a.trigger,
        onCommand: n
      }), {
        dropdown: k(() => [
          ve(i.$slots, "dropdown", {}, () => [
            M(c, null, {
              default: k(() => [
                (A(!0), Z(ge, null, Te(a.options, (s, u) => (A(), Z(ge, {
                  key: s.key ?? u
                }, [
                  s.type === "divider" ? (A(), Y(l, {
                    key: 0,
                    divided: "",
                    disabled: "",
                    class: "c-dropdown__divider"
                  })) : (A(), Y(l, {
                    key: 1,
                    command: s.key,
                    divided: s.divided,
                    disabled: s.disabled
                  }, {
                    default: k(() => [
                      J(Ae(s.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["command", "divided", "disabled"]))
                ], 64))), 128))
              ]),
              _: 1
            })
          ], !0)
        ]),
        default: k(() => [
          z("div", Vn, [
            ve(i.$slots, "default", {}, void 0, !0)
          ])
        ]),
        _: 3
      }, 16, ["trigger"]);
    };
  }
}), Kn = /* @__PURE__ */ ne($n, [["__scopeId", "data-v-87bf1319"]]), Re = je(Kn), Jn = { class: "behavior-header" }, Wn = /* @__PURE__ */ G({
  name: "BehaviorHeader",
  __name: "behavior-header",
  setup(a) {
    const { editor: o } = re(), e = ze(o);
    e.bindKeyboardEvent();
    const t = [
      {
        key: "handleUndo",
        label: "撤销 ctrl+z"
      },
      {
        key: "handleRedo",
        label: "回撤 ctrl+shift+z"
      },
      {
        divided: !0,
        key: "handleCopy",
        label: "复制 ctrl+c"
      },
      {
        key: "handleCut",
        label: "剪切 ctrl+x"
      },
      {
        key: "handlePaste",
        label: "粘贴 ctrl+v"
      },
      {
        key: "handleDelete",
        label: "删除 delete"
      },
      {
        key: "divider-1",
        type: "divider"
      },
      {
        key: "handleDeleteAllConns",
        label: "删除全部连线"
      },
      {
        key: "handleDeleteAllInConns",
        label: "删除全部输入连线"
      },
      {
        key: "handleDeleteAllOutConns",
        label: "删除全部输出联系"
      }
    ], n = [
      {
        key: "onAutoOrganize",
        label: "自动组织 a"
      },
      {
        key: "handleZoomIn",
        label: "放大 ctrl+up"
      },
      {
        key: "handleZoomOut",
        label: "缩小 ctrl+down"
      }
    ], i = [
      {
        key: "onSelectAll",
        label: "选中全部 ctrl+a"
      },
      {
        key: "onDeselectAll",
        label: "取消全部 ctrl+i"
      },
      {
        key: "onInvertSelection",
        label: "反选esc"
      }
    ], r = (b) => {
      if (typeof b != "string" || b === "handleImportFile") return;
      const p = e[b];
      typeof p == "function" && p();
    }, l = Ln(o);
    l.bindViewMousetrap(), he(() => {
      l.unbindViewMousetrap();
    });
    const c = (b) => {
      if (typeof b != "string") return;
      const p = l[b];
      typeof p == "function" && p();
    };
    he(() => {
      e.unbindKeyboardEvent();
    });
    const d = zn(o);
    d.bindSelectMousetrap(), he(() => d.unbindSelectMousetrap());
    const s = (b) => {
      if (typeof b != "string") return;
      const p = d[b];
      typeof p == "function" && p();
    }, { setExportDialogShow: u, setImportDialogShow: f } = Se(), C = [
      { key: "exportProjectJson", label: "导出 Project as Json" },
      { key: "exportTreeJson", label: "导出 Tree as Json" },
      { key: "exportNodeJson", label: "导出 Node as Json" },
      { key: "importProjectJson", label: "导入 Project as Json", divided: !0 },
      { key: "importTreeJson", label: "导入 Tree as Json" },
      { key: "importNodeJson", label: "导入 Node as Json" }
    ], w = (b) => {
      switch (b) {
        case "exportProjectJson":
          u("project");
          break;
        case "exportTreeJson":
          u("tree");
          break;
        case "exportNodeJson":
          u("node");
          break;
        case "importProjectJson":
          f("project");
          break;
        case "importTreeJson":
          f("tree");
          break;
        case "importNodeJson":
          f("node");
          break;
      }
    };
    return (b, p) => {
      const h = T("el-icon"), g = T("el-space");
      return A(), Z("div", Jn, [
        p[4] || (p[4] = z("span", null, "Behavior3 Editor", -1)),
        M(g, { alignment: "center" }, {
          default: k(() => [
            M(h, {
              size: 22,
              onClick: K(e).handleUndo
            }, {
              default: k(() => [
                M(K(Mt))
              ]),
              _: 1
            }, 8, ["onClick"]),
            M(h, {
              size: 22,
              onClick: K(e).handleRedo
            }, {
              default: k(() => [
                M(K(kt))
              ]),
              _: 1
            }, 8, ["onClick"]),
            M(K(Re), {
              options: C,
              trigger: "hover",
              onSelect: w
            }, {
              default: k(() => [...p[0] || (p[0] = [
                J("项目", -1)
              ])]),
              _: 1
            }),
            M(K(Re), {
              options: t,
              trigger: "hover",
              onSelect: r
            }, {
              default: k(() => [...p[1] || (p[1] = [
                J("编辑", -1)
              ])]),
              _: 1
            }),
            M(K(Re), {
              options: n,
              trigger: "hover",
              onSelect: c
            }, {
              default: k(() => [...p[2] || (p[2] = [
                J("视图", -1)
              ])]),
              _: 1
            }),
            M(K(Re), {
              options: i,
              trigger: "hover",
              onSelect: s
            }, {
              default: k(() => [...p[3] || (p[3] = [
                J("选择", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
}), Xn = /* @__PURE__ */ ne(Wn, [["__scopeId", "data-v-fe067544"]]), Yn = /* @__PURE__ */ G({
  name: "BehaviorExport",
  __name: "behavior-export",
  props: /* @__PURE__ */ me({
    type: {
      required: !0,
      type: String
    }
  }, {
    isShow: { default: !1 },
    isShowModifiers: {}
  }),
  emits: ["update:isShow"],
  setup(a) {
    const o = a, e = ie(a, "isShow"), t = V(""), { editor: n } = re(), i = V(!0);
    (() => {
      const f = N(n).export;
      if (o.type === "project") {
        t.value = f.projectToData();
        return;
      }
      if (o.type === "tree") {
        t.value = f.treeToData();
        return;
      }
      t.value = f.nodesToData();
    })();
    const l = Ue(() => {
      const f = N(t);
      return i.value ? JSON.stringify(f, null, 2) : JSON.stringify(f);
    }), { copy: c } = St({ legacy: !0 }), d = () => {
      c(l.value).then(() => {
        tt.success("复制成功");
      });
    }, s = () => {
      i.value = !i.value;
    }, u = () => {
      const f = new Blob([l.value], { type: "application/b3" }), C = URL.createObjectURL(f), w = document.createElement("a");
      w.href = C, w.download = `${o.type}.b3`, w.click(), URL.revokeObjectURL(C), w.remove();
    };
    return (f, C) => {
      const w = T("el-input"), b = T("el-button"), p = T("c-model");
      return A(), Y(p, {
        visible: "",
        title: "导出",
        width: "700px",
        height: "600px",
        onHandleClose: C[1] || (C[1] = (h) => e.value = !1)
      }, {
        footer: k(() => [
          M(b, { onClick: d }, {
            default: k(() => [...C[2] || (C[2] = [
              J("复制", -1)
            ])]),
            _: 1
          }),
          M(b, { onClick: s }, {
            default: k(() => [
              J(Ae(i.value ? "紧凑" : "美化"), 1)
            ]),
            _: 1
          }),
          M(b, {
            onClick: u,
            type: "primary"
          }, {
            default: k(() => [...C[3] || (C[3] = [
              J("保存", -1)
            ])]),
            _: 1
          })
        ]),
        default: k(() => [
          M(w, {
            type: "textarea",
            modelValue: l.value,
            "onUpdate:modelValue": C[0] || (C[0] = (h) => l.value = h),
            rows: 20
          }, null, 8, ["modelValue"])
        ]),
        _: 1
      });
    };
  }
});
function Hn(a, o) {
  try {
    return a ? JSON.parse(a) : o;
  } catch {
    return a;
  }
}
const Ge = {
  excel: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  pdf: "application/pdf",
  word: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  zip: "application/x-zip-compressed",
  txt: "txt",
  doc: "application/vnd.ms-word;charset=UTF-8"
};
function Gn(a, o = "", e = "pdf") {
  const t = new Blob([a], { type: Ge[e] || Ge.pdf });
  if ("download" in document.createElement("a")) {
    const n = document.createElement("a");
    n.href = window.URL.createObjectURL(t), n.download = o, n.click(), window.URL.revokeObjectURL(n.href), n.remove();
  }
}
const Zn = { class: "tree-table" }, Qn = /* @__PURE__ */ G({
  name: "BehaviorImport",
  __name: "behavior-import",
  props: /* @__PURE__ */ me({
    type: {
      required: !0,
      type: String
    }
  }, {
    isShow: { default: !1 },
    isShowModifiers: {}
  }),
  emits: ["update:isShow"],
  setup(a) {
    const o = a, e = ie(a, "isShow"), t = V(""), { editor: n } = re(), { addNode: i } = Se(), r = V(), l = (p) => {
      const m = p.target.files[0], v = new FileReader();
      v.onload = () => {
        const S = v.result, R = Hn(S);
        if (o.type === "tree" && (R == null ? void 0 : R.scope) === "project") {
          u.value = R.trees ?? [];
          return;
        }
        t.value = S;
      }, v.readAsText(m);
    }, c = () => {
      e.value = !1;
    }, d = () => {
      var p;
      (p = r.value) == null || p.click();
    }, s = (p) => {
      if (typeof p == "string")
        return;
      const h = N(n).import;
      if (Array.isArray(p)) {
        h.nodesAsData(p);
        return;
      }
      if (p.scope === "project") {
        const g = p, m = [...g.custom_nodes, ...g.custom_folders];
        m.forEach((v) => {
          i(v);
        }), h.nodesAsData(m);
      }
    }, u = V([]), f = V(""), C = Ue(() => u.value.filter((p) => p.title.includes(Be(f.value)))), w = (p) => {
      t.value = JSON.stringify(Be(p));
    }, b = () => {
      try {
        const p = JSON.parse(t.value), h = N(n).import;
        if (o.type === "project" && (h.projectAsData(p.data), c()), o.type === "tree") {
          h.treeAsData(p), c();
          return;
        }
        s(p), c();
      } catch {
        tt.error("导入失败，请检查数据格式");
      }
    };
    return (p, h) => {
      const g = T("el-input"), m = T("el-table-column"), v = T("el-table"), S = T("c-button"), R = T("el-dialog");
      return A(), Y(R, {
        class: "behavior-import-dialog",
        "model-value": "",
        title: "导入",
        width: "700px",
        onClose: c,
        draggable: ""
      }, {
        footer: k(() => [
          M(S, { onClick: d }, {
            default: k(() => [
              h[2] || (h[2] = J(" 加载本地文件 ", -1)),
              Ne(z("input", {
                ref_key: "fileInputRef",
                ref: r,
                type: "file",
                onChange: l,
                accept: ".b3"
              }, null, 544), [
                [Pe, !1]
              ])
            ]),
            _: 1
          }),
          M(S, { onClick: c }, {
            default: k(() => [...h[3] || (h[3] = [
              J("取消", -1)
            ])]),
            _: 1
          }),
          M(S, {
            onClick: b,
            type: "primary"
          }, {
            default: k(() => [...h[4] || (h[4] = [
              J("导入", -1)
            ])]),
            _: 1
          })
        ]),
        default: k(() => [
          Ne(M(g, {
            type: "textarea",
            modelValue: t.value,
            "onUpdate:modelValue": h[0] || (h[0] = (_) => t.value = _),
            rows: 18
          }, null, 8, ["modelValue"]), [
            [Pe, !u.value.length]
          ]),
          Ne(z("div", Zn, [
            M(g, {
              modelValue: f.value,
              "onUpdate:modelValue": h[1] || (h[1] = (_) => f.value = _),
              class: "search-key",
              clearable: ""
            }, null, 8, ["modelValue"]),
            M(v, {
              data: C.value,
              "show-header": !1,
              "highlight-current-row": "",
              height: "calc(100% - 32px)",
              onCurrentChange: w
            }, {
              default: k(() => [
                M(m, {
                  label: "tree Name",
                  prop: "title"
                })
              ]),
              _: 1
            }, 8, ["data"])
          ], 512), [
            [Pe, !!u.value.length]
          ])
        ]),
        _: 1
      });
    };
  }
}), qn = /* @__PURE__ */ ne(Qn, [["__scopeId", "data-v-c6f6d104"]]), at = /* @__PURE__ */ G({
  name: "BehaviorCategory",
  __name: "behavior-category",
  setup(a) {
    return (o, e) => {
      const t = T("el-option"), n = T("el-select");
      return A(), Y(n, Qe(qe(o.$attrs)), {
        default: k(() => [
          ve(o.$slots, "default"),
          M(t, {
            value: "composite",
            label: "Composite"
          }),
          M(t, {
            value: "decorator",
            label: "Decorator"
          }),
          M(t, {
            value: "action",
            label: "Action"
          }),
          M(t, {
            value: "condition",
            label: "Condition"
          })
        ]),
        _: 3
      }, 16);
    };
  }
}), lt = /* @__PURE__ */ G({
  name: "BehaviorFolderSelect",
  __name: "behavior-folder-select",
  props: {
    category: {
      type: String,
      required: !0
    }
  },
  setup(a) {
    const o = a, e = V([]), { editor: t } = re();
    return gt(() => o.category, () => {
      N(t).project.get().folders.each((r) => {
        o.category && r.category === o.category && e.value.push(r);
      });
    }, { immediate: !0 }), (i, r) => {
      const l = T("el-option"), c = T("el-select");
      return A(), Y(c, Qe(qe(i.$attrs)), {
        default: k(() => [
          (A(!0), Z(ge, null, Te(e.value, (d) => (A(), Y(l, {
            key: d.name,
            label: d.title,
            value: d.name
          }, null, 8, ["label", "value"]))), 128))
        ]),
        _: 1
      }, 16);
    };
  }
}), eo = { class: "behavior-dialog__form-label" }, to = /* @__PURE__ */ G({
  name: "CreateNode",
  __name: "create-node",
  props: {
    nodeData: { default: null },
    nodeDataModifiers: {},
    isShow: { default: !1 },
    isShowModifiers: {}
  },
  emits: ["update:nodeData", "update:isShow"],
  setup(a) {
    var b;
    const o = ie(a, "nodeData"), e = ie(a, "isShow"), t = V(), n = () => {
      var p;
      (p = t.value) == null || p.add("", "", !1);
    }, i = () => {
      e.value = !1;
    }, r = V(new ye()), l = be(), c = !!((b = o.value) != null && b.name), { editor: d } = re();
    (() => {
      var p, h, g;
      if (c) {
        const m = Ve(N(d)), v = ((p = N(o)) == null ? void 0 : p.name) ?? "", S = m.nodes.get(v);
        l.value = S, r.value = S == null ? void 0 : S.copy();
        return;
      }
      r.value.category = ((h = o.value) == null ? void 0 : h.type) || "condition", r.value.parent = ((g = o.value) == null ? void 0 : g.parent) || "";
    })();
    const { addNode: u } = Se(), f = Fe(Dt, We), C = () => {
      const p = N(d).project.get(), h = N(r);
      if (c) {
        p.nodes.update(N(l), h), o.value = null;
        return;
      }
      p.nodes.add(h), u(h), o.value = null, i();
    }, w = async () => {
      if (f === We) {
        console.warn("[Behavior] BEHAVIOR_CODE_GENERATE_API_KEY not provided. Skip code generation.");
        return;
      }
      const p = {
        packagePath: r.value.name,
        actionType: r.value.category
      };
      let h = "";
      for (const m in p)
        h += `${m}=${p[m]}&`;
      const g = await f(h.slice(0, -1));
      if (g.data) {
        const v = g.headers["content-disposition"].split("fileName=")[1].split("."), S = decodeURIComponent(v[0]), R = v[1];
        Gn(g.data, S, R);
      }
    };
    return (p, h) => {
      const g = T("el-input"), m = T("el-form-item"), v = T("el-icon"), S = T("el-form"), R = T("el-button"), _ = T("el-dialog");
      return A(), Y(_, {
        class: "behavior-dialog",
        "model-value": "",
        title: c ? "更新Node" : "新建Node",
        onClose: i,
        width: "600px",
        draggable: ""
      }, {
        footer: k(() => [
          M(R, { onClick: i }, {
            default: k(() => [...h[7] || (h[7] = [
              J("取消", -1)
            ])]),
            _: 1
          }),
          ["action", "condition"].includes(r.value.category) ? (A(), Y(R, {
            key: 0,
            style: { width: "140px" },
            onClick: w
          }, {
            default: k(() => [...h[8] || (h[8] = [
              J("生成代码框架", -1)
            ])]),
            _: 1
          })) : ue("", !0),
          M(R, {
            type: "primary",
            onClick: C
          }, {
            default: k(() => [...h[9] || (h[9] = [
              J("确定", -1)
            ])]),
            _: 1
          })
        ]),
        default: k(() => [
          M(S, {
            model: r.value,
            "label-position": "top"
          }, {
            default: k(() => [
              M(m, { label: "名称" }, {
                default: k(() => [
                  M(g, {
                    modelValue: r.value.name,
                    "onUpdate:modelValue": h[0] || (h[0] = (y) => r.value.name = y),
                    readonly: c
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              M(m, { label: "标题" }, {
                default: k(() => [
                  M(g, {
                    modelValue: r.value.title,
                    "onUpdate:modelValue": h[1] || (h[1] = (y) => r.value.title = y)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              M(m, { label: "类型" }, {
                default: k(() => {
                  var y;
                  return [
                    M(at, {
                      modelValue: r.value.category,
                      "onUpdate:modelValue": h[2] || (h[2] = (O) => r.value.category = O),
                      disabled: !!((y = o.value) != null && y.type)
                    }, null, 8, ["modelValue", "disabled"])
                  ];
                }),
                _: 1
              }),
              M(m, { label: "所属分类" }, {
                default: k(() => [
                  M(lt, {
                    category: r.value.category,
                    modelValue: r.value.parent,
                    "onUpdate:modelValue": h[3] || (h[3] = (y) => r.value.parent = y)
                  }, null, 8, ["category", "modelValue"])
                ]),
                _: 1
              }),
              M(m, { label: "描述" }, {
                default: k(() => [
                  M(g, {
                    type: "textarea",
                    rows: 5,
                    modelValue: r.value.description,
                    "onUpdate:modelValue": h[4] || (h[4] = (y) => r.value.description = y)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              M(m, { label: "属性" }, {
                label: k(() => [
                  z("div", eo, [
                    h[6] || (h[6] = z("span", null, "属性", -1)),
                    M(v, { onClick: n }, {
                      default: k(() => [
                        M(K(Ct))
                      ]),
                      _: 1
                    })
                  ])
                ]),
                default: k(() => [
                  M(rt, {
                    modelValue: r.value.properties,
                    "onUpdate:modelValue": h[5] || (h[5] = (y) => r.value.properties = y),
                    ref_key: "behaviorPropertyRef",
                    ref: t
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])
        ]),
        _: 1
      }, 8, ["title"]);
    };
  }
}), no = /* @__PURE__ */ ne(to, [["__scopeId", "data-v-67827c6e"]]), oo = {
  name: "CreateFolder"
}, io = /* @__PURE__ */ G({
  ...oo,
  name: "CreateFolder",
  props: {
    folderData: { default: null },
    folderDataModifiers: {},
    isShow: {
      default: !1
    },
    isShowModifiers: {}
  },
  emits: ["update:folderData", "update:isShow"],
  setup(a) {
    var C;
    const o = ie(a, "folderData"), e = be(), t = !!((C = o.value) != null && C.name), n = ie(a, "isShow"), i = V(), r = () => {
      n.value = !1;
    }, { editor: l } = re(), c = V(new pe());
    (() => {
      var w, b;
      if (t) {
        const p = Ve(N(l)), h = ((w = Be(o.value)) == null ? void 0 : w.name) ?? "", g = p.folders.get(h);
        e.value = g, c.value = g.copy();
        return;
      }
      c.value = new pe(), c.value.category = ((b = o.value) == null ? void 0 : b.type) ?? "";
    })();
    const { addNode: s } = Se(), u = () => {
      var w;
      (w = i.value) == null || w.validate((b) => {
        if (b) {
          const p = N(l).project.get(), h = N(c);
          p.folders.add(h), s(h), n.value = !1;
        }
      });
    }, f = {
      title: [{ required: !0, message: "title为必填项", trigger: "blur" }]
    };
    return (w, b) => {
      const p = T("el-input"), h = T("el-form-item"), g = T("el-form"), m = T("el-button"), v = T("el-dialog");
      return A(), Y(v, {
        class: "behavior-dialog",
        "model-value": "",
        title: t ? "更新Folder" : "新建Folder",
        width: "600px",
        onClose: r,
        draggable: ""
      }, {
        footer: k(() => [
          M(m, { onClick: r }, {
            default: k(() => [...b[5] || (b[5] = [
              J("取消", -1)
            ])]),
            _: 1
          }),
          M(m, {
            type: "primary",
            onClick: u
          }, {
            default: k(() => [...b[6] || (b[6] = [
              J("确定", -1)
            ])]),
            _: 1
          })
        ]),
        default: k(() => [
          M(g, {
            model: c.value,
            "label-position": "top",
            rules: f,
            ref_key: "folderFormRef",
            ref: i
          }, {
            default: k(() => [
              M(h, { label: "名称" }, {
                default: k(() => [
                  M(p, {
                    placeholder: "请输入Folder名称",
                    modelValue: c.value.name,
                    "onUpdate:modelValue": b[0] || (b[0] = (S) => c.value.name = S),
                    readonly: ""
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              M(h, {
                label: "标题",
                prop: "title"
              }, {
                default: k(() => [
                  M(p, {
                    modelValue: c.value.title,
                    "onUpdate:modelValue": b[1] || (b[1] = (S) => c.value.title = S),
                    placeholder: "请输入名称"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              M(h, { label: "类型" }, {
                default: k(() => {
                  var S;
                  return [
                    M(at, {
                      modelValue: c.value.category,
                      "onUpdate:modelValue": b[2] || (b[2] = (R) => c.value.category = R),
                      disabled: !!((S = o.value) != null && S.type)
                    }, null, 8, ["modelValue", "disabled"])
                  ];
                }),
                _: 1
              }),
              M(h, { label: "所属分类" }, {
                default: k(() => [
                  M(lt, {
                    modelValue: c.value.parent,
                    "onUpdate:modelValue": b[3] || (b[3] = (S) => c.value.parent = S),
                    category: c.value.category
                  }, null, 8, ["modelValue", "category"])
                ]),
                _: 1
              }),
              M(h, { label: "描述" }, {
                default: k(() => [
                  M(p, {
                    type: "textarea",
                    rows: 5,
                    modelValue: c.value.description,
                    "onUpdate:modelValue": b[4] || (b[4] = (S) => c.value.description = S)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])
        ]),
        _: 1
      }, 8, ["title"]);
    };
  }
});
function Ze() {
  const a = V({
    type: "project",
    name: "",
    parent: ""
  }), o = V(!1);
  return {
    updateData: a,
    show: o,
    setState: (t) => {
      a.value = t, o.value = !0;
    }
  };
}
const ro = { class: "behavior-container" }, so = /* @__PURE__ */ G({
  name: "CBehavior",
  __name: "behavior3-vue",
  props: /* @__PURE__ */ me({
    loadNodes: {
      type: Function,
      default: null
    },
    leftWidth: {
      type: String,
      default: "300px"
    },
    rightWidth: {
      type: String,
      default: "300px"
    }
  }, {
    modelValue: { default: "" },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ me(["add-node", "remove-node"], ["update:modelValue"]),
  setup(a, { emit: o }) {
    mt((D) => ({
      v4181553a: e.leftWidth,
      v310d0e26: e.rightWidth
    }));
    const e = a, t = o, n = V(), i = be();
    Ke("editor", i);
    const r = async (D) => {
      if (e.loadNodes) {
        const x = D.project.get();
        if ((await e.loadNodes()).forEach((q) => {
          if (q.scope === "folder") {
            x.folders.add(q);
            return;
          }
          x.nodes.add(q);
        }), N(d)) {
          const q = JSON.parse(N(d)), oe = N(D).import, se = x.trees.getSelected();
          oe.treeAsData(q), x.trees.remove(se);
        }
      }
    }, l = (D) => {
      t("add-node", D);
    }, c = (D) => {
      t("remove-node", D);
    }, d = ie(a, "modelValue"), s = () => {
      const D = N(i);
      if (!D) return;
      const j = D.export.treeToData();
      j.custom_nodes = [], j.custom_folders = [], d.value = JSON.stringify(j);
    }, u = (D) => {
      D.on("blockadded", s), D.on("blockchanged", s), D.on("blockconnected", s), D.on("blockremoved", s), D.on("connectionadded", s), D.on("folderremoved", s), D.on("noderemoved", s);
    }, f = () => {
      const D = N(i);
      D && (D.off("blockadded", s), D.off("blockchanged", s), D.off("blockconnected", s), D.off("blockremoved", s), D.off("connectionadded", s), D.off("folderremoved", s), D.off("noderemoved", s));
    }, { createProject: C } = ze(i), w = (D) => {
      D._game.canvas.addEventListener("drop", (x) => {
        x.preventDefault && x.preventDefault(), x.stopPropagation && x.stopPropagation();
        const j = x.dataTransfer;
        if (j.getData("type") === "folder") return;
        const oe = j.getData("name"), de = D._game.canvas.getBoundingClientRect(), ce = D.project.get().trees.getSelected(), B = ce.view.getLocalPoint(x.clientX - de.x, x.clientY - de.y);
        ce.blocks.add(oe, B.x, B.y), D._game.canvas.focus();
      }), D._game.canvas.setAttribute("b3-drop-node", "true");
    };
    et(() => {
      const D = new ot({ container: n.value, width: n.value.clientWidth, height: n.value.clientHeight, background_color: "var(--alpha-bg-color)" });
      i.value = D, C(), w(D), r(D), u(D);
    }), he(() => {
      f();
    });
    const b = V(!1), p = V("project"), h = (D) => {
      p.value = D, b.value = !0;
    }, g = V(!1), m = V("project"), v = (D) => {
      m.value = D, g.value = !0;
    }, { show: S, updateData: R, setState: _ } = Ze(), { show: y, updateData: O, setState: F } = Ze();
    return Ke(it, {
      setExportDialogShow: h,
      setImportDialogShow: v,
      setFolderShow: _,
      setNodeShow: F,
      addNode: l,
      removeNode: c,
      refreshTree: () => {
        const D = N(i);
        D && (r(D), D._update());
      }
    }), (D, x) => (A(), Z("div", {
      class: "behavior",
      onKeydown: x[7] || (x[7] = yt(Je(() => {
      }, ["ctrl", "prevent"]), ["a"]))
    }, [
      M(Xn, { class: "behavior__header" }),
      z("div", ro, [
        M(Bn),
        z("div", {
          ref_key: "behaviorBoxRef",
          ref: n,
          class: "behavior-content",
          onDragover: x[0] || (x[0] = Je(() => {
          }, ["prevent"]))
        }, null, 544),
        M(Un)
      ]),
      b.value ? (A(), Y(Yn, {
        key: 0,
        type: p.value,
        "is-show": b.value,
        "onUpdate:isShow": x[1] || (x[1] = (j) => b.value = j)
      }, null, 8, ["type", "is-show"])) : ue("", !0),
      g.value ? (A(), Y(qn, {
        key: 1,
        type: m.value,
        "is-show": g.value,
        "onUpdate:isShow": x[2] || (x[2] = (j) => g.value = j)
      }, null, 8, ["type", "is-show"])) : ue("", !0),
      K(S) ? (A(), Y(io, {
        key: 2,
        "is-show": K(S),
        "onUpdate:isShow": x[3] || (x[3] = (j) => Me(S) ? S.value = j : null),
        "folder-data": K(R),
        "onUpdate:folderData": x[4] || (x[4] = (j) => Me(R) ? R.value = j : null)
      }, null, 8, ["is-show", "folder-data"])) : ue("", !0),
      K(y) ? (A(), Y(no, {
        key: 3,
        "is-show": K(y),
        "onUpdate:isShow": x[5] || (x[5] = (j) => Me(y) ? y.value = j : null),
        "node-data": K(O),
        "onUpdate:nodeData": x[6] || (x[6] = (j) => Me(O) ? O.value = j : null)
      }, null, 8, ["is-show", "node-data"])) : ue("", !0)
    ], 32));
  }
}), ao = /* @__PURE__ */ ne(so, [["__scopeId", "data-v-0fe08d94"]]), lo = /* @__PURE__ */ G({
  name: "CBehaviorRead",
  __name: "behavior-read",
  props: /* @__PURE__ */ me({
    loadNodes: {
      type: Function,
      default: null
    }
  }, {
    modelValue: { default: null },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(a) {
    const o = a, e = V(), t = ie(a, "modelValue"), n = be(), { createProject: i } = ze(n), r = async (l) => {
      if (o.loadNodes) {
        const c = l.project.get();
        if ((await o.loadNodes()).forEach((s) => {
          if (s.scope === "folder") {
            c.folders.add(s);
            return;
          }
          c.nodes.add(s);
        }), N(t)) {
          const s = JSON.parse(N(t) ?? "{}"), u = N(l).import, f = c.trees.getSelected();
          u.treeAsData(s), c.trees.remove(f);
        }
      }
    };
    return et(() => {
      Ie(() => {
        const l = new ot({
          container: e.value
        });
        n.value = l, i(), r(l);
      });
    }), (l, c) => (A(), Z("div", {
      ref_key: "behaviorReadRef",
      ref: e,
      class: "behavior-read"
    }, null, 512));
  }
}), co = /* @__PURE__ */ ne(lo, [["__scopeId", "data-v-651252aa"]]), yo = je(ao), bo = je(co);
export {
  yo as CBehavior,
  bo as CBehaviorRead
};
