import { ref as o, resolveComponent as O, openBlock as x, createElementBlock as H, createVNode as e, withCtx as t, createElementVNode as J, normalizeClass as Qe, createBlock as W, createCommentVNode as le, watch as Z, createTextVNode as F, computed as be, onMounted as Ce, nextTick as Pe, Fragment as ee, toDisplayString as se, unref as de, renderList as we, getCurrentInstance as We, createSlots as Ze, shallowRef as Ne, defineComponent as Oe, normalizeStyle as Le } from "vue";
import Ve from "bpmn-js/lib/Modeler";
import "min-dash";
import { Modal as et, message as ge } from "ant-design-vue";
import { _ as Se, S as tt, v as Me, j as _e, w as at, x as Be, z as Ue, B as Te, D as $e, E as nt, Y as lt } from "./index-CtFd0_cY.js";
import "moment";
import st from "lodash.pick";
import { QuestionCircleTwoTone as he, UserOutlined as Ee, MenuOutlined as it, MinusCircleOutlined as rt, PlusCircleOutlined as ot } from "@ant-design/icons-vue";
import { g as ut } from "./formatter-T8xQd8lv.js";
import { _ as ke } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import "bpmn-js/dist/assets/bpmn-js.css";
import "bpmn-js/dist/assets/diagram-js.css";
import "bpmn-js/dist/assets/bpmn-font/css/bpmn.css";
import dt from "bpmn-js-token-simulation";
import { w as Re } from "./with-install-DHeMuzV3.js";
let pt = `
      <bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" id="sample-diagram" targetNamespace="http://bpmn.io/schema/bpmn" xsi:schemaLocation="http://www.omg.org/spec/BPMN/20100524/MODEL BPMN20.xsd">
        <bpmn2:process id="process{str}" name="流程{str}">
          <bpmn2:startEvent id="StartEvent_01ydzqe" name="开始" />
        </bpmn2:process>
        <bpmndi:BPMNDiagram id="BPMNDiagram_1">
          <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="process{str}">
            <bpmndi:BPMNShape id="StartEvent_01ydzqe_di" bpmnElement="StartEvent_01ydzqe">
              <dc:Bounds x="142" y="212" width="36" height="36" />
              <bpmndi:BPMNLabel>
                <dc:Bounds x="149" y="255" width="22" height="14" />
              </bpmndi:BPMNLabel>
            </bpmndi:BPMNShape>
          </bpmndi:BPMNPlane>
        </bpmndi:BPMNDiagram>
      </bpmn2:definitions>`;
const Ie = {
  initTemplate: function(U) {
    return pt.replace(/{str}/g, U);
  }
};
class Ge {
  constructor(q, u, s, h, S, _, C) {
    this.bpmnFactory = q, this.create = h, this.elementFactory = S, this.translate = C, u.autoPlace !== !1 && (this.autoPlace = _.get("autoPlace", !1)), s.registerProvider(this);
  }
  getContextPadEntries(q) {
    const {
      autoPlace: u,
      bpmnFactory: s,
      create: h,
      elementFactory: S,
      translate: _
    } = this;
    function C(N, p) {
      if (u) {
        const b = S.createShape({ type: "bpmn:UserTask" });
        u.append(p, b);
      } else
        A(N);
    }
    function A(N) {
      const p = S.createShape({ type: "bpmn:UserTask" });
      h.start(N, p, q);
    }
    return {
      "append.user-task": {
        group: "model",
        className: "bpmn-icon-user-task",
        title: _("Append") + " " + _("UserTask"),
        action: {
          click: C,
          dragstart: A
        }
      }
    };
  }
}
Ge.$inject = [
  "bpmnFactory",
  "config",
  "contextPad",
  "create",
  "elementFactory",
  "injector",
  "translate"
];
class je {
  constructor(q, u, s, h) {
    this.create = q, this.elementFactory = u, this.translate = h, s.registerProvider(this);
  }
  getPaletteEntries() {
    const {
      create: q,
      elementFactory: u,
      translate: s
    } = this;
    function h(_) {
      const C = u.createShape({ type: "bpmn:UserTask" });
      q.start(_, C);
    }
    function S(_) {
      const C = u.createShape({ type: "bpmn:CallActivity" });
      q.start(_, C);
    }
    return {
      "create.user-task": {
        group: "activity",
        className: "bpmn-icon-user-task",
        title: s("Create UserTask"),
        action: {
          dragstart: h,
          click: h
        }
      },
      "create.call-activity": {
        group: "activity",
        className: "bpmn-icon-call-activity",
        title: s("Create CallActivity"),
        action: {
          dragstart: S,
          click: S
        }
      }
    };
  }
}
je.$inject = [
  "create",
  "elementFactory",
  "palette",
  "translate"
];
const qe = {
  __init__: ["CustomContextPad", "customPalette"],
  CustomContextPad: ["type", Ge],
  customPalette: ["type", je]
}, Ae = {
  // Labels
  "Activate the global connect tool": "激活全局连接工具",
  Append: "追加",
  "Append {type}": "追加 {type}",
  "Append EndEvent": "追加 结束事件 ",
  "Append Task": "追加 任务",
  "Append Gateway": "追加 网关",
  "Append Intermediate/Boundary Event": "追加 中间/边界 事件",
  "Add Lane above": "在上面添加道",
  "Divide into two Lanes": "分割成两个道",
  "Divide into three Lanes": "分割成三个道",
  "Add Lane below": "在下面添加道",
  "Append compensation activity": "追加补偿活动",
  "Change type": "修改类型",
  "Connect using Association": "使用关联连接",
  "Connect using Sequence/MessageFlow or Association": "使用顺序/消息流或者关联连接",
  "Connect using DataInputAssociation": "使用数据输入关联连接",
  Remove: "移除",
  "Activate the hand tool": "激活抓手工具",
  "Activate the lasso tool": "激活套索工具",
  "Activate the create/remove space tool": "激活创建/删除空间工具",
  "Create expanded SubProcess": "创建扩展子过程",
  "Create IntermediateThrowEvent/BoundaryEvent": "创建中间抛出事件/边界事件",
  "Create Pool/Participant": "创建池/参与者",
  "Parallel Multi Instance": "并行多重事件",
  "Sequential Multi Instance": "时序多重事件",
  DataObjectReference: "数据对象参考",
  DataStoreReference: "数据存储参考",
  Loop: "循环",
  "Ad-hoc": "即席",
  "Create {type}": "创建 {type}",
  "Create Task": "创建任务",
  "Create StartEvent": "创建开始事件",
  "Create EndEvent": "创建结束事件",
  "Create Group": "创建组",
  Task: "任务",
  UserTask: "用户任务",
  "Send Task": "发送任务",
  "Receive Task": "接收任务",
  "User Task": "用户任务",
  "Manual Task": "手工任务",
  "Business Rule Task": "业务规则任务",
  "Service Task": "服务任务",
  "Script Task": "脚本任务",
  "Call Activity": "调用活动",
  "Sub Process (collapsed)": "子流程（折叠的）",
  "Sub Process (expanded)": "子流程（展开的）",
  "Start Event": "开始事件",
  StartEvent: "开始事件",
  "Intermediate Throw Event": "中间事件",
  "End Event": "结束事件",
  EndEvent: "结束事件",
  "Create Gateway": "创建网关",
  GateWay: "网关",
  "Create Intermediate/Boundary Event": "创建中间/边界事件",
  "Message Start Event": "消息开始事件",
  "Timer Start Event": "定时开始事件",
  "Conditional Start Event": "条件开始事件",
  "Signal Start Event": "信号开始事件",
  "Error Start Event": "错误开始事件",
  "Escalation Start Event": "升级开始事件",
  "Compensation Start Event": "补偿开始事件",
  "Message Start Event (non-interrupting)": "消息开始事件（非中断）",
  "Timer Start Event (non-interrupting)": "定时开始事件（非中断）",
  "Conditional Start Event (non-interrupting)": "条件开始事件（非中断）",
  "Signal Start Event (non-interrupting)": "信号开始事件（非中断）",
  "Escalation Start Event (non-interrupting)": "升级开始事件（非中断）",
  "Message Intermediate Catch Event": "消息中间捕获事件",
  "Message Intermediate Throw Event": "消息中间抛出事件",
  "Timer Intermediate Catch Event": "定时中间捕获事件",
  "Escalation Intermediate Throw Event": "升级中间抛出事件",
  "Conditional Intermediate Catch Event": "条件中间捕获事件",
  "Link Intermediate Catch Event": "链接中间捕获事件",
  "Link Intermediate Throw Event": "链接中间抛出事件",
  "Compensation Intermediate Throw Event": "补偿中间抛出事件",
  "Signal Intermediate Catch Event": "信号中间捕获事件",
  "Signal Intermediate Throw Event": "信号中间抛出事件",
  "Message End Event": "消息结束事件",
  "Escalation End Event": "定时结束事件",
  "Error End Event": "错误结束事件",
  "Cancel End Event": "取消结束事件",
  "Compensation End Event": "补偿结束事件",
  "Signal End Event": "信号结束事件",
  "Terminate End Event": "终止结束事件",
  "Message Boundary Event": "消息边界事件",
  "Message Boundary Event (non-interrupting)": "消息边界事件（非中断）",
  "Timer Boundary Event": "定时边界事件",
  "Timer Boundary Event (non-interrupting)": "定时边界事件（非中断）",
  "Escalation Boundary Event": "升级边界事件",
  "Escalation Boundary Event (non-interrupting)": "升级边界事件（非中断）",
  "Conditional Boundary Event": "条件边界事件",
  "Conditional Boundary Event (non-interrupting)": "条件边界事件（非中断）",
  "Error Boundary Event": "错误边界事件",
  "Cancel Boundary Event": "取消边界事件",
  "Signal Boundary Event": "信号边界事件",
  "Signal Boundary Event (non-interrupting)": "信号边界事件（非中断）",
  "Compensation Boundary Event": "补偿边界事件",
  "Exclusive Gateway": "互斥网关",
  "Parallel Gateway": "并行网关",
  "Inclusive Gateway": "相容网关",
  "Complex Gateway": "复杂网关",
  "Event based Gateway": "事件网关",
  Transaction: "转运",
  "Sub Process": "子流程",
  "Event Sub Process": "事件子流程",
  "Collapsed Pool": "折叠池",
  "Expanded Pool": "展开池",
  // Errors
  "no parent for {element} in {parent}": "在{parent}里，{element}没有父类",
  "no shape type specified": "没有指定的形状类型",
  "flow elements must be children of pools/participants": "流元素必须是池/参与者的子类",
  "out of bounds release": "out of bounds release",
  "more than {count} child lanes": "子道大于{count} ",
  "element required": "元素不能为空",
  "diagram not part of bpmn:Definitions": "流程图不符合bpmn规范",
  "no diagram to display": "没有可展示的流程图",
  "no process or collaboration to display": "没有可展示的流程/协作",
  "element {element} referenced by {referenced}#{property} not yet drawn": "由{referenced}#{property}引用的{element}元素仍未绘制",
  "already rendered {element}": "{element} 已被渲染",
  "failed to import {element}": "导入{element}失败",
  //属性面板的参数
  Id: "编号",
  Name: "名称",
  General: "常规",
  Details: "详情",
  "Message Name": "消息名称",
  Message: "消息",
  Initiator: "创建者",
  "Asynchronous Continuations": "持续异步",
  "Asynchronous Before": "异步前",
  "Asynchronous After": "异步后",
  "Job Configuration": "工作配置",
  Exclusive: "排除",
  "Job Priority": "工作优先级",
  "Retry Time Cycle": "重试时间周期",
  Documentation: "文档",
  "Element Documentation": "元素文档",
  "History Configuration": "历史配置",
  "History Time To Live": "历史的生存时间",
  Forms: "表单",
  "Form Key": "表单key",
  "Form Fields": "表单字段",
  "Business Key": "业务key",
  "Form Field": "表单字段",
  ID: "编号",
  Type: "类型",
  Label: "名称",
  "Default Value": "默认值",
  Validation: "校验",
  "Add Constraint": "添加约束",
  Config: "配置",
  Properties: "属性",
  "Add Property": "添加属性",
  Value: "值",
  Add: "添加",
  Values: "值",
  "Add Value": "添加值",
  Listeners: "监听器",
  "Execution Listener": "执行监听",
  "Event Type": "事件类型",
  "Listener Type": "监听器类型",
  "Java Class": "Java类",
  Expression: "表达式",
  "Must provide a value": "必须提供一个值",
  "Delegate Expression": "代理表达式",
  Script: "脚本",
  "Script Format": "脚本格式",
  "Script Type": "脚本类型",
  "Inline Script": "内联脚本",
  "External Script": "外部脚本",
  Resource: "资源",
  "Field Injection": "字段注入",
  Extensions: "扩展",
  "Input/Output": "输入/输出",
  "Input Parameters": "输入参数",
  "Output Parameters": "输出参数",
  Parameters: "参数",
  "Output Parameter": "输出参数",
  "Timer Definition Type": "定时器定义类型",
  "Timer Definition": "定时器定义",
  Date: "日期",
  Duration: "持续",
  Cycle: "循环",
  Signal: "信号",
  "Signal Name": "信号名称",
  Escalation: "升级",
  Error: "错误",
  "Link Name": "链接名称",
  Condition: "条件名称",
  "Variable Name": "变量名称",
  "Variable Event": "变量事件",
  "Specify more than one variable change event as a comma separated list.": "多个变量事件以逗号隔开",
  "Wait for Completion": "等待完成",
  "Activity Ref": "活动参考",
  "Version Tag": "版本标签",
  Executable: "可执行文件",
  "External Task Configuration": "扩展任务配置",
  "Task Priority": "任务优先级",
  External: "外部",
  Connector: "连接器",
  "Must configure Connector": "必须配置连接器",
  "Connector Id": "连接器编号",
  Implementation: "实现方式",
  "Field Injections": "字段注入",
  Fields: "字段",
  "Result Variable": "结果变量",
  Topic: "主题",
  "Configure Connector": "配置连接器",
  "Input Parameter": "输入参数",
  Assignee: "代理人",
  "Candidate Users": "候选用户",
  "Candidate Groups": "候选组(即岗位)",
  "Due Date": "到期时间",
  "Follow Up Date": "跟踪日期",
  Priority: "优先级",
  "The follow up date as an EL expression (e.g. ${someDate} or an ISO date (e.g. 2015-06-26T09:54:00)": "跟踪日期必须符合EL表达式，如： ${someDate} ,或者一个ISO标准日期，如：2015-06-26T09:54:00",
  "The due date as an EL expression (e.g. ${someDate} or an ISO date (e.g. 2015-06-26T09:54:00)": "跟踪日期必须符合EL表达式，如： ${someDate} ,或者一个ISO标准日期，如：2015-06-26T09:54:00",
  Variables: "变量",
  "Candidate Starter Configuration": "候选开始配置",
  "Task Listener": "任务监听器",
  "Candidate Starter Groups": "候选开始组",
  "Candidate Starter Users": "候选开始用户",
  "Tasklist Configuration": "任务列表配置",
  Startable: "启动",
  "Specify more than one group as a comma separated list.": "指定多个组,用逗号分隔",
  "Specify more than one user as a comma separated list.": "指定多个用户,用逗号分隔",
  "This maps to the process definition key.": "这会映射为流程定义的键",
  "CallActivity Type": "调用活动类型",
  "Condition Type": "条件类型",
  "Create UserTask": "创建用户任务",
  "Create CallActivity": "创建调用活动",
  "Called Element": "调用元素",
  "Create DataObjectReference": "创建数据对象引用",
  "Create DataStoreReference": "创建数据存储引用",
  "Multi Instance": "多实例",
  "Loop Cardinality": "实例数量",
  Collection: "任务参与人列表",
  "Element Variable": "元素变量",
  "Completion Condition": "完成条件",
  "Append CallActivity": "追加 调用活动",
  Binding: "绑定",
  "Tenant Id": "租户ID",
  "This maps to the task definition key.": "这会映射为任务定义的key",
  "Form field id must not be empty": "表单字段不能为空",
  "Form field id already used in form data.": "表单中已经存在该字段",
  "Must provide either loop cardinality or collection": "必须提供实例数量或者任务参与人列表",
  "Select UserTask": "选择一个已经配置的用户任务",
  "Element must have an unique id.": "元素必须要有一个唯一的id"
};
function ze(U, q) {
  return q = q || {}, U = Ae[U] || U, U.replace(/{([^}]+)}/g, function(u, s) {
    var h = q[s];
    return Ae[q[s]] != null && Ae[q[s]] != "undefined" && (h = Ae[q[s]]), h || "{" + s + "}";
  });
}
const mt = /* @__PURE__ */ Object.assign({ name: "BpmnHeader" }, {
  __name: "header",
  props: {
    processData: {
      type: Object
    },
    modeler: {
      type: Object
    },
    bpmnClose: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["save", "saveDraft", "restart", "handleExportSvg", "handleExportBpmn", "openBpmn", "fitViewport", "close"],
  setup(U, { expose: q, emit: u }) {
    const s = U, h = u, S = o(1), _ = o(!1), C = () => {
      let v;
      s.modeler.saveXML((r, L) => {
        r && console.error(r), v = L, h("save", v);
      }), s.modeler.saveSVG((r, L) => {
        r && console.error(r);
      });
    }, A = () => {
      let v = null, r = null;
      s.modeler.saveXML((L, T) => {
        L && console.error(L), v = T;
      }), s.modeler.saveSVG((L, T) => {
        L && console.error(L), r = T;
      }), h("saveDraft", { xmlStr: v, svgStr: r });
    }, N = () => {
      h("restart");
    }, p = () => {
      h("handleExportSvg");
    }, b = () => {
      h("handleExportBpmn");
    }, m = (v) => {
      h("openBpmn", v);
    }, y = () => {
      s.modeler.get("commandStack").undo(), _.value = s.modeler.get("commandStack").canRedo();
    }, R = () => {
      h("fitViewport");
    }, M = () => {
      _.value && (s.modeler.get("commandStack").redo(), _.value = s.modeler.get("commandStack").canRedo());
    }, K = (v) => {
      let r = v ? S.value + v <= 0.2 ? 0.2 : S.value + v : 1;
      s.modeler.get("canvas").zoom(r), S.value = r;
    }, P = () => {
      et.confirm({
        title: "确认要关闭吗？",
        okText: "是",
        okType: "primary",
        cancelText: "否",
        onOk() {
          h("close");
        }
      });
    };
    return q({ deploy: C }), (v, r) => {
      const L = O("a-button"), T = O("a-tooltip"), c = O("a-upload"), w = O("a-button-group");
      return x(), H("div", null, [
        e(w, null, {
          default: t(() => [
            e(T, {
              class: "item",
              effect: "dark",
              title: "保存",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "primary",
                  size: "default",
                  onClick: C
                }, {
                  default: t(() => [...r[2] || (r[2] = [
                    J("i", { class: "fa fa-save" }, " 保存", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "保存草稿",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "primary",
                  size: "default",
                  onClick: A
                }, {
                  default: t(() => [...r[3] || (r[3] = [
                    J("i", { class: "fa fa-save" }, " 保存草稿", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              effect: "dark",
              title: "打开流程文件",
              placement: "bottom"
            }, {
              default: t(() => [
                e(c, {
                  action: "",
                  showUploadList: !1,
                  "before-upload": m,
                  style: { display: "inline-block" }
                }, {
                  default: t(() => [
                    e(L, {
                      type: "primary",
                      size: "default"
                    }, {
                      default: t(() => [...r[4] || (r[4] = [
                        J("i", { class: "fa fa-folder-open" }, null, -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "创建新流程图",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "primary",
                  size: "default",
                  onClick: N
                }, {
                  default: t(() => [...r[5] || (r[5] = [
                    J("i", { class: "fa fa-plus-circle" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "下载流程图",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "primary",
                  size: "default",
                  onClick: p
                }, {
                  default: t(() => [...r[6] || (r[6] = [
                    J("i", { class: "fa fa-picture-o" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "下载流程文件",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "primary",
                  size: "default",
                  onClick: b
                }, {
                  default: t(() => [...r[7] || (r[7] = [
                    J("i", { class: "fa fa-download" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "撤销",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  size: "default",
                  onClick: y
                }, {
                  default: t(() => [...r[8] || (r[8] = [
                    J("i", { class: "fa fa-rotate-left" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "恢复",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  size: "default",
                  onClick: M
                }, {
                  default: t(() => [
                    J("i", {
                      class: Qe(["fa fa-rotate-right", _.value ? "" : "default-undo"])
                    }, null, 2)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "放大",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  size: "default",
                  onClick: r[0] || (r[0] = (a) => K(0.05))
                }, {
                  default: t(() => [...r[9] || (r[9] = [
                    J("i", { class: "fa fa-search-plus" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "缩小",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  size: "default",
                  onClick: r[1] || (r[1] = (a) => K(-0.05))
                }, {
                  default: t(() => [...r[10] || (r[10] = [
                    J("i", { class: "fa fa-search-minus" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(T, {
              class: "item",
              effect: "dark",
              title: "自适应屏幕",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  size: "default",
                  onClick: R
                }, {
                  default: t(() => [...r[11] || (r[11] = [
                    J("i", { class: "fa fa-hand-pointer-o" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }),
            U.bpmnClose ? (x(), W(T, {
              key: 0,
              class: "item",
              effect: "dark",
              title: "关闭",
              placement: "bottom"
            }, {
              default: t(() => [
                e(L, {
                  type: "danger",
                  size: "default",
                  onClick: P
                }, {
                  default: t(() => [...r[12] || (r[12] = [
                    J("i", { class: "fa fa-close" }, null, -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            })) : le("", !0)
          ]),
          _: 1
        })
      ]);
    };
  }
}), ct = {
  __name: "edit",
  props: {
    visible: {
      type: Boolean,
      required: !0
    },
    loading: {
      type: Boolean,
      default: () => !1
    },
    model: {
      type: Object,
      default: () => null
    },
    type: {
      type: Number
    }
  },
  emits: ["ok", "cancel"],
  setup(U, { expose: q, emit: u }) {
    const s = ["uuid", "event", "type", "className"], h = { uuid: "", event: "", type: "class", className: "" }, S = U, _ = {
      xs: {
        span: 24
      },
      sm: {
        span: 7
      }
    }, C = {
      xs: {
        span: 24
      },
      sm: {
        span: 13
      }
    }, A = o({ ...h }), p = {
      resetFields() {
        A.value = { ...h };
      },
      setFieldsValue(b) {
        A.value = { ...h, ...b };
      },
      getFieldDecorator() {
        return { rules: [] };
      },
      validateFields(b) {
        let m = null;
        A.value.className || (m = { className: [{ message: "请输入至少一个字符的名称！" }] }), b(m, { ...A.value });
      }
    };
    return Z(
      () => S.model,
      (b) => {
        b && (A.value = { ...h, ...st(b, s) });
      },
      { immediate: !0 }
    ), q({ form: p }), (b, m) => {
      const y = O("a-select-option"), R = O("a-select"), M = O("a-form-item"), K = O("a-input"), P = O("a-form"), v = O("a-spin");
      return x(), W(Se, {
        title: "新增编辑",
        width: 640,
        visible: U.visible,
        confirmLoading: U.loading,
        onOk: m[4] || (m[4] = () => {
          b.$emit("ok");
        }),
        onCancel: m[5] || (m[5] = () => {
          b.$emit("cancel");
        })
      }, {
        default: t(() => [
          e(v, { spinning: U.loading }, {
            default: t(() => [
              e(P, null, {
                default: t(() => [
                  e(M, {
                    label: "事件",
                    labelCol: _,
                    wrapperCol: C
                  }, {
                    default: t(() => [
                      U.type === 1 ? (x(), W(R, {
                        key: 0,
                        modelValue: A.value.event,
                        "onUpdate:modelValue": m[0] || (m[0] = (r) => A.value.event = r)
                      }, {
                        default: t(() => [
                          e(y, { value: "start" }, {
                            default: t(() => [...m[6] || (m[6] = [
                              F(" start ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "end" }, {
                            default: t(() => [...m[7] || (m[7] = [
                              F(" end ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "take" }, {
                            default: t(() => [...m[8] || (m[8] = [
                              F(" take ", -1)
                            ])]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])) : (x(), W(R, {
                        key: 1,
                        modelValue: A.value.event,
                        "onUpdate:modelValue": m[1] || (m[1] = (r) => A.value.event = r)
                      }, {
                        default: t(() => [
                          e(y, { value: "create" }, {
                            default: t(() => [...m[9] || (m[9] = [
                              F(" create ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "assignment" }, {
                            default: t(() => [...m[10] || (m[10] = [
                              F(" assignment ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "complete" }, {
                            default: t(() => [...m[11] || (m[11] = [
                              F(" complete ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "delete" }, {
                            default: t(() => [...m[12] || (m[12] = [
                              F(" delete ", -1)
                            ])]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"]))
                    ]),
                    _: 1
                  }),
                  e(M, {
                    label: "类型",
                    labelCol: _,
                    wrapperCol: C
                  }, {
                    default: t(() => [
                      e(R, {
                        modelValue: A.value.type,
                        "onUpdate:modelValue": m[2] || (m[2] = (r) => A.value.type = r)
                      }, {
                        default: t(() => [
                          e(y, { value: "class" }, {
                            default: t(() => [...m[13] || (m[13] = [
                              F(" 类 ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "expression" }, {
                            default: t(() => [...m[14] || (m[14] = [
                              F(" 表达式 ", -1)
                            ])]),
                            _: 1
                          }),
                          e(y, { value: "delegateExpression" }, {
                            default: t(() => [...m[15] || (m[15] = [
                              F(" 委托表达式 ", -1)
                            ])]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    _: 1
                  }),
                  e(M, {
                    label: "java类名",
                    labelCol: _,
                    wrapperCol: C
                  }, {
                    default: t(() => [
                      e(K, {
                        modelValue: A.value.className,
                        "onUpdate:modelValue": m[3] || (m[3] = (r) => A.value.className = r),
                        placeholder: "请输入至少一个字符的名称！"
                      }, null, 8, ["modelValue"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["spinning"])
        ]),
        _: 1
      }, 8, ["visible", "confirmLoading"]);
    };
  }
}, ft = {
  class: "toolbar flex justify-between flex-wrap",
  style: { width: "100%" }
}, vt = { class: "table-operator" }, yt = {
  class: "page-common-sub-box",
  style: { "padding-bottom": "45px" }
}, bt = { key: 1 }, gt = { key: 2 }, St = { key: 3 }, Ct = {
  key: 4,
  class: "editable-row-operations"
}, Et = { key: 0 }, wt = ["onClick"], kt = ["onClick"], xt = { key: 1 }, At = ["disabled", "onClick"], ht = ["onClick"], _t = /* @__PURE__ */ Object.assign({
  name: "TableList"
}, {
  __name: "executrParam",
  props: {
    visible: {
      type: Boolean
    },
    value: {
      type: Array
    }
  },
  emits: ["ok", "cancel"],
  setup(U, { expose: q, emit: u }) {
    const s = [
      {
        title: "类型",
        dataIndex: "type",
        scopedSlots: {
          customRender: "type"
        }
      },
      {
        title: "名称",
        dataIndex: "name",
        scopedSlots: {
          customRender: "name"
        }
      },
      {
        title: "值",
        dataIndex: "value",
        sorter: !0,
        needTotal: !0,
        scopedSlots: {
          customRender: "value"
        }
      },
      {
        title: "操作",
        dataIndex: "operation",
        align: "center",
        scopedSlots: {
          customRender: "operation"
        }
      }
    ], h = u, S = o({
      pageSize: 20,
      showSizeChanger: !0,
      showQuickJumper: !0,
      onShowSizeChange: (g, B) => v(g, B)
    });
    o(!1), o({});
    const _ = o([]), C = o([]), A = o([]), N = o(!1), p = o(""), b = o(0), m = o(null), y = o(""), R = be(() => ({
      selectedRowKeys: C.value,
      onChange: f
    })), M = be(() => ({ y: (b.value ? b.value : 500) - 40 - 40 }));
    Ce(() => {
      K();
    }), Pe(() => {
      var g;
      b.value = (g = document.getElementsByClassName("page-common-sub-box")[0]) == null ? void 0 : g.clientHeight;
    });
    const K = (g) => {
      _.value = g || [];
    }, P = (g, B, X) => {
      const d = { ...S.value };
      d.current = g.current, S.value = d, K({
        pageSize: g.pageSize,
        pageNo: g.current,
        sortField: X.field,
        sortOrder: X.order,
        ...B
      });
    }, v = (g, B) => {
      const X = { ...S.value };
      X.pageSize = B, S.value = X, K({
        pageSize: B,
        pageNo: g
      });
    }, r = (g, B, X) => {
      const d = [..._.value], V = d.filter((i, $) => B === $)[0];
      V && (V[X] = g, _.value = d);
    }, L = (g) => {
      _.value[g].editable = !0, p.value = g;
    }, T = (g) => {
      _.value[g].editable = !1, p.value = "", N.value = !1;
    }, c = (g) => {
      p.value = "", N.value ? (N.value = !1, _.value.splice(0, 1)) : _.value[g].editable = !1;
    }, w = (g) => g.uuid === y.value ? "bg-bray" : "", a = (g, B) => ({
      on: {
        click: () => {
          m.value = g, y.value = g.uuid, w(g);
        }
      }
    }), E = () => {
      const g = {
        type: "",
        name: "",
        value: "",
        editable: !0
      };
      N.value ? _.value[0] = g : (N.value = !0, _.value.splice(0, 0, g));
    }, G = () => {
      h("ok", _.value);
    }, D = (g, B) => {
      _.value.splice(B, 1);
    }, f = (g, B) => {
      C.value = g, A.value = B;
    };
    return q({
      fetch: K
    }), (g, B) => {
      const X = O("a-button"), d = O("a-select-option"), V = O("a-select"), i = O("a-input"), $ = O("a-divider"), k = O("a-table");
      return x(), W(Se, {
        title: "监听器参数配置",
        width: 800,
        visible: U.visible,
        onOk: G,
        onCancel: B[0] || (B[0] = () => {
          g.$emit("cancel");
        })
      }, {
        default: t(() => [
          J("div", ft, [
            J("div", vt, [
              e(X, {
                class: "cu-btn-primary",
                onClick: E
              }, {
                default: t(() => [...B[1] || (B[1] = [
                  F("新增", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          J("div", yt, [
            e(k, {
              ref: "table",
              size: "small",
              columns: s,
              "data-source": _.value,
              bordered: "",
              pagination: S.value,
              rowSelection: R.value,
              rowKey: (z, pe) => pe,
              showPagination: "auto",
              customRow: a,
              onChange: P,
              rowClassName: w,
              scroll: M.value
            }, {
              bodyCell: t(({ column: z, text: pe, record: ue, index: oe }) => [
                z.key === "serial" ? (x(), H(ee, { key: 0 }, [
                  F(se(oe + 1), 1)
                ], 64)) : z.key === "type" ? (x(), H("div", bt, [
                  ue.editable ? (x(), W(V, {
                    key: 0,
                    style: { width: "120px" },
                    value: pe,
                    onChange: (te) => r(te, oe, "type")
                  }, {
                    default: t(() => [
                      e(d, { value: "stringValue" }, {
                        default: t(() => [...B[2] || (B[2] = [
                          F(" 字符串 ", -1)
                        ])]),
                        _: 1
                      }),
                      e(d, { value: "expression" }, {
                        default: t(() => [...B[3] || (B[3] = [
                          F(" 表达式 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["value", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(pe), 1)
                  ], 64))
                ])) : z.key === "name" ? (x(), H("div", gt, [
                  ue.editable ? (x(), W(i, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: pe,
                    onChange: (te) => r(te.target.value, oe, "name")
                  }, null, 8, ["value", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(pe), 1)
                  ], 64))
                ])) : z.key === "value" ? (x(), H("div", St, [
                  ue.editable ? (x(), W(i, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: pe,
                    onChange: (te) => r(te.target.value, oe, "value")
                  }, null, 8, ["value", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(pe), 1)
                  ], 64))
                ])) : z.key === "operation" ? (x(), H("div", Ct, [
                  ue.editable ? (x(), H("span", Et, [
                    J("a", {
                      style: { "margin-right": "5px" },
                      onClick: () => T(oe)
                    }, "保存", 8, wt),
                    J("a", {
                      style: { "margin-right": "5px" },
                      onClick: () => c(oe)
                    }, "取消", 8, kt)
                  ])) : (x(), H("span", xt, [
                    J("a", {
                      style: { "margin-right": "5px" },
                      disabled: p.value !== "",
                      onClick: () => L(oe)
                    }, "编辑", 8, At),
                    e($, { type: "vertical" }),
                    J("a", {
                      onClick: () => D(ue, oe)
                    }, "删除", 8, ht)
                  ]))
                ])) : le("", !0)
              ]),
              _: 1
            }, 8, ["data-source", "pagination", "rowSelection", "rowKey", "scroll"])
          ])
        ]),
        _: 1
      }, 8, ["visible"]);
    };
  }
}), Tt = {
  class: "toolbar flex justify-between flex-wrap",
  style: { width: "100%" }
}, Pt = { class: "table-operator" }, Dt = {
  class: "page-common-sub-box",
  style: { "padding-bottom": "45px" }
}, Ft = ["onClick"], Nt = /* @__PURE__ */ Object.assign({ name: "education" }, {
  __name: "executePropertyPanel",
  props: {
    visible: {
      type: Boolean,
      required: !0
    },
    model: {
      type: Object,
      default: () => null
    },
    executionListener: {
      type: Array
    },
    taskListener: {
      type: Array
    },
    loading: {
      type: Boolean
    }
  },
  emits: ["cancel", "addExecute"],
  setup(U, { expose: q, emit: u }) {
    const s = U, h = u, S = [
      {
        title: "#",
        key: "serial",
        width: 50,
        align: "center"
      },
      {
        title: "事件",
        dataIndex: "event"
      },
      {
        title: "类型",
        dataIndex: "type"
      },
      {
        title: "java类名",
        dataIndex: "className"
      },
      {
        title: "参数",
        dataIndex: "graduationDate",
        scopedSlots: { customRender: "graduationDate" },
        sorter: !0
      },
      {
        title: "操作",
        dataIndex: "operation",
        align: "center",
        scopedSlots: {
          customRender: "operation"
        }
      }
    ], _ = o(!1), C = o(!1), A = o(null);
    o(!1), o({});
    const N = o([]), p = o([]);
    o(""), o(""), o({
      getPageSet: "/workflow/actDeModel/getPageSet",
      save: "/workflow/actDeModel/save",
      update: "/workflow/actDeModel/update",
      deleteBatch: "/workflow/actDeModel/deleteBatch"
    });
    const b = o([]), m = o(0), y = o(!1), R = o(null), M = o(""), K = o(0), P = o(null), v = o(null), r = o(null), L = be(() => ({
      selectedRowKeys: N.value,
      onChange: c
    })), T = be(() => ({ y: (K.value ? K.value : 500) - 40 - 40 })), c = ($, k) => {
      N.value = $, p.value = k;
    }, w = ($) => {
      var k;
      return $.uuid === ((k = M.value) == null ? void 0 : k.uuid) ? "bg-bray" : "";
    }, a = ($) => {
      m.value = $, m.value === 1 ? b.value = s.executionListener : b.value = s.taskListener;
    }, E = ($, k) => ({
      on: {
        click: () => {
          M.value = $;
        }
      }
    }), G = () => {
      _.value = !0, v.value.form.resetFields();
    }, D = () => {
      if (M.value)
        A.value = M.value, _.value = !0;
      else
        return ge.info("请选择需要操作的数据"), !0;
    }, f = ($, k) => {
      y.value = !0, R.value = k;
      let z = [];
      m.value === 1 ? z = s.executionListener[k] : z = s.taskListener[k], z.params || (z.params = []), r.value.fetch(z.params);
    }, g = () => {
      _.value = !1;
    }, B = ($, k) => {
      b.value.splice(k, 1);
    }, X = () => {
      _.value = !1;
      const $ = v.value.form;
      C.value = !0, $.validateFields((k, z) => {
        k ? C.value = !1 : (C.value = !1, b.value.push(z));
      });
    }, d = () => {
      h("addExecute", b.value, m.value);
    }, V = ($) => {
      y.value = !1;
      let k = [];
      m.value === 1 ? (k = s.executionListener[R.value], k.params = $, s.executionListener[R.value] = k) : (k = s.taskListener[R.value], k.params = $, s.taskListener[R.value] = k), R.value = null;
    }, i = () => {
      y.value = !1;
    };
    return Ce(() => {
      a();
    }), Pe(() => {
      var $;
      K.value = ($ = document.getElementsByClassName("page-common-sub-box")[0]) == null ? void 0 : $.clientHeight;
    }), q({
      getData: a
    }), ($, k) => {
      const z = O("a-button"), pe = O("a-table");
      return x(), W(Se, {
        title: "新增编辑",
        width: 1e3,
        visible: U.visible,
        confirmLoading: U.loading,
        onOk: d,
        onCancel: k[2] || (k[2] = () => {
          $.$emit("cancel");
        })
      }, {
        default: t(() => [
          J("div", Tt, [
            J("div", Pt, [
              e(z, {
                class: "cu-btn-success margin-right-sm",
                onClick: G
              }, {
                default: t(() => [...k[3] || (k[3] = [
                  F("新增", -1)
                ])]),
                _: 1
              }),
              e(z, {
                class: "cu-btn-primary margin-right-sm",
                onClick: k[0] || (k[0] = (ue) => D())
              }, {
                default: t(() => [...k[4] || (k[4] = [
                  F("编辑", -1)
                ])]),
                _: 1
              }),
              e(z, {
                class: "cu-btn-danger",
                onClick: k[1] || (k[1] = (ue) => B())
              }, {
                default: t(() => [...k[5] || (k[5] = [
                  F("删除", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          J("div", Dt, [
            e(pe, {
              bordered: "",
              ref_key: "table",
              ref: P,
              size: "small",
              columns: S,
              "data-source": b.value,
              rowSelection: L.value,
              pageSize: 10,
              rowKey: (ue, oe) => oe,
              showPagination: "auto",
              customRow: E,
              rowClassName: w,
              scroll: T.value
            }, {
              bodyCell: t(({ column: ue, record: oe, index: te }) => [
                ue.key === "serial" ? (x(), H(ee, { key: 0 }, [
                  F(se(te + 1), 1)
                ], 64)) : ue.key === "graduationDate" ? (x(), W(z, {
                  key: 1,
                  onClick: (me) => f(oe, te)
                }, {
                  default: t(() => [...k[6] || (k[6] = [
                    F("配置参数", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"])) : ue.key === "operation" ? (x(), H("a", {
                  key: 2,
                  onClick: (me) => B(oe, te)
                }, "删除", 8, Ft)) : le("", !0)
              ]),
              _: 1
            }, 8, ["data-source", "rowSelection", "rowKey", "scroll"])
          ]),
          e(ct, {
            ref_key: "createModal",
            ref: v,
            visible: _.value,
            type: m.value,
            loading: C.value,
            model: A.value,
            onCancel: g,
            onOk: X
          }, null, 8, ["visible", "type", "loading", "model"]),
          e(_t, {
            ref_key: "executrParamList",
            ref: r,
            visible: y.value,
            onCancel: i,
            onOk: V
          }, null, 8, ["visible"])
        ]),
        _: 1
      }, 8, ["visible", "confirmLoading"]);
    };
  }
}), Lt = { class: "page-common-sub-box" }, Bt = /* @__PURE__ */ Object.assign({ name: "TableList" }, {
  __name: "buttonModal",
  props: {
    visible: {
      type: Boolean
    },
    btnList: {
      type: Array
    }
  },
  emits: ["cancel", "change"],
  setup(U, { expose: q, emit: u }) {
    const s = U, h = u, S = [
      {
        title: "#",
        width: 50,
        align: "center",
        scopedSlots: { customRender: "serial" },
        fixed: "left"
      },
      {
        title: "名称",
        dataIndex: "buttonName",
        sorter: !0,
        align: "center"
      },
      {
        title: "标识",
        dataIndex: "buttonCode",
        sorter: !0,
        align: "center"
      },
      {
        title: "排序",
        dataIndex: "buttonSort",
        sorter: !0,
        align: "center"
      }
    ], _ = o(null);
    o(null);
    const C = o({}), A = (r) => {
      const L = Object.assign({}, r, C.value);
      return Me(
        "/workflow/flowButton/getPageSet",
        L
      ).then((T) => (b.value = T.rows, b.value.forEach((c) => {
        s.btnList.forEach((w) => {
          w.nodeButtonCode === c.buttonCode + "" && (p.value.push(c), N.value.push(c.uuid));
        });
      }), T));
    }, N = o([]), p = o([]);
    o(""), o("");
    const b = o(""), m = o(0), y = be(() => ({
      selectedRowKeys: N.value,
      onChange: v
    })), R = be(() => ({ y: (m.value ? m.value : 500) - 40 - 40 }));
    Z(
      () => s.visible,
      () => {
        let r = [], L = [];
        if (b.value.length === 0)
          return !0;
        b.value.forEach((T) => {
          s.btnList.forEach((c) => {
            c.nodeButtonCode === T.buttonCode && (r.push(T), L.push(T.uuid));
          });
        }), N.value = L, p.value = r;
      }
    );
    const M = (r) => {
    }, K = (r, L) => {
      p.value = [], p.value.push(r), N.value = L;
    }, P = () => {
      if (!p.value || p.value.length == 0)
        return ge.warning("请选择一条数据"), !0;
      h("cancel"), h("change", p.value);
    }, v = (r, L) => {
      r.value = r, L.value = L;
    };
    return q({ getBtnList: M }), (r, L) => (x(), W(Se, {
      title: "流程按钮",
      width: 640,
      visible: U.visible,
      onOk: P,
      onCancel: L[0] || (L[0] = () => {
        r.$emit("cancel");
      })
    }, {
      default: t(() => [
        J("div", Lt, [
          e(de(tt), {
            ref_key: "table",
            ref: _,
            columns: S,
            data: A,
            bordered: "",
            rowSelection: y.value,
            rowKey: "uuid",
            showPagination: "auto",
            onRowClick: K,
            scroll: R.value
          }, {
            serial: t(({ index: T }) => [
              F(se(T + 1), 1)
            ]),
            _: 1
          }, 8, ["rowSelection", "scroll"])
        ])
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Ut = {
  __name: "multiInstance",
  props: {
    visible: {
      type: Boolean
    },
    value: {
      type: Array
    },
    element: {
      type: Object,
      required: !0
    },
    modeler: {
      type: Object,
      required: !0
    }
    // formData: {
    //   type: Object,
    //   required: true
    // },
  },
  emits: ["close"],
  setup(U, { expose: q, emit: u }) {
    const s = U, h = u;
    o(!0);
    const S = o({}), _ = o({
      xs: {
        span: 24
      },
      sm: {
        span: 4
      }
    }), C = o({
      xs: {
        span: 24
      },
      sm: {
        span: 18
      }
    });
    Ce(() => {
      A();
    });
    const A = () => {
      var y, R;
      const m = JSON.parse(
        JSON.stringify(((y = s.element.businessObject) == null ? void 0 : y.loopCharacteristics) ?? {})
      );
      m.completionCondition = (R = m.completionCondition) == null ? void 0 : R.body, m.isSequential = m.isSequential ? m.isSequential : !1;
      for (const M in m)
        if (M.indexOf("flowable:") === 0) {
          const K = M.replace("flowable:", "");
          m[K] = m[M];
        } else
          m[M] = m[M];
      S.value = m;
    }, N = () => {
      if (S.value.isSequential != 2) {
        let m = s.element.businessObject.get(
          "loopCharacteristics"
        );
        if (m && delete s.element.businessObject.loopCharacteristics, m = s.modeler.get("moddle").create("bpmn:MultiInstanceLoopCharacteristics"), m.isSequential = S.value.isSequential, m.collection = S.value.collection, m.elementVariable = S.value.elementVariable, S.value.completionCondition) {
          const y = s.modeler.get("moddle").create("bpmn:Expression", {
            body: S.value.completionCondition
          });
          m.completionCondition = y;
        }
        b({
          loopCharacteristics: m
        });
      } else
        delete s.element.businessObject.loopCharacteristics, b({ businessObject: s.element.businessObject });
    }, p = () => {
      N(), h("close");
    }, b = (m) => {
      s.modeler.get("modeling").updateProperties(s.element, m);
    };
    return q({ getFormData: A }), (m, y) => {
      const R = O("a-alert"), M = O("a-tooltip"), K = O("a-input"), P = O("a-form-item"), v = O("a-radio"), r = O("a-radio-group"), L = O("a-form");
      return x(), H("div", null, [
        e(Se, {
          title: "多实例配置",
          width: 640,
          visible: U.visible,
          onOk: p,
          onCancel: y[4] || (y[4] = () => {
            m.$emit("close");
          })
        }, {
          default: t(() => [
            e(R, {
              type: "info",
              closable: !1,
              "show-icon": "",
              style: { "margin-bottom": "20px" }
            }, {
              description: t(() => [...y[5] || (y[5] = [
                F(" 按照BPMN2.0规范的要求，用于为每个实例创建执行的父执行，会提供下列变量:", -1),
                J("br", null, null, -1),
                F(" nrOfInstances：实例总数。", -1),
                J("br", null, null, -1),
                F(" nrOfActiveInstances：当前活动的（即未完成的），实例数量。对于顺序多实例，这个值总为1。", -1),
                J("br", null, null, -1),
                F(" nrOfCompletedInstances：已完成的实例数量。", -1),
                J("br", null, null, -1),
                F(" loopCounter：给定实例在for-each循环中的index。", -1),
                J("br", null, null, -1)
              ])]),
              _: 1
            }),
            e(L, null, {
              default: t(() => [
                e(P, {
                  labelCol: _.value,
                  wrapperCol: C.value
                }, {
                  label: t(() => [
                    y[6] || (y[6] = F(" 集合 ", -1)),
                    e(M, { title: "属性会作为表达式进行解析。如果表达式解析为字符串而不是一个集合，<br />不论是因为本身配置的就是静态字符串值，还是表达式计算结果为字符串，<br />这个字符串都会被当做变量名，并从流程变量中用于获取实际的集合。" }, {
                      default: t(() => [
                        e(de(he))
                      ]),
                      _: 1
                    })
                  ]),
                  default: t(() => [
                    e(K, {
                      modelValue: S.value.collection,
                      "onUpdate:modelValue": y[0] || (y[0] = (T) => S.value.collection = T)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["labelCol", "wrapperCol"]),
                e(P, {
                  labelCol: _.value,
                  wrapperCol: C.value
                }, {
                  label: t(() => [
                    y[7] || (y[7] = F(" 元素变量 ", -1)),
                    e(M, { title: "每创建一个用户任务前，先以该元素变量为label，集合中的一项为value，<br />创建（局部）流程变量，该局部流程变量被用于指派用户任务。<br />一般来说，该字符串应与指定人员变量相同。" }, {
                      default: t(() => [
                        e(de(he))
                      ]),
                      _: 1
                    })
                  ]),
                  default: t(() => [
                    e(K, {
                      modelValue: S.value.elementVariable,
                      "onUpdate:modelValue": y[1] || (y[1] = (T) => S.value.elementVariable = T)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["labelCol", "wrapperCol"]),
                e(P, {
                  label: "执行方式",
                  labelCol: _.value,
                  wrapperCol: C.value
                }, {
                  default: t(() => [
                    e(r, {
                      name: "radioGroup",
                      modelValue: S.value.isSequential,
                      "onUpdate:modelValue": y[2] || (y[2] = (T) => S.value.isSequential = T)
                    }, {
                      default: t(() => [
                        e(v, { value: !0 }, {
                          default: t(() => [...y[8] || (y[8] = [
                            F(" 串行 ", -1)
                          ])]),
                          _: 1
                        }),
                        e(v, { value: !1 }, {
                          default: t(() => [...y[9] || (y[9] = [
                            F(" 并行 ", -1)
                          ])]),
                          _: 1
                        }),
                        e(v, { value: 2 }, {
                          default: t(() => [...y[10] || (y[10] = [
                            F(" 无 ", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["labelCol", "wrapperCol"]),
                e(P, {
                  labelCol: _.value,
                  wrapperCol: C.value
                }, {
                  label: t(() => [
                    y[11] || (y[11] = F(" 完成条件 ", -1)),
                    e(M, { title: "多实例活动在所有实例都完成时结束，然而也可以指定一个表达式，在每个实例<br />结束时进行计算。当表达式计算为true时，将销毁所有剩余的实例，并结束多实例<br />活动，继续执行流程。例如 ${nrOfCompletedInstances/nrOfInstances >= 0.6 }，<br />表示当任务完成60%时，该节点就算完成" }, {
                      default: t(() => [
                        e(de(he))
                      ]),
                      _: 1
                    })
                  ]),
                  default: t(() => [
                    e(K, {
                      modelValue: S.value.completionCondition,
                      "onUpdate:modelValue": y[3] || (y[3] = (T) => S.value.completionCondition = T)
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["labelCol", "wrapperCol"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["visible"])
      ]);
    };
  }
}, It = { class: "tableForm-1249" }, Ot = {
  class: "toolbar flex justify-between flex-wrap",
  style: { width: "100%" }
}, Vt = { class: "table-operator" }, Mt = {
  class: "margin-left-sm",
  style: { height: "20px", overflow: "hidden" }
}, $t = {
  __name: "tableForm",
  props: {
    nodeElement: {
      type: Object,
      required: !0
    },
    modeler: {
      type: Object,
      required: !0
    },
    formData: {
      type: Object
      // required: true,
    },
    updateList: {
      type: Array
    }
  },
  setup(U) {
    const q = [
      {
        title: "表单名称",
        dataIndex: "tableDesc",
        key: "tableDesc"
      },
      {
        title: "表名",
        dataIndex: "tableName",
        key: "tableName"
      },
      {
        title: "备注",
        dataIndex: "remark",
        key: "remark"
      }
    ], u = U, s = o([]), h = o([]), S = o(!1), _ = o([]);
    o([]), o(!1), o(!1), o(!1);
    const C = o([]), A = o([]), N = o(null), p = be(() => ({
      selectedRowKeys: A.value,
      onChange: b
    }));
    Z(
      () => u.nodeElement,
      (T, c) => {
        var w;
        if (T.type == "bpmn:UserTask") {
          s.value = [];
          let a = [];
          u.modeler.get("modeling");
          const G = T.businessObject;
          let D = ((w = G == null ? void 0 : G.extensionElements) == null ? void 0 : w.get("values")) ?? [];
          D.length > 0 && D.forEach((f) => {
            f.$type === "flowable:FormProperty" && (f.isLook = JSON.parse(f.isLook), f.isEdit = JSON.parse(f.isEdit), delete f.modalKey, a.push(f));
          }), a.map((f) => {
            s.value.length == 0 ? (s.value.push({
              tableName: f.tableName,
              tableDesc: f.tableDesc,
              remark: f.tableForm,
              list: [f]
            }), C.value.push({
              allLook: !1,
              allEdit: !1,
              allDisabled: !1
            })) : s.value.some((B) => {
              if (B.tableName === f.tableName)
                return B.list.push(f), !0;
            }) || (a.push({
              tableName: f.tableName,
              tableDesc: f.tableDesc,
              remark: f.tableForm,
              list: [f]
            }), C.value.push({
              allLook: !1,
              allEdit: !1,
              allDisabled: !1
            }));
          }), s.value.forEach((f, g) => {
            P(f.list, g);
          });
        }
      },
      { deep: !0, immediate: !0 }
    );
    const b = (T, c) => {
      A.value = T;
    }, m = () => {
      S.value = !0;
    }, y = () => {
      A.value.length === 0 ? ge.warning("请选择需要删除的数据") : (A.value.forEach((T) => {
        for (var c = 0; c < s.value.length; c++)
          s.value[c].tableName == T && (s.value.splice(c, 1), c--);
      }), A.value = [], K(s.value));
    }, R = () => {
      S.value = !1;
    }, M = (T) => {
      s.value.push({
        tableName: T.tableName,
        tableDesc: T.tableDesc,
        remark: T.remark
      }), Me("/form/formFieldJson/getDetailByTableName", {
        tableName: T.tableName
      }).then((c) => {
        var w;
        h.value = [], _.value = JSON.parse(c.fieldJson), (w = _.value) == null || w.list.forEach((a, E) => {
          ut(a, h.value);
          let G = s.value.length - 1;
          C.value.push({
            allLook: !1,
            allEdit: !1,
            allDisabled: !1
          }), s.value[G].list = h.value, K(s.value);
        });
      }), S.value = !1;
    }, K = (T) => {
      let c = u.nodeElement.businessObject;
      N.value = c.extensionElements || u.modeler.get("moddle").create("bpmn:ExtensionElements", { values: [] });
      let w = N.value.get("values");
      for (var a = 0; a < w.length; a++)
        w[a].$type.indexOf("flowable:FormProperty") === 0 && (w.splice(a, 1), a--);
      T.forEach((E) => {
        E.list.forEach((G) => {
          let D = u.modeler.get("moddle").create("flowable:FormProperty");
          D.tableForm = E.remark, D.tableDesc = E.tableDesc, D.tableName = E.tableName, D.filed = G.filed, D.filedName = G.filedName, D.isEdit = G.isEdit, D.isLook = G.isLook, N.value.get("values").push(D), L({
            extensionElements: N.value
          });
        });
      });
    }, P = (T, c) => {
      const w = T.some((E) => E.isLook === !1), a = T.some((E) => E.isEdit === !1);
      w ? (C.value[c].allLook = !1, C.value[c].allDisabled = !1) : (C.value[c].allLook = !0, C.value[c].allDisabled = !0), a ? C.value[c].allEdit = !1 : C.value[c].allEdit = !0;
    }, v = (T, c, w) => {
      s.value[w].list.forEach((a) => {
        T && c === 0 && (a.isLook = !0, P(s.value[w].list, w)), T && c === 1 && (a.isEdit = !0), !T && c === 0 && (a.isLook = !1, a.isEdit = !1, P(s.value[w].list, w)), !T && c === 1 && (a.isEdit = !1);
      }), K(s.value);
    }, r = (T, c, w) => {
      c === 1 && T.isEdit && (T.isLook = !0);
      let a = s.value[w].list;
      K(s.value), P(a, w);
    }, L = (T) => {
      u.modeler.get("modeling").updateProperties(u.nodeElement, T);
    };
    return (T, c) => {
      const w = O("a-button"), a = O("a-checkbox"), E = O("a-tooltip"), G = O("a-list-item"), D = O("a-list"), f = O("a-card"), g = O("a-table");
      return x(), H("div", It, [
        J("div", Ot, [
          J("div", Vt, [
            e(w, {
              class: "cu-btn-success text-xxs",
              size: "small",
              onClick: m
            }, {
              default: t(() => [...c[0] || (c[0] = [
                F("新增", -1)
              ])]),
              _: 1
            }),
            e(w, {
              class: "cu-btn-danger text-xxs",
              size: "small",
              onClick: y
            }, {
              default: t(() => [...c[1] || (c[1] = [
                F("删除", -1)
              ])]),
              _: 1
            })
          ])
        ]),
        e(g, {
          columns: q,
          "data-source": s.value,
          rowKey: (B, X) => B.tableName,
          class: "components-table-demo-nested",
          size: "small",
          pagination: { hideOnSinglePage: !0 },
          rowSelection: p.value
        }, {
          expandedRowRender: t(({ record: B, index: X }) => [
            e(f, {
              class: "l-card",
              title: "批量全选",
              bordered: !1
            }, {
              extra: t(() => [
                e(a, {
                  modelValue: C.value[X].allLook,
                  "onUpdate:modelValue": (d) => C.value[X].allLook = d,
                  onChange: (d) => {
                    v(d.target.checked, 0, X);
                  }
                }, {
                  default: t(() => [...c[2] || (c[2] = [
                    F(" 可读 ", -1)
                  ])]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                e(a, {
                  modelValue: C.value[X].allEdit,
                  "onUpdate:modelValue": (d) => C.value[X].allEdit = d,
                  disabled: !C.value[X].allDisabled,
                  onChange: (d) => {
                    v(d.target.checked, 1, X);
                  }
                }, {
                  default: t(() => [...c[3] || (c[3] = [
                    F(" 可写 ", -1)
                  ])]),
                  _: 1
                }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
              ]),
              default: t(() => [
                e(D, {
                  class: "demo-loadmore-list",
                  "data-source": B.list,
                  rowKey: (d) => d.filed,
                  size: "small"
                }, {
                  renderItem: t(({ item: d }) => [
                    e(G, null, {
                      actions: t(() => [
                        e(a, {
                          modelValue: d.isLook,
                          "onUpdate:modelValue": (V) => d.isLook = V,
                          onChange: (V) => r(d, 0, X)
                        }, {
                          default: t(() => [...c[4] || (c[4] = [
                            F(" 可读 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                        e(a, {
                          modelValue: d.isEdit,
                          "onUpdate:modelValue": (V) => d.isEdit = V,
                          disabled: !d.isLook,
                          onChange: (V) => r(d, 1, X)
                        }, {
                          default: t(() => [...c[5] || (c[5] = [
                            F(" 可写 ", -1)
                          ])]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
                      ]),
                      default: t(() => [
                        J("div", Mt, [
                          e(E, {
                            title: d.filedName,
                            placement: "bottom"
                          }, {
                            default: t(() => [
                              e(de(_e), { length: 15 }, {
                                default: t(() => [
                                  F(se(d.filedName), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["title"])
                        ])
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["data-source", "rowKey"])
              ]),
              _: 2
            }, 1024)
          ]),
          _: 1
        }, 8, ["data-source", "rowKey", "rowSelection"]),
        e(at, {
          ref: "tableForm",
          visible: S.value,
          onCancel: R,
          onOk: M
        }, null, 8, ["visible"])
      ]);
    };
  }
}, Rt = /* @__PURE__ */ ke($t, [["__scopeId", "data-v-c902db95"]]), Gt = ["autoFormCreate"], jt = { key: 0 }, qt = ["onClick"], zt = { key: 1 }, Kt = ["onClick"], Jt = ["onClick"], Ht = { key: 1 }, Xt = ["onClick"], Yt = /* @__PURE__ */ Object.assign({ name: "UserForm" }, {
  __name: "conditions",
  props: {
    visible: {
      type: Boolean
    },
    value: {
      type: Array
    },
    element: {
      type: Object,
      required: !0
    },
    modeler: {
      type: Object,
      required: !0
    },
    formFieldLists: {
      type: Array
    },
    updateList: {
      type: Array
    }
    // formData: {
    //   type: Object,
    //   required: true
    // },
  },
  emits: ["ok", "close"],
  setup(U, { emit: q }) {
    const u = U, s = q;
    o(null);
    const h = [
      {
        title: "字段",
        dataIndex: "variable",
        key: "variable",
        width: "20%",
        scopedSlots: {
          customRender: "variable"
        }
      },
      {
        title: "条件",
        dataIndex: "conditionalOpt",
        key: "conditionalOpt",
        width: "20%",
        scopedSlots: {
          customRender: "conditionalOpt"
        }
      },
      {
        title: "字段",
        dataIndex: "conditionalVal",
        key: "conditionalVal",
        width: "20%",
        scopedSlots: {
          customRender: "conditionalVal"
        }
      },
      {
        title: "逻辑",
        dataIndex: "logic",
        key: "logic",
        width: "20%",
        scopedSlots: {
          customRender: "logic"
        }
      },
      {
        title: "操作",
        key: "operation",
        width: "20%",
        scopedSlots: {
          customRender: "operation"
        }
      }
    ], S = o([]), _ = o([]), C = o([
      { text: "等于", value: "==" },
      { text: "不等于", value: "!=" },
      { text: "小于", value: "<" },
      { text: "大于", value: ">" },
      { text: "大于等于", value: ">=" },
      { text: "小于等于", value: "<=" }
    ]), A = o([
      { text: "无", value: "" },
      { text: "并且", value: "&&" },
      { text: "或者", value: "||" }
    ]);
    Z(
      () => u.visible,
      (a) => {
        a && (p(), b());
      }
    ), Ce(() => {
      b();
    });
    const N = (a) => ({
      add: "添加",
      delete: "删除",
      save: "保存",
      cancel: "取消",
      edit: "编辑",
      deleteConfirm: "是否要删除此行？",
      newMember: "新增"
    })[a] || a, p = () => {
      const a = u.formFieldLists, E = u.updateList;
      let G = a.concat(E), D = [], f = [];
      D = G.reduce(function(g, B, X, d) {
        return f[B.filed] || (f[B.filed] = g.push(B)), g;
      }, []), _.value = D;
    }, b = () => {
      var E;
      let a = ((E = u.element.businessObject) == null ? void 0 : E.conditionExpression) ?? "";
      if (a) {
        let G = a.get("body");
        m(G);
      } else
        S.value = [];
    }, m = (a) => {
      let E = ["!", "=", ">", "<"], G = ["&", "|"];
      a = a.replace("$", "").replace("{", "").replace("}", "").replace(new RegExp('"', "g"), ""), S.value = [], D(a);
      function D(B) {
        let X = g(B, !0, !0, G);
        if (X == -1) {
          let d = f(B);
          d.variable && S.value.push(d);
          return;
        } else {
          let d = B.substring(X, X + 2), V = B.substring(0, X), i = f(V, d);
          S.value.push(i);
          let $ = B.substring(X + 2);
          D($);
        }
      }
      function f(B, X) {
        let d = {}, V = g(B, !0, !1, E), i = g(B, !1, !1, E), $ = B.substring(0, V).trim(), k = B.substring(i + 1, B.length).trim(), z = B.substring(V, i + 1).trim();
        return d.variable = $, d.conditionalOpt = z, d.conditionalVal = k, d.logic = X, d.editable = !1, d.key = Be(), d;
      }
      function g(B, X, d, V) {
        let i = -1, $ = B.length;
        if (X)
          for (let k = 0; k < $; k++) {
            let z = B.charAt(k);
            if (V.includes(z))
              if (d) {
                if (z == B.charAt(k + 1)) {
                  i = k;
                  break;
                }
              } else {
                i = k;
                break;
              }
          }
        else if (!X)
          for (let k = $ - 1; k >= 0; k--) {
            let z = B.charAt(k);
            if (V.includes(z))
              if (d) {
                if (z == B.charAt(k - 1)) {
                  i = k;
                  break;
                }
              } else {
                i = k;
                break;
              }
          }
        return i;
      }
    }, y = () => {
      S.value.push({
        key: Be(),
        scope: "",
        id: "",
        name: "",
        editable: !0,
        isNew: !0
      });
    }, R = (a) => {
      const E = S.value.filter((G) => G.key !== a);
      S.value = E;
    }, M = (a) => {
      let E = S.value.filter((G) => G.key === a)[0];
      E.editable = !1, E.isNew = !1;
    }, K = (a) => {
      let E = S.value.filter((G) => G.key === a)[0];
      E.editable = !E.editable;
    }, P = (a) => {
      let E = S.value.filter((G) => G.key === a)[0];
      E.editable = !1;
    }, v = (a, E, G) => {
      const D = [...S.value], f = D.filter((g) => E === g.key)[0];
      f && (f[G] = a, S.value = D);
    }, r = () => {
      var E;
      let a = "";
      if (c(S.value)) {
        S.value.forEach((f, g) => {
          f.logic ? a += f.variable + " " + f.conditionalOpt + " " + f.conditionalVal + f.logic : a += f.variable + " " + f.conditionalOpt + " " + f.conditionalVal;
        });
        let G = "";
        (E = S.value) != null && E.length && (G = "${" + a + "}");
        let D = u.modeler.get("moddle").create("bpmn:FormalExpression", {
          body: G
        });
        T({
          conditionExpression: D
        }), s("ok");
      } else
        return !1;
    }, L = () => {
      r();
    }, T = (a) => {
      u.modeler.get("modeling").updateProperties(u.element, a);
    }, c = (a) => {
      let E = !0;
      return a.forEach((G, D) => {
        if (D = D + 1, w(G.variable)) {
          console.error("第" + D + "个条件,变量不能为空"), ge.error("第" + D + "个条件,变量不能为空"), E = !1;
          return;
        } else if (w(G.conditionalOpt)) {
          console.error("第" + D + "个条件,变量不能为空"), ge.error("第" + D + "个条件,变量不能为空"), E = !1;
          return;
        } else if (w(G.conditionalVal)) {
          console.error("第" + D + "个条件,变量不能为空"), ge.error("第" + D + "个条件,变量不能为空"), E = !1;
          return;
        } else if (D < a.length) {
          if (w(G.logic)) {
            console.error(
              "配置多个条件时，须配置逻辑,第" + D + "个条件逻辑未配置"
            ), ge.error(
              "配置多个条件时，须配置逻辑,第" + D + "个条件逻辑未配置"
            ), E = !1;
            return;
          }
        } else if (D === a.length && !w(G.logic)) {
          console.error("最后一个条件应为无"), ge.error("逻辑配置错误,最后一个条件逻辑应为无！"), E = !1;
          return;
        }
      }), E;
    };
    function w(a) {
      return a === void 0 || a.length == 0;
    }
    return (a, E) => {
      const G = O("a-input"), D = O("a-select-option"), f = O("a-select"), g = O("a-divider"), B = O("a-popconfirm"), X = O("a-table"), d = O("a-button");
      return x(), W(Se, {
        title: "流转条件",
        width: 640,
        visible: U.visible,
        onOk: L,
        onCancel: E[0] || (E[0] = () => {
          a.$emit("close");
        })
      }, {
        default: t(() => [
          J("form", {
            autoFormCreate: (V) => this.form = V
          }, [
            e(X, {
              columns: h,
              dataSource: S.value,
              pagination: !1
            }, {
              bodyCell: t(({ column: V, text: i, record: $ }) => [
                V.key === "conditionalVal" ? (x(), H(ee, { key: 0 }, [
                  $.editable ? (x(), W(G, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: i,
                    placeholder: V.title,
                    onChange: (k) => v(k.target.value, $.key, "conditionalVal")
                  }, null, 8, ["value", "placeholder", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(i), 1)
                  ], 64))
                ], 64)) : V.key === "variable" ? (x(), H(ee, { key: 1 }, [
                  $.editable ? (x(), W(f, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: i,
                    placeholder: V.title,
                    onChange: (k) => v(k, $.key, "variable")
                  }, {
                    default: t(() => [
                      (x(!0), H(ee, null, we(_.value, (k, z) => (x(), W(D, {
                        value: k.filed,
                        key: z
                      }, {
                        default: t(() => [
                          F(se(k.filedName), 1)
                        ]),
                        _: 2
                      }, 1032, ["value"]))), 128))
                    ]),
                    _: 1
                  }, 8, ["value", "placeholder", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(i), 1)
                  ], 64))
                ], 64)) : V.key === "conditionalOpt" ? (x(), H(ee, { key: 2 }, [
                  $.editable ? (x(), W(f, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: i,
                    placeholder: V.title,
                    onChange: (k) => v(k, $.key, "conditionalOpt")
                  }, {
                    default: t(() => [
                      (x(!0), H(ee, null, we(C.value, (k, z) => (x(), W(D, {
                        value: k.value,
                        key: z
                      }, {
                        default: t(() => [
                          F(se(k.text), 1)
                        ]),
                        _: 2
                      }, 1032, ["value"]))), 128))
                    ]),
                    _: 2
                  }, 1032, ["value", "placeholder", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(i), 1)
                  ], 64))
                ], 64)) : V.key === "logic" ? (x(), H(ee, { key: 3 }, [
                  $.editable ? (x(), W(f, {
                    key: 0,
                    style: { margin: "-5px 0" },
                    value: i,
                    placeholder: V.title,
                    onChange: (k) => v(k, $.key, "logic")
                  }, {
                    default: t(() => [
                      (x(!0), H(ee, null, we(A.value, (k, z) => (x(), W(D, {
                        value: k.value,
                        key: z
                      }, {
                        default: t(() => [
                          F(se(k.text), 1)
                        ]),
                        _: 2
                      }, 1032, ["value"]))), 128))
                    ]),
                    _: 2
                  }, 1032, ["value", "placeholder", "onChange"])) : (x(), H(ee, { key: 1 }, [
                    F(se(i), 1)
                  ], 64))
                ], 64)) : V.key === "operation" ? (x(), H(ee, { key: 4 }, [
                  $.editable ? (x(), H(ee, { key: 0 }, [
                    $.isNew ? (x(), H("span", jt, [
                      J("a", {
                        onClick: (k) => M($.key)
                      }, se(N("add")), 9, qt),
                      e(g, { type: "vertical" }),
                      e(B, {
                        title: N("deleteConfirm"),
                        onConfirm: (k) => R($.key)
                      }, {
                        default: t(() => [
                          J("a", null, se(N("delete")), 1)
                        ]),
                        _: 1
                      }, 8, ["title", "onConfirm"])
                    ])) : (x(), H("span", zt, [
                      J("a", {
                        onClick: (k) => M($.key)
                      }, se(N("save")), 9, Kt),
                      e(g, { type: "vertical" }),
                      J("a", {
                        onClick: (k) => P($.key)
                      }, se(N("cancel")), 9, Jt)
                    ]))
                  ], 64)) : (x(), H("span", Ht, [
                    J("a", {
                      onClick: (k) => K($.key)
                    }, se(N("edit")), 9, Xt),
                    e(g, { type: "vertical" }),
                    e(B, {
                      title: N("deleteConfirm"),
                      onConfirm: (k) => R($.key)
                    }, {
                      default: t(() => [
                        J("a", null, se(N("delete")), 1)
                      ]),
                      _: 1
                    }, 8, ["title", "onConfirm"])
                  ]))
                ], 64)) : le("", !0)
              ]),
              _: 1
            }, 8, ["dataSource"]),
            e(d, {
              style: { width: "100%", "margin-top": "16px", "margin-bottom": "8px" },
              type: "dashed",
              onClick: y
            }, {
              default: t(() => [
                F(se(N("newMember")), 1)
              ]),
              _: 1
            })
          ], 8, Gt)
        ]),
        _: 1
      }, 8, ["visible"]);
    };
  }
}), Qt = { class: "page-common-sub-box" }, Wt = { class: "page-common-sub-box" }, Zt = ["onClick"], ea = /* @__PURE__ */ Object.assign({ name: "TableList" }, {
  __name: "externalForm",
  props: {
    visible: {
      type: Boolean,
      required: !0
    },
    loading: {
      type: Boolean,
      default: () => !1
    },
    model: {
      type: Object,
      default: () => null
    }
  },
  emits: ["ok", "update:visible"],
  setup(U, { emit: q }) {
    const u = q, s = [
      {
        title: "表单",
        dataIndex: "name"
      }
    ], h = [
      {
        title: "页面路径",
        width: 100,
        dataIndex: "nodeFormPath"
      },
      {
        title: "保存接口地址",
        width: 100,
        dataIndex: "nodeFormSavePath"
      },
      {
        title: "更新接口地址",
        width: 100,
        dataIndex: "nodeFormUpdatePath"
      },
      {
        title: "详情接口地址",
        width: 100,
        dataIndex: "nodeFormEditPath"
      },
      {
        title: "操作",
        dataIndex: "action",
        align: "center",
        width: 100,
        scopedSlots: {
          customRender: "action"
        }
      }
    ], S = o({}), _ = o({}), C = {
      masterList: "/workflow/actForm/getPageSet",
      subList: "/workflow/actFormConfigure/getPageSet"
    }, A = o(!1), N = o(0), p = o(null), b = o(null), m = be(() => ({ y: (N.value ? N.value : 500) - 40 - 40 }));
    Ce(() => {
      Pe(() => {
        var P;
        N.value = (P = document.getElementsByClassName("page-common-sub-box")[0]) == null ? void 0 : P.clientHeight;
      });
    });
    const y = () => {
      const P = b.value.selectedRows;
      u("ok", P);
    }, R = (P, v, r) => {
      b.value.selectedRows = [], b.value.selectedRows.push(P), b.value.selectedRowKeys = [], b.value.selectedRowKeys.push(r);
    }, M = (P, v) => {
      if (b.value) {
        for (const r in v)
          _.value[r] = P[v[r]];
        b.value.rows = null, b.value.refresh();
      }
    }, K = (P) => {
      A.value = !0;
    };
    return (P, v) => {
      const r = O("a-card"), L = O("a-col"), T = O("a-empty"), c = O("a-row");
      return x(), W(Se, {
        title: "外置表单",
        width: 1200,
        visible: U.visible,
        confirmLoading: U.loading,
        onOk: y,
        onCancel: v[3] || (v[3] = () => {
          P.$emit("update:visible", !1);
        })
      }, {
        default: t(() => [
          e(c, { gutter: 10 }, {
            default: t(() => [
              e(L, {
                md: 8,
                sm: 24
              }, {
                default: t(() => [
                  e(r, { bordered: !1 }, {
                    default: t(() => [
                      J("div", Qt, [
                        e(Ue, {
                          ref_key: "masterList",
                          ref: p,
                          type: "master",
                          columns: s,
                          url: C,
                          bordered: "",
                          showTotal: !1,
                          queryParam: S.value,
                          rowKey: "uuid",
                          pagination: { showQuickJumper: !1 },
                          showPagination: "auto",
                          onRowClick: v[0] || (v[0] = (w) => {
                            M(w, { puuid: "uuid" });
                          })
                        }, null, 8, ["queryParam"])
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              e(L, {
                md: 16,
                sm: 24
              }, {
                default: t(() => [
                  e(r, { bordered: !1 }, {
                    default: t(() => [
                      J("div", Wt, [
                        e(Ue, {
                          ref_key: "subList",
                          ref: b,
                          type: "sub",
                          url: C,
                          columns: h,
                          bordered: "",
                          scroll: m.value,
                          queryParam: _.value,
                          rowKey: "uuid",
                          showPagination: "auto",
                          rowSelectionType: "radio",
                          onRowClick: R
                        }, {
                          action: t(({ record: w }) => [
                            J("a", {
                              onClick: (a) => K()
                            }, "预览", 8, Zt)
                          ]),
                          _: 1
                        }, 8, ["scroll", "queryParam"])
                      ])
                    ]),
                    _: 1
                  }),
                  e(Se, {
                    title: "表单预览",
                    width: 850,
                    visible: A.value,
                    onOk: v[1] || (v[1] = () => {
                      A.value = !1;
                    }),
                    onCancel: v[2] || (v[2] = () => {
                      A.value = !1;
                    })
                  }, {
                    default: t(() => [
                      e(T, { description: "预览页面未配置" })
                    ]),
                    _: 1
                  }, 8, ["visible"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["visible", "confirmLoading"]);
    };
  }
}), ta = { class: "margin-top-sm" }, aa = {
  key: 0,
  class: "select-item"
}, na = { class: "select-line-icon option-drag" }, la = ["onClick"], sa = { style: { "margin-left": "20px" } }, ia = /* @__PURE__ */ Object.assign({ name: "NodePropertyPanel" }, {
  __name: "NodePropertyPanel",
  props: {
    modeler: {
      type: Object,
      required: !0
    },
    nodeElement: {
      type: Object,
      required: !0
    },
    formData: {
      type: Object,
      required: !0
    },
    formDesinType: {
      type: String
    },
    formFieldLists: {
      type: Array
    },
    updateList: {
      type: Array
    }
  },
  emits: ["setFormBtnData", "modifyFormData"],
  setup(U, { emit: q }) {
    const u = U, s = q, h = o(!1), S = o(!1), _ = o(!1);
    o(!1);
    const C = o({
      xs: {
        span: 24
      },
      sm: {
        span: 6
      }
    }), A = o({
      xs: {
        span: 24
      },
      sm: {
        span: 17
      }
    }), N = o(!1), p = o(!1), b = o(0), m = o(null), y = o([]), R = o(!1);
    o([]);
    const M = o([]), K = o([]), P = o(!1), v = o(null);
    o([]), o(!1), o("");
    const r = o(!1);
    o([]);
    const L = o(""), T = o(""), c = o(""), w = o(""), a = o({}), E = o(null), G = o(null);
    We();
    function D(n) {
      var j;
      const l = (j = u.nodeElement) == null ? void 0 : j.businessObject;
      !l || !Object.keys(n).some((re) => l[re] !== n[re]) || u.modeler.get("modeling").updateProperties(u.nodeElement, n);
    }
    function f(n) {
      D({
        name: n
      });
    }
    Z(
      () => u.formData,
      (n) => {
        a.value = { ...n };
      },
      { immediate: !0, deep: !0 }
    ), Z(
      () => u.nodeElement,
      (n, l) => {
        var re, ve, ae;
        M.value = [], K.value = [], u.modeler.get("modeling");
        const j = n.businessObject;
        L.value = j == null ? void 0 : j.formDesignUrl, T.value = j == null ? void 0 : j.formDesignDetailUrl, c.value = j == null ? void 0 : j.nodeFormUpdatePathUrl, w.value = j == null ? void 0 : j.nodeFormSavePathUrl, (n.type == "bpmn:UserTask" || n.type == "bpmn:EndEvent") && (y.value = j.btnGroup ? JSON.parse(j.btnGroup) : []), u.nodeElement.type == "bpmn:StartEvent" && f("开始"), u.nodeElement.type == "bpmn:EndEvent" && f("结束"), (re = n.businessObject) != null && re.extensionElements && (M.value = ((ve = n.businessObject.extensionElements) == null ? void 0 : ve.values.filter((Q) => Q.$type === "flowable:ExecutionListener").map((Q) => {
          var ce;
          let ne;
          return "class" in Q && (ne = "class"), "expression" in Q && (ne = "expression"), "delegateExpression" in Q && (ne = "delegateExpression"), {
            event: Q.event,
            type: ne,
            className: Q[ne],
            params: ((ce = Q.fields) == null ? void 0 : ce.map((fe) => {
              let ye;
              return "stringValue" in fe && (ye = "stringValue"), "expression" in fe && (ye = "expression"), {
                name: fe.name,
                type: ye,
                value: fe[ye],
                editable: !1
              };
            })) ?? []
          };
        })) ?? [], K.value = ((ae = j.extensionElements) == null ? void 0 : ae.values.filter((Q) => Q.$type === "flowable:TaskListener").map((Q) => {
          var ce;
          let ne;
          return "class" in Q && (ne = "class"), "expression" in Q && (ne = "expression"), "delegateExpression" in Q && (ne = "delegateExpression"), {
            event: Q.event,
            type: ne,
            className: Q[ne],
            params: ((ce = Q.fields) == null ? void 0 : ce.map((fe) => {
              let ye;
              return "stringValue" in fe && (ye = "stringValue"), "expression" in fe && (ye = "expression"), {
                name: fe.name,
                type: ye,
                value: fe[ye],
                editable: !1
              };
            })) ?? []
          };
        })) ?? []);
      },
      { deep: !0, immediate: !0 }
    ), Z(
      () => u.formData.async,
      (n) => {
        n === "" && (n = null), D({ "flowable:async": n }), s("setFormBtnData", "async", n);
      }
    ), Z(
      () => u.formData.isForCompensation,
      (n) => {
        n === "" && (n = null), D({ isForCompensation: n }), s("setFormBtnData", "isForCompensation", n);
      }
    ), Z(
      () => u.formData.ruleVariablesInput,
      (n) => {
        n === "" && (n = null), D({ "flowable:ruleVariablesInput": n }), s("setFormBtnData", "ruleVariablesInput", n);
      }
    ), Z(
      () => u.formData.rules,
      (n) => {
        n === "" && (n = null), D({ "flowable:rules": n }), s("setFormBtnData", "rules", n);
      }
    ), Z(
      () => u.formData.resultVariable,
      (n) => {
        n === "" && (n = null), D({ "flowable:resultVariable": n }), s("setFormBtnData", "resultVariable", n);
      }
    ), Z(
      () => u.formData.exclude,
      (n) => {
        n === "" && (n = null), D({ "flowable:exclude": n }), s("setFormBtnData", "exclude", n);
      }
    ), Z(
      () => u.formData.autoStoreVariables,
      (n) => {
        n === "" && (n = null), D({ "flowable:autoStoreVariables": n }), s("setFormBtnData", "autoStoreVariables", n);
      }
    ), Z(
      () => u.formData.triggerable,
      (n) => {
        n === "" && (n = null), D({ "flowable:triggerable": n }), s("setFormBtnData", "triggerable", n);
      }
    ), Z(
      () => u.formData.skipExpression,
      (n) => {
        n === "" && (n = null), D({ "flowable:skipExpression": n }), s("setFormBtnData", "skipExpression", n);
      }
    ), Z(L, (n) => {
      n === "" && (n = null), D({ formDesignUrl: n }), s("setFormBtnData", "formDesignUrl", n), d();
    }), Z(T, (n) => {
      n === "" && (n = null), D({ formDesignDetailUrl: n }), s("setFormBtnData", "formDesignDetailUrl", n), d();
    }), Z(c, (n) => {
      n === "" && (n = null), D({ nodeFormUpdatePathUrl: n }), s("setFormBtnData", "nodeFormUpdatePathUrl", n), d();
    }), Z(w, (n) => {
      n === "" && (n = null), D({ nodeFormSavePathUrl: n }), s("setFormBtnData", "nodeFormSavePathUrl", n), d();
    }), Z(
      () => u.formData.formModuleType,
      (n) => {
        n === "" && (n = null), D({ formModuleType: n }), s("setFormBtnData", "formModuleType", n);
      }
    ), Z(
      () => u.formData.formEditable,
      (n) => {
        n === "" ? n = null : n = Number(n), D({ formEditable: n }), s("setFormBtnData", "formEditable", n), d();
      }
    );
    const g = (n) => {
      n.length > 0 ? (L.value = n[0].nodeFormPath, T.value = n[0].nodeFormEditPath, c.value = n[0].nodeFormUpdatePath, w.value = n[0].nodeFormSavePath, h.value = !1) : ge.warn("请选择需要配置的表单！");
    }, B = () => {
      r.value = !1;
    }, X = (n) => {
      u.nodeElement.businessObject.get("conditionExpression");
      let l = n.target.value;
      D({ conditionType: l }), s("setFormBtnData", "conditionType", l);
    }, d = () => {
      let n = u.nodeElement.businessObject, l = n.btnGroup ? JSON.parse(n.btnGroup) : [], Y = y.value.filter((j) => j.id != n.id);
      l.length === 0 ? Y.push({
        id: n.id,
        modalKey: n.$parent.id,
        nodeFormPath: n.formDesignUrl,
        nodeFormEditPath: n.formDesignDetailUrl,
        whetherUpdate: n.formEditable,
        nodeFormUpdatePath: n.nodeFormUpdatePathUrl,
        nodeFormSavePath: n.nodeFormSavePathUrl
      }) : l.forEach((j) => {
        j.id = n.id, j.modalKey = n.$parent.id, j.nodeFormPath = n.formDesignUrl, j.nodeFormEditPath = n.formDesignDetailUrl, j.whetherUpdate = n.formEditable, j.nodeFormUpdatePath = n.nodeFormUpdatePathUrl, j.nodeFormSavePath = n.nodeFormSavePathUrl, Y.push(j);
      }), D({
        btnGroup: JSON.stringify(Y)
      }), s("setFormBtnData", "btnGroup", Y);
    }, V = () => {
      R.value = !0, E.value.getBtnList(y.value);
    }, i = (n, l) => {
      let Y = u.nodeElement.businessObject;
      l === "list" ? (y.value = [], n.forEach((j) => {
        y.value.push({
          nodeButtonCode: j.buttonCode,
          nodeButtonName: j.buttonName,
          id: Y.id,
          modalKey: Y.$parent.id,
          nodeFormPath: Y.formDesignUrl,
          nodeFormEditPath: Y.formDesignDetailUrl,
          nodeFormUpdatePath: Y.nodeFormUpdatePathUrl,
          nodeFormSavePath: Y.nodeFormSavePathUrl,
          whetherUpdate: Y.formEditable
        });
      })) : n >= 0 ? y.value.splice(n, 1) : (y.value || (y.value = []), y.value.push({
        nodeButtonCode: "",
        nodeButtonName: "",
        id: Y.id,
        modalKey: Y.$parent.id,
        nodeFormPath: Y.formDesignUrl,
        nodeFormEditPath: Y.formDesignDetailUrl,
        nodeFormUpdatePath: Y.nodeFormUpdatePathUrl,
        nodeFormSavePath: Y.nodeFormSavePathUrl,
        whetherUpdate: Y.formEditable
      })), D({
        btnGroup: JSON.stringify(y.value)
      }), s("setFormBtnData", "btnGroup", y.value);
    }, $ = (n) => {
      n === "" && (n = null), D({ notification: n.toString() }), s("setFormBtnData", "notification", n.toString());
    }, k = (n) => {
      D({
        id: n
      });
    }, z = (n) => {
      D({
        dueDate: n
      }), s("setFormBtnData", "dueDate", n);
    }, pe = () => {
      var n, l;
      P.value = !0, (l = (n = v.value) == null ? void 0 : n.getFormData) == null || l.call(n);
    }, ue = () => {
      P.value = !1;
    }, oe = (n) => {
      S.value = !1, D({
        userType: n
      }), s("modifyFormData", { userType: n }), n === "processInitiator" && ie(n, 0);
    }, te = (n) => {
      let l = u.modeler.get("moddle").create("bpmn:FormalExpression", {
        body: n
      });
      D({
        conditionExpression: l
      });
    }, me = (n) => {
      D(n), Object.assign(n, {
        userType: Object.keys(n)[0]
      }), s("modifyFormData", n);
    }, ie = (n, l) => {
      var j, re, ve, ae, Q, ne, ce;
      if ((j = u.nodeElement.businessObject) != null && j.processInitiator && delete u.nodeElement.businessObject.processInitiator, (re = u.nodeElement.businessObject) != null && re.assignee && delete u.nodeElement.businessObject.assignee, (ve = u.nodeElement.businessObject) != null && ve.assigneeName && delete u.nodeElement.businessObject.assigneeName, (ae = u.nodeElement.businessObject) != null && ae.candidateUsers && delete u.nodeElement.businessObject.candidateUsers, (Q = u.nodeElement.businessObject) != null && Q.candidateUsersName && delete u.nodeElement.businessObject.candidateUsersName, (ne = u.nodeElement.businessObject) != null && ne.candidateGroups && delete u.nodeElement.businessObject.candidateGroups, (ce = u.nodeElement.businessObject) != null && ce.candidateGroupsName && delete u.nodeElement.businessObject.candidateGroupsName, n === "processInitiator")
        n = {
          userType: "processInitiator",
          processInitiator: "${startUserNameId}",
          assignee: "${startUserNameId}"
        };
      else {
        var Y = {
          1: {
            userType: "assignee",
            assignee: n.userNameId,
            assigneeName: n.userName
          },
          2: {
            userType: "candidateUsers",
            candidateUsers: n.userNameId,
            candidateUsersName: n.userName
          },
          3: {
            userType: "candidateGroups",
            candidateGroups: n.uuid,
            candidateGroupsName: n.userName
          },
          4: {
            userType: "department",
            candidateGroups: n.value,
            candidateGroupsName: n.text
          }
        };
        n = Y[l] ? Y[l] : "";
      }
      D(n), s("modifyFormData", n);
    }, De = (n) => {
      N.value = !0, G.value.getData(n);
    }, He = (n, l) => {
      var Y, j, re, ve;
      if (n != null && n.length) {
        let ae = u.nodeElement.businessObject.get("extensionElements");
        ae || (ae = u.modeler.get("moddle").create("bpmn:ExtensionElements")), l === 1 ? ae.values = (Y = ae.values) == null ? void 0 : Y.filter((Q) => Q.$type !== "flowable:ExecutionListener") : ae.values = (j = ae.values) == null ? void 0 : j.filter((Q) => Q.$type !== "flowable:TaskListener"), n.forEach((Q) => {
          let ne = "";
          l === 1 ? ne = u.modeler.get("moddle").create("flowable:ExecutionListener") : ne = u.modeler.get("moddle").create("flowable:TaskListener"), ne.event = Q.event, ne[Q.type] = Q.className, Q.params && Q.params.length && Q.params.forEach((ce) => {
            const fe = u.modeler.get("moddle").create("flowable:Field");
            fe.name = ce.name, fe[ce.type] = ce.value, ne.get("fields").push(fe);
          }), ae.get("values").push(ne);
        }), D({ extensionElements: ae });
      } else {
        const ae = u.nodeElement.businessObject.extensionElements;
        ae && (l === 1 ? ae.values = (re = ae.values) == null ? void 0 : re.filter((Q) => Q.$type !== "flowable:ExecutionListener") : ae.values = (ve = ae.values) == null ? void 0 : ve.filter((Q) => Q.$type !== "flowable:TaskListener"));
      }
      N.value = !1;
    }, Xe = () => {
      N.value = !1;
    };
    return (n, l) => {
      const Y = O("a-input"), j = O("a-form-item"), re = O("a-select-option"), ve = O("a-select"), ae = O("a-divider"), Q = O("a-button"), ne = O("a-radio-button"), ce = O("a-radio-group"), fe = O("a-input-search"), ye = O("a-checkbox"), Ye = O("a-form");
      return x(), H("div", ta, [
        ~["bpmn:CallActivity", "bpmn:SubProcess"].indexOf(a.value.type) ? le("", !0) : (x(), W(Ye, {
          key: 0,
          inline: !1,
          "label-width": "100px",
          size: "small",
          "label-position": "right"
        }, {
          default: t(() => [
            e(j, {
              labelCol: C.value,
              wrapperCol: A.value,
              label: "节点类型"
            }, {
              default: t(() => [
                e(Y, {
                  value: a.value.type,
                  "onUpdate:value": l[0] || (l[0] = (I) => a.value.type = I),
                  disabled: ""
                }, null, 8, ["value"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            e(j, {
              labelCol: C.value,
              wrapperCol: A.value,
              label: "节点ID"
            }, {
              default: t(() => [
                e(Y, {
                  value: a.value.id,
                  "onUpdate:value": l[1] || (l[1] = (I) => a.value.id = I),
                  onChange: l[2] || (l[2] = (I) => {
                    k(I.target.value);
                  }),
                  disabled: !0
                }, null, 8, ["value"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            e(j, {
              labelCol: C.value,
              wrapperCol: A.value,
              label: "节点名称"
            }, {
              default: t(() => [
                e(Y, {
                  value: a.value.name,
                  "onUpdate:value": l[3] || (l[3] = (I) => a.value.name = I),
                  onChange: l[4] || (l[4] = (I) => {
                    f(I.target.value);
                  })
                }, null, 8, ["value"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            a.value.type == "bpmn:UserTask" ? (x(), W(j, {
              key: 0,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "节点人员"
            }, {
              default: t(() => [
                e(ve, {
                  value: a.value.userType,
                  "onUpdate:value": l[5] || (l[5] = (I) => a.value.userType = I),
                  placeholder: "请选择",
                  onChange: oe
                }, {
                  default: t(() => [
                    e(re, { value: "assignee" }, {
                      default: t(() => [...l[52] || (l[52] = [
                        F("指定人员", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "candidateUsers" }, {
                      default: t(() => [...l[53] || (l[53] = [
                        F("候选人员", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "candidateGroups" }, {
                      default: t(() => [...l[54] || (l[54] = [
                        F("指定角色", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "processInitiator" }, {
                      default: t(() => [...l[55] || (l[55] = [
                        F("流程发起人", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "department" }, {
                      default: t(() => [...l[56] || (l[56] = [
                        F("岗位", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["value"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            a.value.type == "bpmn:UserTask" && a.value.userType === "assignee" ? (x(), W(j, {
              key: 1,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "指定人员"
            }, {
              default: t(() => [
                e(Y, {
                  key: "1",
                  modelValue: a.value.assigneeName,
                  "onUpdate:modelValue": l[7] || (l[7] = (I) => a.value.assigneeName = I),
                  placeholder: "请选择",
                  onChange: l[8] || (l[8] = (I) => me({
                    assignee: a.value.assigneeName,
                    assigneeName: a.value.assigneeName
                  }))
                }, {
                  addonAfter: t(() => [
                    e(de(Ee), {
                      onClick: l[6] || (l[6] = () => S.value = !0)
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                e(Te, {
                  visible: S.value,
                  style: { width: "100%" },
                  typeForm: !0,
                  typeNum: 1,
                  onChange: l[9] || (l[9] = (I) => ie(I, 1)),
                  onClose: l[10] || (l[10] = () => S.value = !1)
                }, null, 8, ["visible"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : a.value.type == "bpmn:UserTask" && a.value.userType === "candidateUsers" ? (x(), W(j, {
              key: 2,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "候选人员"
            }, {
              default: t(() => [
                e(Y, {
                  onClick: l[12] || (l[12] = () => _.value = !0),
                  key: "2",
                  modelValue: a.value.candidateUsersName,
                  "onUpdate:modelValue": l[13] || (l[13] = (I) => a.value.candidateUsersName = I),
                  placeholder: "请选择",
                  onChange: l[14] || (l[14] = (I) => me({
                    candidateUsers: a.value.candidateUsersName,
                    candidateUsersName: a.value.candidateUsersName
                  }))
                }, {
                  addonAfter: t(() => [
                    e(de(Ee), {
                      onClick: l[11] || (l[11] = () => _.value = !0)
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                e(Te, {
                  userList: a.value.candidateUsers,
                  visible: _.value,
                  style: { width: "100%" },
                  typeNum: 2,
                  onChange: l[15] || (l[15] = (I) => ie(I, 2)),
                  onClose: l[16] || (l[16] = () => _.value = !1)
                }, null, 8, ["userList", "visible"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : a.value.type == "bpmn:UserTask" && a.value.userType === "candidateGroups" ? (x(), W(j, {
              key: 3,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "指定角色"
            }, {
              default: t(() => [
                e(Y, {
                  key: "3",
                  modelValue: a.value.candidateGroupsName,
                  "onUpdate:modelValue": l[18] || (l[18] = (I) => a.value.candidateGroupsName = I),
                  placeholder: "请选择",
                  onChange: l[19] || (l[19] = (I) => me({
                    candidateGroups: a.value.candidateGroupsName,
                    candidateGroupsName: a.value.candidateGroupsName
                  }))
                }, {
                  addonAfter: t(() => [
                    e(de(Ee), {
                      onClick: l[17] || (l[17] = () => _.value = !0)
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                e($e, {
                  userList: a.value.candidateGroups,
                  visible: _.value,
                  style: { width: "100%" },
                  typeNum: 2,
                  onChange: l[20] || (l[20] = (I) => ie(I, 3)),
                  onClose: l[21] || (l[21] = () => _.value = !1)
                }, null, 8, ["userList", "visible"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : a.value.type == "bpmn:UserTask" && a.value.userType === "processInitiator" ? (x(), W(j, {
              key: 4,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "流程发起人"
            }, {
              default: t(() => [
                e(Y, {
                  modelValue: a.value.processInitiator,
                  "onUpdate:modelValue": l[22] || (l[22] = (I) => a.value.processInitiator = I),
                  "default-value": "${startUserNameId}",
                  disabled: ""
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : a.value.type == "bpmn:UserTask" && a.value.userType === "department" ? (x(), W(j, {
              key: 5,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "岗位"
            }, {
              default: t(() => [
                e(Y, {
                  key: "3",
                  modelValue: a.value.candidateGroupsName,
                  "onUpdate:modelValue": l[24] || (l[24] = (I) => a.value.candidateGroupsName = I),
                  placeholder: "请选择",
                  onChange: l[25] || (l[25] = (I) => me({
                    candidateGroups: a.value.candidateGroupsName,
                    candidateGroupsName: a.value.candidateGroupsName
                  }))
                }, {
                  addonAfter: t(() => [
                    e(de(Ee), {
                      onClick: l[23] || (l[23] = () => _.value = !0)
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                e(nt, {
                  userList: a.value.candidateGroups,
                  visible: _.value,
                  style: { width: "100%" },
                  typeNum: 2,
                  onChange: l[26] || (l[26] = (I) => ie(I, 4)),
                  onClose: l[27] || (l[27] = () => _.value = !1)
                }, null, 8, ["userList", "visible"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            a.value.type == "bpmn:UserTask" ? (x(), H(ee, { key: 6 }, [
              e(ae, null, {
                default: t(() => [...l[57] || (l[57] = [
                  F("按钮配置", -1)
                ])]),
                _: 1
              }),
              (x(!0), H(ee, null, we(y.value, (I, Fe) => (x(), H("div", { key: Fe }, [
                I.nodeButtonCode ? (x(), H("div", aa, [
                  J("div", na, [
                    e(de(it))
                  ]),
                  e(Y, {
                    readOnly: "",
                    modelValue: I.nodeButtonName,
                    "onUpdate:modelValue": (xe) => I.nodeButtonName = xe,
                    placeholder: "选项名"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  e(Y, {
                    readOnly: "",
                    placeholder: "选项值",
                    modelValue: I.nodeButtonCode,
                    "onUpdate:modelValue": (xe) => I.nodeButtonCode = xe,
                    type: "hidden"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                  J("div", {
                    class: "close-btn select-line-icon",
                    onClick: (xe) => i(Fe)
                  }, [
                    e(de(rt))
                  ], 8, la)
                ])) : le("", !0)
              ]))), 128)),
              J("div", sa, [
                e(Q, {
                  style: { "padding-bottom": "0" },
                  type: "link",
                  onClick: l[28] || (l[28] = (I) => V())
                }, {
                  icon: t(() => [
                    e(de(ot))
                  ]),
                  default: t(() => [
                    l[58] || (l[58] = F(" 快速添加 ", -1))
                  ]),
                  _: 1
                })
              ]),
              e(Bt, {
                ref_key: "btnPopList",
                ref: E,
                btnList: y.value,
                visible: R.value,
                style: { width: "100%" },
                onChange: l[29] || (l[29] = (I) => i(I, "list")),
                onCancel: l[30] || (l[30] = () => R.value = !1)
              }, null, 8, ["btnList", "visible"]),
              e(ae)
            ], 64)) : le("", !0),
            a.value.type == "bpmn:UserTask" && U.formDesinType === "custom" ? (x(), W(ae, { key: 7 }, {
              default: t(() => [...l[59] || (l[59] = [
                F("表单配置", -1)
              ])]),
              _: 1
            })) : le("", !0),
            a.value.type == "bpmn:UserTask" && U.formDesinType === "custom" ? (x(), W(j, {
              key: 8,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "表单配置"
            }, {
              default: t(() => [
                e(ce, {
                  modelValue: a.value.formModuleType,
                  "onUpdate:modelValue": l[31] || (l[31] = (I) => a.value.formModuleType = I)
                }, {
                  default: t(() => [
                    e(ne, { value: "extraposition" }, {
                      default: t(() => [...l[60] || (l[60] = [
                        F(" 外置表单 ", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            a.value.formModuleType == "dynamic" ? (x(), W(Rt, {
              key: 9,
              formData: a.value,
              nodeElement: U.nodeElement,
              modeler: U.modeler
            }, null, 8, ["formData", "nodeElement", "modeler"])) : le("", !0),
            a.value.type == "bpmn:UserTask" && U.formDesinType === "custom" && a.value.formModuleType == "extraposition" ? (x(), H(ee, { key: 10 }, [
              e(j, {
                labelCol: C.value,
                wrapperCol: A.value,
                label: "外置表单"
              }, {
                default: t(() => [
                  e(fe, {
                    placeholder: "表单页面路径",
                    modelValue: L.value,
                    "onUpdate:modelValue": l[32] || (l[32] = (I) => L.value = I),
                    onSearch: l[33] || (l[33] = () => {
                      h.value = !0;
                    })
                  }, {
                    enterButton: t(() => [
                      e(Q, { type: "primary" }, {
                        default: t(() => [...l[61] || (l[61] = [
                          F(" 选择 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"]),
              e(j, {
                labelCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 8
                  }
                },
                wrapperCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 15
                  }
                },
                label: "表单保存接口"
              }, {
                default: t(() => [
                  e(Y, {
                    modelValue: w.value,
                    "onUpdate:modelValue": l[34] || (l[34] = (I) => w.value = I),
                    placeholder: "表单保存接口地址"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              e(j, {
                labelCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 8
                  }
                },
                wrapperCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 15
                  }
                },
                label: "表单详情接口"
              }, {
                default: t(() => [
                  e(Y, {
                    modelValue: T.value,
                    "onUpdate:modelValue": l[35] || (l[35] = (I) => T.value = I),
                    placeholder: "表单详情接口地址"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              e(j, {
                labelCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 8
                  }
                },
                wrapperCol: {
                  xs: {
                    span: 24
                  },
                  sm: {
                    span: 15
                  }
                },
                label: "表单更新接口"
              }, {
                default: t(() => [
                  e(Y, {
                    modelValue: c.value,
                    "onUpdate:modelValue": l[36] || (l[36] = (I) => c.value = I),
                    placeholder: "表单更新接口地址"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              e(j, {
                labelCol: C.value,
                wrapperCol: A.value,
                label: "表单配置"
              }, {
                default: t(() => [
                  e(ye, {
                    modelValue: a.value.formEditable,
                    "onUpdate:modelValue": l[37] || (l[37] = (I) => a.value.formEditable = I)
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"])
            ], 64)) : le("", !0),
            e(ae, null, {
              default: t(() => [...l[62] || (l[62] = [
                F("其他配置", -1)
              ])]),
              _: 1
            }),
            a.value.type == "bpmn:UserTask" ? (x(), W(j, {
              key: 11,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "通知类型"
            }, {
              default: t(() => [
                e(ve, {
                  modelValue: a.value.notification,
                  "onUpdate:modelValue": l[38] || (l[38] = (I) => a.value.notification = I),
                  placeholder: "请选择",
                  mode: "multiple",
                  onChange: $
                }, {
                  default: t(() => [
                    e(re, { value: "message" }, {
                      default: t(() => [...l[63] || (l[63] = [
                        F("短信", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "mail" }, {
                      default: t(() => [...l[64] || (l[64] = [
                        F("邮件", -1)
                      ])]),
                      _: 1
                    }),
                    e(re, { value: "note" }, {
                      default: t(() => [...l[65] || (l[65] = [
                        F("站内信", -1)
                      ])]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            e(j, {
              labelCol: C.value,
              wrapperCol: A.value,
              label: "执行监听器"
            }, {
              default: t(() => [
                e(Q, {
                  type: "primary",
                  size: "small",
                  onClick: l[39] || (l[39] = (I) => De(1))
                }, {
                  default: t(() => [...l[66] || (l[66] = [
                    F("编辑", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            a.value.type == "bpmn:UserTask" ? (x(), W(j, {
              key: 12,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "任务监听器"
            }, {
              default: t(() => [
                e(Q, {
                  type: "primary",
                  size: "small",
                  onClick: l[40] || (l[40] = (I) => De(2))
                }, {
                  default: t(() => [...l[67] || (l[67] = [
                    F("编辑", -1)
                  ])]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            ~[
              "bpmn:StartEvent",
              "bpmn:SequenceFlow",
              "bpmn:EndEvent",
              "bpmn:ExclusiveGateway"
            ].indexOf(a.value.type) ? le("", !0) : (x(), W(j, {
              key: 13,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "多实例"
            }, {
              default: t(() => [
                e(Q, {
                  type: "primary",
                  size: "small",
                  onClick: l[41] || (l[41] = (I) => pe())
                }, {
                  default: t(() => [...l[68] || (l[68] = [
                    F("编辑", -1)
                  ])]),
                  _: 1
                }),
                e(Ut, {
                  ref_key: "multiInstanceRef",
                  ref: v,
                  visible: P.value,
                  element: U.nodeElement,
                  modeler: U.modeler,
                  onClose: ue
                }, null, 8, ["visible", "element", "modeler"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])),
            a.value.type == "bpmn:BusinessRuleTask" ? (x(), W(j, {
              key: 14,
              labelCol: C.value,
              wrapperCol: A.value,
              label: "到期时间"
            }, {
              default: t(() => [
                e(de(lt), {
                  modelValue: a.value.dueDate,
                  "onUpdate:modelValue": l[42] || (l[42] = (I) => a.value.dueDate = I),
                  placeholder: "请选择日期",
                  style: { width: "100%" },
                  onChange: l[43] || (l[43] = (I) => z(I))
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
            a.value.type == "bpmn:SequenceFlow" ? (x(), H(ee, { key: 15 }, [
              U.formDesinType !== "custom" ? (x(), W(j, {
                key: 0,
                labelCol: C.value,
                wrapperCol: A.value,
                label: "流转条件"
              }, {
                default: t(() => [
                  e(ce, {
                    modelValue: a.value.conditionType,
                    "onUpdate:modelValue": l[44] || (l[44] = (I) => a.value.conditionType = I),
                    onChange: X
                  }, {
                    default: t(() => [
                      e(ne, { value: "form" }, {
                        default: t(() => [...l[69] || (l[69] = [
                          F(" 表单字段 ", -1)
                        ])]),
                        _: 1
                      }),
                      e(ne, { value: "expression" }, {
                        default: t(() => [...l[70] || (l[70] = [
                          F(" 表达式 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
              a.value.conditionType == "expression" || U.formDesinType === "custom" ? (x(), W(j, {
                key: 1,
                labelCol: C.value,
                wrapperCol: A.value,
                label: "分支条件"
              }, {
                default: t(() => [
                  e(Y, {
                    modelValue: a.value.sequenceFlow,
                    "onUpdate:modelValue": l[45] || (l[45] = (I) => a.value.sequenceFlow = I),
                    onChange: l[46] || (l[46] = (I) => {
                      te(I.target.value);
                    })
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"])) : le("", !0),
              a.value.conditionType == "form" ? (x(), H(ee, { key: 2 }, [
                e(j, {
                  labelCol: C.value,
                  wrapperCol: A.value,
                  label: "分支条件"
                }, {
                  default: t(() => [
                    e(Y, {
                      modelValue: a.value.sequenceFlow,
                      "onUpdate:modelValue": l[47] || (l[47] = (I) => a.value.sequenceFlow = I),
                      onClick: l[48] || (l[48] = () => {
                        r.value = !0;
                      }),
                      readOnly: "",
                      placeholder: "分支条件",
                      onChange: l[49] || (l[49] = (I) => {
                        te(I.target.value);
                      })
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["labelCol", "wrapperCol"]),
                e(Yt, {
                  ref: "condition",
                  formFieldLists: U.formFieldLists,
                  updateList: U.updateList,
                  visible: r.value,
                  element: U.nodeElement,
                  modeler: U.modeler,
                  onOk: B,
                  onClose: l[50] || (l[50] = () => {
                    r.value = !1;
                  })
                }, null, 8, ["formFieldLists", "updateList", "visible", "element", "modeler"])
              ], 64)) : le("", !0)
            ], 64)) : le("", !0)
          ]),
          _: 1
        })),
        e(Nt, {
          ref_key: "execute",
          ref: G,
          visible: N.value,
          type: b.value,
          loading: p.value,
          model: m.value,
          onCancel: Xe,
          executionListener: M.value,
          taskListener: K.value,
          onAddExecute: He
        }, null, 8, ["visible", "type", "loading", "model", "executionListener", "taskListener"]),
        e(ea, {
          visible: h.value,
          "onUpdate:visible": l[51] || (l[51] = (I) => h.value = I),
          onOk: g
        }, null, 8, ["visible"])
      ]);
    };
  }
}), ra = /* @__PURE__ */ ke(ia, [["__scopeId", "data-v-f13342fa"]]), oa = { class: "margin-top-sm" }, ua = /* @__PURE__ */ Object.assign({ name: "ProcessProperty" }, {
  __name: "ProcessPropertyPanel",
  props: {
    processData: {
      type: Object,
      required: !0
    },
    modeler: {
      type: Object,
      required: !0
    },
    element: {
      type: Object,
      required: !0
    },
    authData: {
      type: Object,
      required: !0
    },
    isProcess: {
      type: Boolean,
      default: !1
    },
    isEdit: {
      type: Boolean
    }
  },
  emits: ["setFormBtnData", "updateProcesName", "setStarterData"],
  setup(U, { emit: q }) {
    const u = U, s = q, h = o({
      xs: { span: 24 },
      sm: { span: 6 }
    }), S = o({
      xs: { span: 24 },
      sm: { span: 18 }
    });
    o(!1), o("");
    const _ = o(!1), C = o(!1), A = o(""), N = o({}), p = o({});
    Z(
      () => u.element,
      (P) => {
        A.value = "", P.businessObject.documentation && (A.value = P.businessObject.documentation[0].text);
      }
    ), Z(
      () => u.processData,
      (P) => {
        N.value = { ...P };
      },
      { immediate: !0, deep: !0 }
    ), Z(
      () => u.authData,
      (P) => {
        p.value = { authType: "all", ...P };
      },
      { immediate: !0, deep: !0 }
    );
    const b = (P) => {
      u.modeler.get("modeling").updateProperties(u.element, P);
    }, m = (P) => {
      b({ id: P });
    }, y = (P) => {
      b({ name: P }), s("updateProcesName", P);
    }, R = (P) => {
      let v = u.modeler.get("bpmnFactory").create("bpmn:Documentation", { text: P });
      b({ documentation: [v] });
    }, M = (P, v) => {
      let r = {};
      v === "appoint" ? r = {
        candidateStarterUsers: P.userNameId,
        candidateStarterUsersName: P.userName,
        candidateStarterGroups: "",
        candidateStarterGroupsName: ""
      } : v === "role" ? r = {
        candidateStarterUsers: "",
        candidateStarterUsersName: "",
        candidateStarterGroups: P.id,
        candidateStarterGroupsName: P.userName
      } : r = {
        candidateStarterUsers: "",
        candidateStarterUsersName: "",
        candidateStarterGroups: "",
        candidateStarterGroupsName: ""
      }, Object.assign(p.value, r), b(r), s("setStarterData", v, P.id ? P.id : P.userNameId);
    }, K = (P) => {
      p.value.authType = P, b({ authType: P }), s("setStarterData", P, "");
    };
    return (P, v) => {
      const r = O("a-input"), L = O("a-form-item"), T = O("a-divider"), c = O("a-radio-button"), w = O("a-radio-group"), a = O("a-form");
      return x(), H("div", oa, [
        e(a, {
          inline: !1,
          model: N.value,
          "label-width": "100px",
          size: "small",
          "label-position": "left"
        }, {
          default: t(() => [
            e(L, {
              labelCol: h.value,
              wrapperCol: S.value,
              label: "流程标识"
            }, {
              default: t(() => [
                e(r, {
                  value: N.value.id,
                  "onUpdate:value": v[0] || (v[0] = (E) => N.value.id = E),
                  onChange: v[1] || (v[1] = (E) => {
                    m(E.target.value);
                  }),
                  disabled: U.isEdit
                }, null, 8, ["value", "disabled"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            e(L, {
              labelCol: h.value,
              wrapperCol: S.value,
              label: "流程名称"
            }, {
              default: t(() => [
                e(r, {
                  value: N.value.name,
                  "onUpdate:value": v[2] || (v[2] = (E) => N.value.name = E),
                  disabled: U.isEdit,
                  onChange: v[3] || (v[3] = (E) => {
                    y(E.target.value);
                  })
                }, null, 8, ["value", "disabled"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            e(L, {
              labelCol: h.value,
              wrapperCol: S.value,
              label: "流程描述"
            }, {
              default: t(() => [
                e(r, {
                  value: N.value.description,
                  "onUpdate:value": v[4] || (v[4] = (E) => N.value.description = E),
                  onChange: v[5] || (v[5] = (E) => {
                    R(E.target.value);
                  })
                }, null, 8, ["value"])
              ]),
              _: 1
            }, 8, ["labelCol", "wrapperCol"]),
            U.isProcess ? (x(), H(ee, { key: 0 }, [
              e(T, null, {
                default: t(() => [...v[16] || (v[16] = [
                  F("权限设置", -1)
                ])]),
                _: 1
              }),
              e(L, {
                labelCol: h.value,
                wrapperCol: S.value,
                label: "允许启动"
              }, {
                default: t(() => [
                  e(w, {
                    value: p.value.authType,
                    "onUpdate:value": v[6] || (v[6] = (E) => p.value.authType = E),
                    onChange: v[7] || (v[7] = (E) => K(p.value.authType))
                  }, {
                    default: t(() => [
                      e(c, { value: "all" }, {
                        default: t(() => [...v[17] || (v[17] = [
                          F(" 所有人 ", -1)
                        ])]),
                        _: 1
                      }),
                      e(c, { value: "appoint" }, {
                        default: t(() => [...v[18] || (v[18] = [
                          F(" 指定人员 ", -1)
                        ])]),
                        _: 1
                      }),
                      e(c, { value: "role" }, {
                        default: t(() => [...v[19] || (v[19] = [
                          F(" 指定角色 ", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["value"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"]),
              p.value.authType === "appoint" ? (x(), W(L, {
                key: 0,
                labelCol: h.value,
                wrapperCol: S.value,
                label: "指定人员"
              }, {
                default: t(() => [
                  e(r, {
                    key: "1",
                    value: p.value.candidateStarterUsersName,
                    "onUpdate:value": v[9] || (v[9] = (E) => p.value.candidateStarterUsersName = E),
                    placeholder: "请选择",
                    readOnly: ""
                  }, {
                    addonAfter: t(() => [
                      e(de(Ee), {
                        onClick: v[8] || (v[8] = () => _.value = !0)
                      })
                    ]),
                    _: 1
                  }, 8, ["value"]),
                  e(Te, {
                    visible: _.value,
                    style: { width: "100%" },
                    typeForm: !0,
                    typeNum: 1,
                    onChange: v[10] || (v[10] = (E) => M(E, "appoint")),
                    onClose: v[11] || (v[11] = () => _.value = !1)
                  }, null, 8, ["visible"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"])) : p.value.authType === "role" ? (x(), W(L, {
                key: 1,
                labelCol: h.value,
                wrapperCol: S.value,
                label: "指定角色"
              }, {
                default: t(() => [
                  e(r, {
                    key: "3",
                    value: p.value.candidateStarterGroupsName,
                    "onUpdate:value": v[13] || (v[13] = (E) => p.value.candidateStarterGroupsName = E),
                    placeholder: "请选择",
                    readOnly: ""
                  }, {
                    addonAfter: t(() => [
                      e(de(Ee), {
                        onClick: v[12] || (v[12] = () => C.value = !0)
                      })
                    ]),
                    _: 1
                  }, 8, ["value"]),
                  e($e, {
                    userList: p.value.candidateStarterGroups,
                    visible: C.value,
                    style: { width: "100%" },
                    typeNum: 2,
                    onChange: v[14] || (v[14] = (E) => M(E, "role")),
                    onClose: v[15] || (v[15] = () => C.value = !1)
                  }, null, 8, ["userList", "visible"])
                ]),
                _: 1
              }, 8, ["labelCol", "wrapperCol"])) : le("", !0)
            ], 64)) : le("", !0)
          ]),
          _: 1
        }, 8, ["model"])
      ]);
    };
  }
}), da = {
  class: "margin-left-sm",
  style: { height: "20px", overflow: "hidden" }
}, pa = {
  class: "margin-left-sm",
  style: { height: "20px", overflow: "hidden" }
}, ma = {
  __name: "formPanel",
  props: {
    nodeElement: {
      type: Object,
      required: !0
    },
    modeler: {
      type: Object,
      required: !0
    },
    formFieldLists: {
      type: Array
    },
    updateList: {
      type: Array
    }
  },
  setup(U) {
    const q = U, u = o([]), s = o(!1), h = o(!1), S = o(!1);
    be(() => {
    }), Z(
      () => q.nodeElement,
      (p, b) => {
        if (p.type == "bpmn:UserTask") {
          q.modeler.get("modeling");
          const y = p.businessObject;
          let R = [];
          q.updateList.length != 0 && y.formFieldList ? (JSON.parse(y.formFieldList.replace(/'/g, '"')).forEach(
            (M) => {
              q.updateList.forEach((K) => {
                M.filed === K.filed && (M.filedName = K.filedName, R.push(M));
              });
            }
          ), u.value = R, N({
            formFieldList: JSON.stringify(R)
          }), _(R)) : (y.formFieldList ? (u.value = JSON.parse(
            y.formFieldList.replace(/'/g, '"')
          ), q.formFieldLists.forEach((M) => {
            (JSON.parse(y.formFieldList.replace(/'/g, '"')) || []).findIndex((P) => P.filed === M.filed) === -1 && u.value.push(M);
          })) : u.value = q.formFieldLists, _(u.value));
        }
      },
      {
        deep: !0,
        immediate: !0
      }
    ), Z(
      () => q.updateList,
      (p) => {
        if (p.length != 0) {
          let b = q.nodeElement.businessObject, m = [];
          b.formFieldList ? (JSON.parse(b.formFieldList.replace(/'/g, '"')).forEach((y) => {
            q.updateList.forEach((R) => {
              y.filed === R.filed && (y.filedName = R.filedName, m.push(y));
            });
          }), u.value = m, N({
            formFieldList: JSON.stringify(m)
          })) : u.value = p, _(u.value);
        }
      }
    ), Z(
      () => q.formFieldLists,
      (p) => {
        if (p.length != 0) {
          let b = q.nodeElement.businessObject;
          b.formFieldList ? (u.value = JSON.parse(b.formFieldList.replace(/'/g, '"')), p.forEach((m) => {
            (JSON.parse(b.formFieldList.replace(/'/g, '"')) || []).findIndex((R) => R.filed === m.filed) === -1 && u.value.push(m);
          }), N({
            formFieldList: JSON.stringify(u.value)
          })) : u.value = p, _(u.value);
        }
      }
    );
    function _(p) {
      const b = p.some((y) => y.isLook === !1), m = p.some((y) => y.isEdit === !1);
      b ? (s.value = !1, S.value = !1) : (s.value = !0, S.value = !0), m ? h.value = !1 : h.value = !0;
    }
    const C = (p, b) => {
      u.value.forEach((m) => {
        p && b === 0 && (m.isLook = !0, _(u.value)), p && b === 1 && (m.isEdit = !0), !p && b === 0 && (m.isLook = !1, m.isEdit = !1, _(u.value)), !p && b === 1 && (m.isEdit = !1);
      }), N({
        formFieldList: JSON.stringify(u.value)
      });
    }, A = (p, b) => {
      b === 1 && p.isEdit && (p.isLook = !0);
      let m = u.value;
      N({
        formFieldList: JSON.stringify(m)
      }), _(m);
    };
    function N(p) {
      q.modeler.get("modeling").updateProperties(q.nodeElement, p);
    }
    return (p, b) => {
      const m = O("a-checkbox"), y = O("a-divider"), R = O("a-tooltip"), M = O("a-list-item-meta"), K = O("a-list-item"), P = O("a-list"), v = O("a-card");
      return x(), H("div", null, [
        e(v, {
          class: "l-card",
          title: "批量全选"
        }, {
          extra: t(() => [
            e(m, {
              modelValue: s.value,
              "onUpdate:modelValue": b[0] || (b[0] = (r) => s.value = r),
              onChange: b[1] || (b[1] = (r) => {
                C(r.target.checked, 0);
              })
            }, {
              default: t(() => [...b[4] || (b[4] = [
                F(" 可查看 ", -1)
              ])]),
              _: 1
            }, 8, ["modelValue"]),
            e(y, { type: "vertical" }),
            e(m, {
              modelValue: h.value,
              "onUpdate:modelValue": b[2] || (b[2] = (r) => h.value = r),
              disabled: !S.value,
              onChange: b[3] || (b[3] = (r) => {
                C(r.target.checked, 1);
              })
            }, {
              default: t(() => [...b[5] || (b[5] = [
                F(" 可编辑 ", -1)
              ])]),
              _: 1
            }, 8, ["modelValue", "disabled"])
          ]),
          default: t(() => [
            e(P, {
              class: "demo-loadmore-list",
              "data-source": u.value
            }, {
              renderItem: t(({ item: r }) => [
                e(K, null, {
                  actions: t(() => [
                    e(m, {
                      modelValue: r.isLook,
                      "onUpdate:modelValue": (L) => r.isLook = L,
                      onChange: (L) => A(r, 0)
                    }, {
                      default: t(() => [...b[6] || (b[6] = [
                        F(" 可查看 ", -1)
                      ])]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                    e(m, {
                      modelValue: r.isEdit,
                      "onUpdate:modelValue": (L) => r.isEdit = L,
                      disabled: !r.isLook,
                      onChange: (L) => A(r, 1)
                    }, {
                      default: t(() => [...b[7] || (b[7] = [
                        F(" 可编辑 ", -1)
                      ])]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onChange"])
                  ]),
                  default: t(() => [
                    e(M, null, Ze({
                      title: t(() => [
                        J("div", pa, [
                          e(R, {
                            title: `${r.childTitle ? r.childTitle + "/" : ""}${r.filedName}`,
                            placement: "bottom"
                          }, {
                            default: t(() => [
                              e(de(_e), { length: 8 }, {
                                default: t(() => [
                                  F(se(r.filedName), 1)
                                ]),
                                _: 2
                              }, 1024)
                            ]),
                            _: 2
                          }, 1032, ["title"])
                        ])
                      ]),
                      _: 2
                    }, [
                      r.childTitle ? {
                        name: "description",
                        fn: t(() => [
                          J("div", da, [
                            e(R, {
                              title: r.childTitle,
                              placement: "bottom"
                            }, {
                              default: t(() => [
                                e(de(_e), { length: 8 }, {
                                  default: t(() => [
                                    F(se(r.childTitle), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1032, ["title"])
                          ])
                        ]),
                        key: "0"
                      } : void 0
                    ]), 1024)
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            }, 8, ["data-source"])
          ]),
          _: 1
        })
      ]);
    };
  }
}, ca = { class: "bpmn-panel" }, fa = {
  __name: "index",
  props: {
    modeler: {
      type: Object,
      required: !0
    },
    process: {
      type: Object,
      required: !0
    },
    isEdit: {
      type: Boolean
    },
    isInit: {
      type: Boolean
    }
  },
  emits: ["updateXml", "updateProcesName"],
  setup(U, { expose: q, emit: u }) {
    const s = {}, h = U, S = u, _ = o(null), C = o("node");
    o(8);
    const A = Ne({}), N = Ne({}), p = o({}), b = o([]), m = o([]), y = o([]), R = o([]), M = o("1"), K = o([]), P = o(!1), v = o({}), r = o({}), L = o(""), T = o("");
    be(() => {
      if (A.value) {
        const d = A.value.businessObject, V = d != null && d.eventDefinitions ? d.eventDefinitions[0].$type : d.$type;
        return s[V] || V;
      }
      return "";
    }), Z(
      () => h.process,
      (d) => {
        r.value = d;
      },
      { immediate: !0, deep: !0 }
    ), Z(
      () => h.isInit,
      (d) => {
        b.value = [], y.value = [];
      }
    );
    const c = (d) => {
      m.value = d, P.value = !1, R.value = [], M.value = "1";
    }, w = (d) => {
      K.value = d;
    }, a = () => {
      let d = h.process;
      return d.formBtnList = b.value, d.formFieldList = y.value, d.formNoticeList = R.value, d.permissionType = L.value ? L.value : r.value.permissionType, d.permissionValue = T.value ? T.value : r.value.permissionValue, d.permissionType === "all" && (d.permissionValue = ""), L.value = "", T.value = "", d;
    }, E = () => {
      h.modeler.on("shape.added", (d) => {
        let V = d.element;
        if (G(V))
          return;
        A.value = V;
        let i = V.businessObject;
        if (V.type == "bpmn:Process" && (P.value = !0, M.value = "3", v.value = {
          /* 权限 */
          authType: i.authType ? i.authType : "all",
          candidateStarterGroups: i.candidateStarterGroups,
          candidateStarterGroupsName: i.candidateStarterGroupsName,
          candidateStarterUsers: i.candidateStarterUsers,
          candidateStarterUsersName: i.candidateStarterUsersName
        }, r.value.description = i.documentation ? i.documentation[0].text : "", r.value.name = i.name, r.value.id = i.id), V.type === "bpmn:UserTask") {
          if (i.btnGroup) {
            let $ = i.btnGroup ? JSON.parse(i.btnGroup) : [], k = b.value.filter(
              (z) => z.id != i.id
            );
            $.forEach((z) => {
              z.id = i.id, z.modalKey = h.process.key, k.push(z);
            }), b.value = k;
          }
          if (i.formFieldList) {
            let $ = i.formFieldList ? JSON.parse(i.formFieldList) : [], k = y.value.filter(
              (z) => z.id != i.id
            );
            $.forEach((z) => {
              z.id = i.id, z.modalKey = h.process.key, k.push(z);
            }), y.value = k;
          }
          if (i.notification) {
            let $ = i.notification && i.notification.length != 0 ? i.notification.split(",") : [], k = R.value.filter(
              (z) => z.nodeId != i.id
            );
            $.forEach((z) => {
              k.push({
                noticeName: z,
                nodeId: i.id,
                actDeModelKey: h.process.key
              });
            }), R.value = k;
          }
        }
      }), h.modeler.on("commandStack.changed", (d) => {
        h.modeler.saveXML(
          {
            format: !0
          },
          function(V, i) {
            S("updateXml", i);
          }
        );
      }), h.modeler.on("selection.changed", (d) => {
        var i;
        const V = d.newSelection[0];
        V && ((i = N.value) == null ? void 0 : i.id) !== V.id && (V.type !== h.modeler._definitions.rootElements[0].$type && (P.value = !1, M.value = "1"), D(V), f(V));
      }), h.modeler.on("element.changed", (d) => {
        const { element: V } = d;
      }), h.modeler.on("element.click", (d) => {
        const { element: V } = d;
        let i = V.businessObject;
        V.type == h.modeler._definitions.rootElements[0].$type ? (D(0), V.type == "bpmn:Process" && (P.value = !0, A.value = V, M.value = "3", v.value = {
          /* 权限 */
          authType: i.authType ? i.authType : "all",
          candidateStarterGroups: i.candidateStarterGroups,
          candidateStarterGroupsName: i.candidateStarterGroupsName,
          candidateStarterUsers: i.candidateStarterUsers,
          candidateStarterUsersName: i.candidateStarterUsersName
        }, r.value.description = i.documentation ? i.documentation[0].text : "", r.value.name = i.name, r.value.id = i.id)) : (M.value = "1", P.value = !1, D(1), V.type == "bpmn:UserTask" && (m.value.forEach(($) => {
          $.isEdit = !1, $.isLook = !1;
        }), i.useType === "assignee" ? (p.value.useType = "assignee", p.value.assignee = i.assignee, p.value.assigneeName = i.assigneeName) : i.userType === "candidateUsers" ? (p.value.useType = "candidateUsers", p.value.candidateUsers = i.candidateUsers, p.value.candidateUsersName = i.candidateUsersName) : i.userType === "processInitiator" ? (p.value.useType = "processInitiator", p.value.processInitiator = i.processInitiator) : (i.userType === "candidateGroups" || i.userType === "department") && (p.value.useType = i.userType === "candidateGroups" ? "candidateGroups" : "department", p.value.candidateGroups = i.candidateGroups, p.value.candidateGroupsName = i.candidateGroupsName))), V.type == "bpmn:SequenceFlow" && V.businessObject, f(V, "el");
      });
    }, G = (d) => d.id === "__implicitroot", D = (d) => {
      let V = "node";
      d || (V = "process"), C.value = V;
    }, f = (d, V) => {
      var k, z, pe, ue, oe;
      if (!d || !d.id || ((k = p.value) == null ? void 0 : k.id) === ((z = d.businessObject) == null ? void 0 : z.id) && ((pe = p.value) == null ? void 0 : pe.type) === d.type)
        return;
      let i = d.businessObject;
      if (!i)
        return;
      v.value = {
        /* 节点处理人 */
        authType: i.authType ? i.authType : "all",
        candidateStarterGroups: i.candidateStarterGroups,
        candidateStarterGroupsName: i.candidateStarterGroupsName,
        candidateStarterUsers: i.candidateStarterUsers,
        candidateStarterUsersName: i.candidateStarterUsersName
      }, p.value = {
        /* 流程属性 */
        type: d.type,
        id: i.id,
        key: h.process.key,
        name: i.name,
        userType: i.userType,
        assignee: i.assignee,
        assigneeName: i.assigneeName,
        candidateUsersName: i.candidateUsersName,
        candidateGroups: i.candidateGroups,
        candidateGroupsName: i.candidateGroupsName,
        candidateUsers: i.candidateUsers,
        processInitiator: i.processInitiator,
        btnGroup: i.btnGroup,
        sequenceFlow: i.conditionExpression ? i.conditionExpression.body : "",
        formFieldArray: i.formFieldList,
        async: i.async,
        isForCompensation: i.isForCompensation,
        dueDate: i.dueDate,
        priority: i.priority,
        ruleVariablesInput: i.ruleVariablesInput,
        rules: i.rules,
        resultVariable: i.resultVariable,
        exclude: i.exclude,
        autoStoreVariables: i.autoStoreVariables,
        triggerable: i.triggerable,
        notification: i.notification ? i.notification.split(",") : [],
        skipExpression: i.skipExpression,
        signalRefList: ((ue = i.$parent) == null ? void 0 : ue.$attrs.signalRefList) ?? [],
        messageRefList: ((oe = i.$parent) == null ? void 0 : oe.$attrs.messageRefList) ?? [],
        conditionalExpression: i.$attrs.conditionalExpression,
        conditionalExpressionType: i.$attrs.conditionalExpressionType,
        conditionalScript: i.$attrs.conditionalScript,
        conditionalScriptType: i.$attrs.conditionalScriptType,
        conditionType: i.$attrs.conditionType
      };
      let $ = i.get && i.get("eventDefinitions");
      if ($ && $.forEach((te) => {
        te.$type === "bpmn:TimerEventDefinition" && (te.timeDate && (p.value.timer = "timeDate"), te.timeDuration && (p.value.timer = "timeDuration"), te.timeCycle && (p.value.timer = "timeCycle"), te[p.value.timer] && (p.value.timerValue = te[p.value.timer].body));
      }), N.value = d, V === "el" && i.$type === "bpmn:UserTask") {
        if (i.btnGroup) {
          let te = JSON.parse(i.btnGroup), me = b.value.filter(
            (ie) => ie.id != i.id
          );
          te.forEach((ie) => {
            ie.id = p.value.id, ie.modalKey = p.value.key, me.push(ie);
          }), b.value = me;
        }
        if (i.formFieldList) {
          let te = JSON.parse(
            i.formFieldList
          ), me = y.value.filter(
            (ie) => ie.id != i.id
          );
          te.forEach((ie) => {
            ie.id = p.value.id, ie.modalKey = p.value.key, me.push(ie);
          }), y.value = me;
        }
        if (i.notification) {
          let te = i.notification && i.notification.length != 0 ? i.notification.split(",") : [], me = R.value.filter(
            (ie) => ie.nodeId != i.id
          );
          te.forEach((ie) => {
            me.push({
              noticeName: ie,
              nodeId: p.value.id,
              actDeModelKey: p.value.key
            });
          }), R.value = me;
        }
      }
    }, g = (d) => {
      p.value.userType = d.userType, d.userType === "assignee" ? (p.value.assignee = d.assignee, p.value.assigneeName = d.assigneeName) : d.userType === "candidateUsers" ? (p.value.candidateUsers = d.candidateUsers, p.value.candidateUsersName = d.candidateUsersName) : d.userType === "processInitiator" ? p.value.processInitiator = d.processInitiator : (d.userType === "candidateGroups" || d.userType === "department") && (p.value.candidateGroups = d.candidateGroups, p.value.candidateGroupsName = d.candidateGroupsName);
    }, B = (d, V) => {
      p.value[d] = V;
    }, X = (d, V) => {
      L.value = d, T.value = V;
    };
    return Ce(() => {
      E();
    }), q({
      getFormList: c,
      updateFormLists: w,
      getFormData: a,
      setStarterData: X,
      setFormBtnData: B,
      modifyConfigTab: D,
      modifyFormData: g
    }), (d, V) => {
      const i = O("a-tab-pane"), $ = O("a-tabs");
      return x(), H("div", ca, [
        e($, {
          modelValue: M.value,
          "onUpdate:modelValue": V[0] || (V[0] = (k) => M.value = k)
        }, {
          default: t(() => [
            M.value !== "3" ? (x(), H(ee, { key: 0 }, [
              e(i, {
                key: "1",
                tab: "节点属性"
              }, {
                default: t(() => [
                  e(ra, {
                    modeler: U.modeler,
                    onModifyConfigTab: D,
                    nodeElement: N.value,
                    formData: p.value,
                    onModifyFormData: g,
                    formFieldLists: m.value,
                    updateList: K.value
                  }, null, 8, ["modeler", "nodeElement", "formData", "formFieldLists", "updateList"])
                ]),
                _: 1
              }),
              e(i, {
                key: "2",
                tab: "表单配置"
              }, {
                default: t(() => [
                  e(ma, {
                    ref_key: "formPanels",
                    ref: _,
                    modeler: U.modeler,
                    nodeElement: N.value,
                    formData: p.value,
                    formFieldLists: m.value,
                    updateList: K.value
                  }, null, 8, ["modeler", "nodeElement", "formData", "formFieldLists", "updateList"])
                ]),
                _: 1
              })
            ], 64)) : (x(), H(ee, { key: 1 }, [
              P.value && M.value === "3" ? (x(), W(i, {
                key: "3",
                tab: "流程属性",
                "force-render": ""
              }, {
                default: t(() => [
                  e(ua, {
                    modeler: U.modeler,
                    "process-data": r.value,
                    element: A.value,
                    authData: v.value,
                    isProcess: P.value,
                    onSetStarterData: X,
                    isEdit: U.isEdit
                  }, null, 8, ["modeler", "process-data", "element", "authData", "isProcess", "isEdit"])
                ]),
                _: 1
              })) : le("", !0)
            ], 64))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
}, va = "Activiti", ya = "http://activiti.org/bpmn", ba = "activiti", ga = {
  tagAlias: "lowerCase"
}, Sa = [], Ca = [
  {
    name: "Definitions",
    isAbstract: !0,
    extends: [
      "bpmn:Definitions"
    ],
    properties: [
      {
        name: "diagramRelationId",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "InOutBinding",
    superClass: [
      "Element"
    ],
    isAbstract: !0,
    properties: [
      {
        name: "source",
        isAttr: !0,
        type: "String"
      },
      {
        name: "sourceExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "target",
        isAttr: !0,
        type: "String"
      },
      {
        name: "businessKey",
        isAttr: !0,
        type: "String"
      },
      {
        name: "local",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "variables",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "In",
    superClass: [
      "InOutBinding"
    ],
    meta: {
      allowedIn: [
        "bpmn:CallActivity"
      ]
    }
  },
  {
    name: "Out",
    superClass: [
      "InOutBinding"
    ],
    meta: {
      allowedIn: [
        "bpmn:CallActivity"
      ]
    }
  },
  {
    name: "AsyncCapable",
    isAbstract: !0,
    extends: [
      "bpmn:Activity",
      "bpmn:Gateway",
      "bpmn:Event"
    ],
    properties: [
      {
        name: "async",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "asyncBefore",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "asyncAfter",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "exclusive",
        isAttr: !0,
        type: "Boolean",
        default: !0
      }
    ]
  },
  {
    name: "JobPriorized",
    isAbstract: !0,
    extends: [
      "bpmn:Process",
      "activiti:AsyncCapable"
    ],
    properties: [
      {
        name: "jobPriority",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "SignalEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:SignalEventDefinition"
    ],
    properties: [
      {
        name: "async",
        isAttr: !0,
        type: "Boolean",
        default: !1
      }
    ]
  },
  {
    name: "ErrorEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:ErrorEventDefinition"
    ],
    properties: [
      {
        name: "errorCodeVariable",
        isAttr: !0,
        type: "String"
      },
      {
        name: "errorMessageVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Error",
    isAbstract: !0,
    extends: [
      "bpmn:Error"
    ],
    properties: [
      {
        name: "activiti:errorMessage",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "PotentialStarter",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "resourceAssignmentExpression",
        type: "bpmn:ResourceAssignmentExpression"
      }
    ]
  },
  {
    name: "FormSupported",
    isAbstract: !0,
    extends: [
      "bpmn:StartEvent",
      "bpmn:UserTask"
    ],
    properties: [
      {
        name: "formHandlerClass",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formKey",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "TemplateSupported",
    isAbstract: !0,
    extends: [
      "bpmn:Process",
      "bpmn:FlowElement"
    ],
    properties: [
      {
        name: "modelerTemplate",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Initiator",
    isAbstract: !0,
    extends: [
      "bpmn:StartEvent"
    ],
    properties: [
      {
        name: "initiator",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ScriptTask",
    isAbstract: !0,
    extends: [
      "bpmn:ScriptTask"
    ],
    properties: [
      {
        name: "resultVariable",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Process",
    isAbstract: !0,
    extends: [
      "bpmn:Process"
    ],
    properties: [
      {
        name: "candidateStarterGroups",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateStarterUsers",
        isAttr: !0,
        type: "String"
      },
      {
        name: "versionTag",
        isAttr: !0,
        type: "String"
      },
      {
        name: "historyTimeToLive",
        isAttr: !0,
        type: "String"
      },
      {
        name: "isStartableInTasklist",
        isAttr: !0,
        type: "Boolean",
        default: !0
      },
      {
        name: "executionListener",
        isAbstract: !0,
        type: "Expression"
      }
    ]
  },
  {
    name: "EscalationEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:EscalationEventDefinition"
    ],
    properties: [
      {
        name: "escalationCodeVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "FormalExpression",
    isAbstract: !0,
    extends: [
      "bpmn:FormalExpression"
    ],
    properties: [
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "multiinstance_type",
    superClass: [
      "Element"
    ]
  },
  {
    name: "multiinstance_condition",
    superClass: [
      "Element"
    ]
  },
  {
    name: "Assignable",
    extends: [
      "bpmn:UserTask"
    ],
    properties: [
      {
        name: "userType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "assignee",
        isAttr: !0,
        type: "String"
      },
      {
        name: "assigneeName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateUsers",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateUsersName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateGroups",
        isAttr: !0,
        type: "String"
      },
      {
        name: "processInitiator",
        isAttr: !0,
        type: "String"
      },
      {
        name: "btnGroup",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formFieldList",
        isAttr: !0,
        type: "String"
      },
      {
        name: "dueDate",
        isAttr: !0,
        type: "String"
      },
      {
        name: "followUpDate",
        isAttr: !0,
        type: "String"
      },
      {
        name: "priority",
        isAttr: !0,
        type: "String"
      },
      {
        name: "multiinstance_condition",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "CallActivity",
    extends: [
      "bpmn:CallActivity"
    ],
    properties: [
      {
        name: "calledElementBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "calledElementVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "calledElementVersionTag",
        isAttr: !0,
        type: "String"
      },
      {
        name: "calledElementTenantId",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseRef",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "caseVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseTenantId",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableMappingClass",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableMappingDelegateExpression",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ServiceTaskLike",
    extends: [
      "bpmn:ServiceTask",
      "bpmn:BusinessRuleTask",
      "bpmn:SendTask",
      "bpmn:MessageEventDefinition"
    ],
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resultVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "DmnCapable",
    extends: [
      "bpmn:BusinessRuleTask"
    ],
    properties: [
      {
        name: "decisionRef",
        isAttr: !0,
        type: "String"
      },
      {
        name: "decisionRefBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "decisionRefVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "mapDecisionResult",
        isAttr: !0,
        type: "String",
        default: "resultList"
      },
      {
        name: "decisionRefTenantId",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ExternalCapable",
    extends: [
      "activiti:ServiceTaskLike"
    ],
    properties: [
      {
        name: "type",
        isAttr: !0,
        type: "String"
      },
      {
        name: "topic",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "TaskPriorized",
    extends: [
      "bpmn:Process",
      "activiti:ExternalCapable"
    ],
    properties: [
      {
        name: "taskPriority",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Properties",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "*"
      ]
    },
    properties: [
      {
        name: "values",
        type: "Property",
        isMany: !0
      }
    ]
  },
  {
    name: "Property",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "value",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "Connector",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "activiti:ServiceTaskLike"
      ]
    },
    properties: [
      {
        name: "inputOutput",
        type: "InputOutput"
      },
      {
        name: "connectorId",
        type: "String"
      }
    ]
  },
  {
    name: "InputOutput",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:FlowNode",
        "activiti:Connector"
      ]
    },
    properties: [
      {
        name: "inputOutput",
        type: "InputOutput"
      },
      {
        name: "connectorId",
        type: "String"
      },
      {
        name: "inputParameters",
        isMany: !0,
        type: "InputParameter"
      },
      {
        name: "outputParameters",
        isMany: !0,
        type: "OutputParameter"
      }
    ]
  },
  {
    name: "InputOutputParameter",
    properties: [
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      },
      {
        name: "definition",
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "InputOutputParameterDefinition",
    isAbstract: !0
  },
  {
    name: "List",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "items",
        isMany: !0,
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "Map",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "entries",
        isMany: !0,
        type: "Entry"
      }
    ]
  },
  {
    name: "Entry",
    properties: [
      {
        name: "key",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      },
      {
        name: "definition",
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "Value",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "id",
        isAttr: !0,
        type: "String"
      },
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Script",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "scriptFormat",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Field",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "activiti:ServiceTaskLike",
        "activiti:ExecutionListener",
        "activiti:TaskListener"
      ]
    },
    properties: [
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "expression",
        type: "String"
      },
      {
        name: "stringValue",
        isAttr: !0,
        type: "String"
      },
      {
        name: "string",
        type: "String"
      }
    ]
  },
  {
    name: "InputParameter",
    superClass: [
      "InputOutputParameter"
    ]
  },
  {
    name: "OutputParameter",
    superClass: [
      "InputOutputParameter"
    ]
  },
  {
    name: "Collectable",
    isAbstract: !0,
    extends: [
      "bpmn:MultiInstanceLoopCharacteristics"
    ],
    superClass: [
      "activiti:AsyncCapable"
    ],
    properties: [
      {
        name: "collection",
        isAttr: !0,
        type: "String"
      },
      {
        name: "elementVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "FailedJobRetryTimeCycle",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "activiti:AsyncCapable",
        "bpmn:MultiInstanceLoopCharacteristics"
      ]
    },
    properties: [
      {
        name: "body",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ExecutionListener",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:Task",
        "bpmn:ServiceTask",
        "bpmn:UserTask",
        "bpmn:BusinessRuleTask",
        "bpmn:ScriptTask",
        "bpmn:ReceiveTask",
        "bpmn:ManualTask",
        "bpmn:ExclusiveGateway",
        "bpmn:SequenceFlow",
        "bpmn:ParallelGateway",
        "bpmn:InclusiveGateway",
        "bpmn:EventBasedGateway",
        "bpmn:StartEvent",
        "bpmn:IntermediateCatchEvent",
        "bpmn:IntermediateThrowEvent",
        "bpmn:EndEvent",
        "bpmn:BoundaryEvent",
        "bpmn:CallActivity",
        "bpmn:SubProcess",
        "bpmn:Process"
      ]
    },
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "event",
        isAttr: !0,
        type: "String"
      },
      {
        name: "script",
        type: "Script"
      },
      {
        name: "fields",
        type: "Field",
        isMany: !0
      }
    ]
  },
  {
    name: "TaskListener",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "event",
        isAttr: !0,
        type: "String"
      },
      {
        name: "script",
        type: "Script"
      },
      {
        name: "fields",
        type: "Field",
        isMany: !0
      }
    ]
  },
  {
    name: "FormProperty",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:StartEvent",
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "type",
        type: "String",
        isAttr: !0
      },
      {
        name: "required",
        type: "String",
        isAttr: !0
      },
      {
        name: "readable",
        type: "String",
        isAttr: !0
      },
      {
        name: "writable",
        type: "String",
        isAttr: !0
      },
      {
        name: "variable",
        type: "String",
        isAttr: !0
      },
      {
        name: "expression",
        type: "String",
        isAttr: !0
      },
      {
        name: "datePattern",
        type: "String",
        isAttr: !0
      },
      {
        name: "default",
        type: "String",
        isAttr: !0
      },
      {
        name: "values",
        type: "Value",
        isMany: !0
      }
    ]
  },
  {
    name: "assignee",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "type",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isAttr: !0,
        type: "String"
      },
      {
        name: "name",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "button",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "nodeButtonCode",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeButtonName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "id",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormPath",
        isAttr: !0,
        type: "String"
      },
      {
        name: "modalKey",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormEditPath",
        isAttr: !0,
        type: "String"
      },
      {
        name: "whetherUpdate",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "FormField",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "label",
        type: "String",
        isAttr: !0
      },
      {
        name: "type",
        type: "String",
        isAttr: !0
      },
      {
        name: "datePattern",
        type: "String",
        isAttr: !0
      },
      {
        name: "defaultValue",
        type: "String",
        isAttr: !0
      },
      {
        name: "properties",
        type: "Properties"
      },
      {
        name: "validation",
        type: "Validation"
      },
      {
        name: "values",
        type: "Value",
        isMany: !0
      }
    ]
  },
  {
    name: "Validation",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "constraints",
        type: "Constraint",
        isMany: !0
      }
    ]
  },
  {
    name: "Constraint",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "config",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "ConditionalEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:ConditionalEventDefinition"
    ],
    properties: [
      {
        name: "variableName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableEvent",
        isAttr: !0,
        type: "String"
      }
    ]
  }
], Ea = [], Ke = {
  name: va,
  uri: ya,
  prefix: ba,
  xml: ga,
  associations: Sa,
  types: Ca,
  emumerations: Ea
}, wa = "Flowable", ka = "http://flowable.org/bpmn", xa = "flowable", Aa = {
  tagAlias: "lowerCase"
}, ha = [], _a = [
  {
    name: "Definitions",
    isAbstract: !0,
    extends: [
      "bpmn:Definitions"
    ],
    properties: [
      {
        name: "diagramRelationId",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "InOutBinding",
    superClass: [
      "Element"
    ],
    isAbstract: !0,
    properties: [
      {
        name: "source",
        isAttr: !0,
        type: "String"
      },
      {
        name: "sourceExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "target",
        isAttr: !0,
        type: "String"
      },
      {
        name: "businessKey",
        isAttr: !0,
        type: "String"
      },
      {
        name: "local",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "variables",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "In",
    superClass: [
      "InOutBinding"
    ],
    meta: {
      allowedIn: [
        "bpmn:CallActivity"
      ]
    }
  },
  {
    name: "Out",
    superClass: [
      "InOutBinding"
    ],
    meta: {
      allowedIn: [
        "bpmn:CallActivity"
      ]
    }
  },
  {
    name: "AsyncCapable",
    isAbstract: !0,
    extends: [
      "bpmn:Activity",
      "bpmn:Gateway",
      "bpmn:Event"
    ],
    properties: [
      {
        name: "async",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "asyncBefore",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "asyncAfter",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "exclusive",
        isAttr: !0,
        type: "Boolean",
        default: !0
      }
    ]
  },
  {
    name: "JobPriorized",
    isAbstract: !0,
    extends: [
      "bpmn:Process",
      "flowable:AsyncCapable"
    ],
    properties: [
      {
        name: "jobPriority",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "SignalEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:SignalEventDefinition"
    ],
    properties: [
      {
        name: "async",
        isAttr: !0,
        type: "Boolean",
        default: !1
      },
      {
        name: "signalRefList",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ErrorEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:ErrorEventDefinition"
    ],
    properties: [
      {
        name: "errorCodeVariable",
        isAttr: !0,
        type: "String"
      },
      {
        name: "errorMessageVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Error",
    isAbstract: !0,
    extends: [
      "bpmn:Error"
    ],
    properties: [
      {
        name: "flowable:errorMessage",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "PotentialStarter",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "resourceAssignmentExpression",
        type: "bpmn:ResourceAssignmentExpression"
      }
    ]
  },
  {
    name: "UserTask",
    isAbstract: !0,
    extends: [
      "bpmn:UserTask"
    ],
    properties: [
      {
        name: "timerEventDefinition",
        type: "Expression"
      },
      {
        name: "multiInstanceLoopCharacteristics",
        type: "MultiInstanceLoopCharacteristics"
      }
    ]
  },
  {
    name: "StartEvent",
    isAbstract: !0,
    extends: [
      "bpmn:StartEvent"
    ],
    properties: [
      {
        name: "timerEventDefinition",
        type: "Expression"
      }
    ]
  },
  {
    name: "timerEventDefinition",
    properties: [
      {
        name: "'xsi:type'",
        type: "String"
      }
    ]
  },
  {
    name: "FormSupported",
    isAbstract: !0,
    extends: [
      "bpmn:StartEvent",
      "bpmn:UserTask"
    ],
    properties: [
      {
        name: "formHandlerClass",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formKey",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formModuleType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formDesignUrl",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formDesignDetailUrl",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormUpdatePathUrl",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormSavePathUrl",
        isAttr: !0,
        type: "String"
      },
      {
        name: "formEditable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "TemplateSupported",
    isAbstract: !0,
    extends: [
      "bpmn:Process",
      "bpmn:FlowElement"
    ],
    properties: [
      {
        name: "modelerTemplate",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Initiator",
    isAbstract: !0,
    extends: [
      "bpmn:StartEvent"
    ],
    properties: [
      {
        name: "initiator",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ScriptTask",
    isAbstract: !0,
    extends: [
      "bpmn:ScriptTask"
    ],
    properties: [
      {
        name: "resultVariable",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Process",
    isAbstract: !0,
    extends: [
      "bpmn:Process"
    ],
    properties: [
      {
        name: "candidateStarterGroups",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateStarterGroupsName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateStarterUsers",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateStarterUsersName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "department",
        isAttr: !0,
        type: "String"
      },
      {
        name: "authType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "versionTag",
        isAttr: !0,
        type: "String"
      },
      {
        name: "historyTimeToLive",
        isAttr: !0,
        type: "String"
      },
      {
        name: "isStartableInTasklist",
        isAttr: !0,
        type: "Boolean",
        default: !0
      },
      {
        name: "executionListener",
        isAbstract: !0,
        type: "Expression"
      }
    ]
  },
  {
    name: "EscalationEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:EscalationEventDefinition"
    ],
    properties: [
      {
        name: "escalationCodeVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "FormalExpression",
    isAbstract: !0,
    extends: [
      "bpmn:FormalExpression"
    ],
    properties: [
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "multiinstance_type",
    superClass: [
      "Element"
    ]
  },
  {
    name: "multiinstance_condition",
    superClass: [
      "Element"
    ]
  },
  {
    name: "Assignable",
    extends: [
      "bpmn:UserTask"
    ],
    properties: [
      {
        name: "userType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "assignee",
        isAttr: !0,
        type: "String"
      },
      {
        name: "assigneeName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateUsers",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateUsersName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateGroups",
        isAttr: !0,
        type: "String"
      },
      {
        name: "candidateGroupsName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "processInitiator",
        isAttr: !0,
        type: "String"
      },
      {
        name: "btnGroup",
        isAttr: !0,
        type: "list"
      },
      {
        name: "formFieldList",
        isAttr: !0,
        type: "String"
      },
      {
        name: "dueDate",
        isAttr: !0,
        type: "String"
      },
      {
        name: "followUpDate",
        isAttr: !0,
        type: "String"
      },
      {
        name: "priority",
        isAttr: !0,
        type: "String"
      },
      {
        name: "skipExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "multiinstance_condition",
        isAttr: !0,
        type: "String"
      },
      {
        name: "notification",
        isAttr: !0,
        type: "String"
      },
      {
        name: "department",
        isAttr: !0,
        type: "String"
      },
      {
        name: "departmentName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "executionListener",
        isAbstract: !0,
        type: "Expression"
      }
    ]
  },
  {
    name: "CallActivity",
    extends: [
      "bpmn:CallActivity"
    ],
    properties: [
      {
        name: "calledElementBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "calledElementVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "calledElementVersionTag",
        isAttr: !0,
        type: "String"
      },
      {
        name: "calledElementTenantId",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseRef",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "caseVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "caseTenantId",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableMappingClass",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableMappingDelegateExpression",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ServiceTaskLike",
    extends: [
      "bpmn:ServiceTask",
      "bpmn:BusinessRuleTask",
      "bpmn:SendTask",
      "bpmn:MessageEventDefinition"
    ],
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resultVariable",
        isAttr: !0,
        type: "String"
      },
      {
        name: "rules",
        isAttr: !0,
        type: "String"
      },
      {
        name: "ruleVariablesInput",
        isAttr: !0,
        type: "String"
      },
      {
        name: "exclude",
        isAttr: !0,
        type: "String"
      },
      {
        name: "autoStoreVariables",
        isAttr: !0,
        type: "String"
      },
      {
        name: "triggerable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "DmnCapable",
    extends: [
      "bpmn:BusinessRuleTask"
    ],
    properties: [
      {
        name: "decisionRef",
        isAttr: !0,
        type: "String"
      },
      {
        name: "decisionRefBinding",
        isAttr: !0,
        type: "String",
        default: "latest"
      },
      {
        name: "decisionRefVersion",
        isAttr: !0,
        type: "String"
      },
      {
        name: "mapDecisionResult",
        isAttr: !0,
        type: "String",
        default: "resultList"
      },
      {
        name: "decisionRefTenantId",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ExternalCapable",
    extends: [
      "flowable:ServiceTaskLike"
    ],
    properties: [
      {
        name: "type",
        isAttr: !0,
        type: "String"
      },
      {
        name: "topic",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "TaskPriorized",
    extends: [
      "bpmn:Process",
      "flowable:ExternalCapable"
    ],
    properties: [
      {
        name: "taskPriority",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Properties",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "*"
      ]
    },
    properties: [
      {
        name: "values",
        type: "Property",
        isMany: !0
      }
    ]
  },
  {
    name: "Property",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "value",
        type: "String",
        isAttr: !0
      },
      {
        name: "documentation",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "Connector",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "flowable:ServiceTaskLike"
      ]
    },
    properties: [
      {
        name: "inputOutput",
        type: "InputOutput"
      },
      {
        name: "connectorId",
        type: "String"
      }
    ]
  },
  {
    name: "InputOutput",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:FlowNode",
        "flowable:Connector"
      ]
    },
    properties: [
      {
        name: "inputOutput",
        type: "InputOutput"
      },
      {
        name: "connectorId",
        type: "String"
      },
      {
        name: "inputParameters",
        isMany: !0,
        type: "InputParameter"
      },
      {
        name: "outputParameters",
        isMany: !0,
        type: "OutputParameter"
      }
    ]
  },
  {
    name: "InputOutputParameter",
    properties: [
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      },
      {
        name: "definition",
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "InputOutputParameterDefinition",
    isAbstract: !0
  },
  {
    name: "List",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "items",
        isMany: !0,
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "Map",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "entries",
        isMany: !0,
        type: "Entry"
      }
    ]
  },
  {
    name: "Entry",
    properties: [
      {
        name: "key",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      },
      {
        name: "definition",
        type: "InputOutputParameterDefinition"
      }
    ]
  },
  {
    name: "Value",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "id",
        isAttr: !0,
        type: "String"
      },
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Script",
    superClass: [
      "InputOutputParameterDefinition"
    ],
    properties: [
      {
        name: "scriptFormat",
        isAttr: !0,
        type: "String"
      },
      {
        name: "resource",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Field",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "flowable:ServiceTaskLike",
        "flowable:ExecutionListener",
        "flowable:TaskListener"
      ]
    },
    properties: [
      {
        name: "name",
        isAttr: !0,
        type: "String"
      },
      {
        name: "expression",
        type: "String"
      },
      {
        name: "stringValue",
        isAttr: !0,
        type: "String"
      },
      {
        name: "string",
        type: "String"
      }
    ]
  },
  {
    name: "InputParameter",
    superClass: [
      "InputOutputParameter"
    ]
  },
  {
    name: "OutputParameter",
    superClass: [
      "InputOutputParameter"
    ]
  },
  {
    name: "Collectable",
    isAbstract: !0,
    extends: [
      "bpmn:MultiInstanceLoopCharacteristics"
    ],
    superClass: [
      "flowable:AsyncCapable"
    ],
    properties: [
      {
        name: "collection",
        isAttr: !0,
        type: "String"
      },
      {
        name: "elementVariable",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "SequenceFlow",
    superClass: [
      "FlowElement"
    ],
    properties: [
      {
        name: "isImmediate",
        isAttr: !0,
        type: "Boolean"
      },
      {
        name: "conditionExpression",
        type: "Expression"
      },
      {
        name: "sourceRef",
        type: "FlowNode",
        isAttr: !0,
        isReference: !0
      },
      {
        name: "targetRef",
        type: "FlowNode",
        isAttr: !0,
        isReference: !0
      },
      {
        name: "conditionType",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "MultiInstanceLoopCharacteristics",
    superClass: [
      "LoopCharacteristics"
    ],
    properties: [
      {
        name: "isSequential",
        default: !1,
        isAttr: !0,
        type: "Boolean"
      },
      {
        name: "behavior",
        type: "MultiInstanceBehavior",
        default: "All",
        isAttr: !0
      },
      {
        name: "loopCardinality",
        type: "Expression",
        xml: {
          serialize: "xsi:type"
        }
      },
      {
        name: "loopDataInputRef",
        type: "ItemAwareElement",
        isReference: !0
      },
      {
        name: "loopDataOutputRef",
        type: "ItemAwareElement",
        isReference: !0
      },
      {
        name: "inputDataItem",
        type: "DataInput",
        xml: {
          serialize: "property"
        }
      },
      {
        name: "outputDataItem",
        type: "DataOutput",
        xml: {
          serialize: "property"
        }
      },
      {
        name: "complexBehaviorDefinition",
        type: "ComplexBehaviorDefinition",
        isMany: !0
      },
      {
        name: "completionCondition",
        type: "Expression",
        xml: {
          serialize: "xsi:type"
        }
      },
      {
        name: "oneBehaviorEventRef",
        type: "EventDefinition",
        isAttr: !0,
        isReference: !0
      },
      {
        name: "noneBehaviorEventRef",
        type: "EventDefinition",
        isAttr: !0,
        isReference: !0
      }
    ]
  },
  {
    name: "FailedJobRetryTimeCycle",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "flowable:AsyncCapable",
        "bpmn:MultiInstanceLoopCharacteristics"
      ]
    },
    properties: [
      {
        name: "body",
        isBody: !0,
        type: "String"
      }
    ]
  },
  {
    name: "ExecutionListener",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:Task",
        "bpmn:ServiceTask",
        "bpmn:UserTask",
        "bpmn:BusinessRuleTask",
        "bpmn:ScriptTask",
        "bpmn:ReceiveTask",
        "bpmn:ManualTask",
        "bpmn:ExclusiveGateway",
        "bpmn:SequenceFlow",
        "bpmn:ParallelGateway",
        "bpmn:InclusiveGateway",
        "bpmn:EventBasedGateway",
        "bpmn:StartEvent",
        "bpmn:IntermediateCatchEvent",
        "bpmn:IntermediateThrowEvent",
        "bpmn:EndEvent",
        "bpmn:BoundaryEvent",
        "bpmn:CallActivity",
        "bpmn:SubProcess",
        "bpmn:Process"
      ]
    },
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "event",
        isAttr: !0,
        type: "String"
      },
      {
        name: "script",
        type: "Script"
      },
      {
        name: "fields",
        type: "Field",
        isMany: !0
      },
      {
        name: "conditionType",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "Assignee",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "type",
        isAttr: !0,
        type: "String"
      },
      {
        name: "value",
        isAttr: !0,
        type: "String"
      },
      {
        name: "name",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "Button",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "nodeButtonCode",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeButtonName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "id",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormPath",
        isAttr: !0,
        type: "String"
      },
      {
        name: "modalKey",
        isAttr: !0,
        type: "String"
      },
      {
        name: "nodeFormEditPath",
        isAttr: !0,
        type: "String"
      },
      {
        name: "whetherUpdate",
        isAttr: !0,
        type: "String"
      }
    ]
  },
  {
    name: "TaskListener",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "expression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "class",
        isAttr: !0,
        type: "String"
      },
      {
        name: "delegateExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "event",
        isAttr: !0,
        type: "String"
      },
      {
        name: "script",
        type: "Script"
      },
      {
        name: "fields",
        type: "Field",
        isMany: !0
      }
    ]
  },
  {
    name: "FormProperty",
    superClass: [
      "Element"
    ],
    meta: {
      allowedIn: [
        "bpmn:StartEvent",
        "bpmn:UserTask"
      ]
    },
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "filed",
        type: "String",
        isAttr: !0
      },
      {
        name: "filedName",
        type: "String",
        isAttr: !0
      },
      {
        name: "isEdit",
        type: "String",
        isAttr: !0
      },
      {
        name: "isLook",
        type: "String",
        isAttr: !0
      },
      {
        name: "tableDesc",
        type: "String",
        isAttr: !0
      },
      {
        name: "tableForm",
        type: "String",
        isAttr: !0
      },
      {
        name: "tableName",
        type: "String",
        isAttr: !0
      },
      {
        name: "modalKey",
        type: "String",
        isAttr: !0
      },
      {
        name: "type",
        type: "String",
        isAttr: !0
      },
      {
        name: "required",
        type: "String",
        isAttr: !0
      },
      {
        name: "readable",
        type: "String",
        isAttr: !0
      },
      {
        name: "writable",
        type: "String",
        isAttr: !0
      },
      {
        name: "variable",
        type: "String",
        isAttr: !0
      },
      {
        name: "expression",
        type: "String",
        isAttr: !0
      },
      {
        name: "datePattern",
        type: "String",
        isAttr: !0
      },
      {
        name: "default",
        type: "String",
        isAttr: !0
      },
      {
        name: "values",
        type: "Value",
        isMany: !0
      }
    ]
  },
  {
    name: "FormField",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "id",
        type: "String",
        isAttr: !0
      },
      {
        name: "label",
        type: "String",
        isAttr: !0
      },
      {
        name: "type",
        type: "String",
        isAttr: !0
      },
      {
        name: "datePattern",
        type: "String",
        isAttr: !0
      },
      {
        name: "defaultValue",
        type: "String",
        isAttr: !0
      },
      {
        name: "properties",
        type: "Properties"
      },
      {
        name: "validation",
        type: "Validation"
      },
      {
        name: "values",
        type: "Value",
        isMany: !0
      }
    ]
  },
  {
    name: "Validation",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "constraints",
        type: "Constraint",
        isMany: !0
      }
    ]
  },
  {
    name: "Constraint",
    superClass: [
      "Element"
    ],
    properties: [
      {
        name: "name",
        type: "String",
        isAttr: !0
      },
      {
        name: "config",
        type: "String",
        isAttr: !0
      }
    ]
  },
  {
    name: "ConditionalEventDefinition",
    isAbstract: !0,
    extends: [
      "bpmn:ConditionalEventDefinition"
    ],
    properties: [
      {
        name: "variableName",
        isAttr: !0,
        type: "String"
      },
      {
        name: "variableEvent",
        isAttr: !0,
        type: "String"
      },
      {
        name: "conditionalExpressionType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "conditionalExpression",
        isAttr: !0,
        type: "String"
      },
      {
        name: "conditionalScriptType",
        isAttr: !0,
        type: "String"
      },
      {
        name: "conditionalScript",
        isAttr: !0,
        type: "String"
      }
    ]
  }
], Ta = [], Je = {
  name: wa,
  uri: ka,
  prefix: xa,
  xml: Aa,
  associations: ha,
  types: _a,
  emumerations: Ta
}, Pa = { class: "main" }, Da = { class: "bpmn-viewer" }, Fa = { class: "bpmn-viewer-container" }, Na = /* @__PURE__ */ Object.assign({ name: "CBpmn" }, {
  __name: "bpmn",
  props: {
    product: String,
    formFeildList: Array,
    isEdit: Boolean,
    isInit: Boolean
  },
  emits: ["close", "bpmSave", "saveDraft"],
  setup(U, { emit: q }) {
    const u = U, s = q, h = o(null), S = o(null), _ = o(null), C = o(null), A = o(""), N = o({});
    o([]);
    const p = o(1);
    let b = null;
    const m = (f) => {
      N.value.name = f;
    }, y = () => {
      let f = (/* @__PURE__ */ new Date()).getTime();
      A.value = Ie.initTemplate(f), N.value = {
        id: "process" + f,
        key: "process" + f,
        name: "流程" + f,
        xml: A.value,
        permissionType: "all"
      };
    }, R = () => {
      let f = G();
      b = S.value;
      var g = {
        translate: ["value", ze]
      };
      C.value = new Ve({
        container: b,
        additionalModules: [
          g,
          qe
        ],
        moddleExtensions: f
      }), M(A.value);
    }, M = (f) => {
      C.value.importXML(f).then(() => {
        D();
      });
    }, K = (f) => {
      const g = new FileReader();
      return g.readAsText(f, "utf-8"), g.onload = () => {
        P(g.result);
      }, !1;
    }, P = async (f) => {
      f = f.replace(/<!\[CDATA\[(.+)]]>/g, "&lt;![CDATA[$1]]&gt;"), f = f.replace(/&#34;/g, '"');
      try {
        await C.value.importXML(f);
      } catch (g) {
        console.error(g.message, g.warnings);
      }
    }, v = () => C.value.getDefinitions().rootElements[0], r = (f, g, B) => {
      var X = document.createElement("a"), d = window.URL.createObjectURL(
        new Blob([g], { type: B })
      );
      X.href = d, X.download = f, X.click(), window.URL.revokeObjectURL(d);
    }, L = async () => {
      try {
        let { xml: f } = await C.value.saveXML({ format: !0 });
        return f = f.replace(/&lt;/g, "<"), f = f.replace(/&gt;/g, ">"), r(
          `${v().name}.xml`,
          f,
          "application/xml"
        ), f;
      } catch {
      }
    }, T = async () => {
      try {
        const { svg: f } = await C.value.saveSVG({
          format: !0
        });
        return r(
          v().name,
          f,
          "image/svg+xml"
        ), f;
      } catch {
      }
    }, c = () => {
      p.value = C.value.get("canvas").zoom("fit-viewport");
      const f = document.querySelector(".main .viewport").getBBox(), g = C.value.get("canvas").viewbox(), B = {
        x: f.x + f.width / 2 - 65,
        y: f.y + f.height / 2
      };
      C.value.get("canvas").viewbox({
        x: B.x - g.width / 2,
        y: B.y - g.height / 2,
        width: g.width,
        height: g.height
      }), p.value = f.width / g.width * 1.8;
    }, w = (f) => {
      let g = _.value.getFormData(), B = {
        processId: g.id,
        processKey: g.key,
        processName: g.name,
        description: g.description,
        xml: f,
        formBtnList: g.formBtnList,
        formFieldList: g.formFieldList,
        formNoticeList: g.formNoticeList,
        permissionType: g.permissionType,
        permissionValue: g.permissionValue
      };
      s("bpmSave", B);
    }, a = (f) => {
      let g = N.value;
      f.procId = g.key, f.name = g.name, s("saveDraft", f);
    }, E = () => {
      let f = document.getElementsByClassName(
        "djs-direct-editing-parent"
      )[0];
      f && (f.style.display = "none");
      let g = (/* @__PURE__ */ new Date()).getTime();
      A.value = Ie.initTemplate(g), N.value = {
        id: "process" + g,
        key: "process" + g,
        name: "流程" + g,
        xml: A.value
      }, M(A.value);
    }, G = () => {
      let f = {};
      return u.product == "flowable" && (f = {
        flowable: Je
      }), u.product == "activiti" && (f = {
        activiti: Ke
      }), f;
    }, D = () => {
      try {
        const f = b.querySelector(".djs-palette");
        if (!f) return;
        const g = f.querySelector(".djs-palette-entries");
        if (!g) return;
        const B = g.children;
        B[4] && (B[4].style.display = "none"), B[5] && (B[5].style.display = "none"), B[7] && (B[7].style.display = "none");
      } catch {
      }
    };
    return Ce(() => {
      y(), R();
    }), (f, g) => (x(), H("div", Pa, [
      J("div", Da, [
        e(mt, {
          ref_key: "header",
          ref: h,
          class: "bpmn-viewer-header",
          processData: N.value,
          modeler: C.value,
          onSave: w,
          onRestart: E,
          onHandleExportSvg: T,
          onHandleExportBpmn: L,
          onSaveDraft: a,
          onFitViewport: c,
          onOpenBpmn: K,
          onClose: g[0] || (g[0] = () => {
            f.$emit("close");
          })
        }, null, 8, ["processData", "modeler"]),
        J("div", Fa, [
          J("div", {
            class: "bpmn-viewer-content",
            ref_key: "bpmnViewer",
            ref: S
          }, null, 512)
        ])
      ]),
      C.value ? (x(), W(fa, {
        key: 0,
        ref_key: "bpmnPanel",
        ref: _,
        modeler: C.value,
        process: N.value,
        isEdit: U.isEdit,
        isInit: U.isInit,
        onUpdateProcesName: m
      }, null, 8, ["modeler", "process", "isEdit", "isInit"])) : le("", !0)
    ]));
  }
}), La = /* @__PURE__ */ ke(Na, [["__scopeId", "data-v-64caf00c"]]), Ba = { class: "custom-properties" }, Ua = { class: "custom-properties__header" }, Ia = /* @__PURE__ */ Oe({
  name: "BpmnEditorProperties",
  __name: "bpmn-editor-properties",
  props: {
    businessObject: {
      type: Object,
      default: () => ({})
    },
    roleList: {
      type: Array,
      default: () => []
    }
  },
  emits: ["change"],
  setup(U, { emit: q }) {
    const u = U, s = q, h = be(() => !Object.keys(u.businessObject).length), S = o({});
    Z(
      () => u.businessObject,
      (C) => {
        S.value = C;
      }
    );
    const _ = () => {
      s("change", S.value);
    };
    return (C, A) => {
      var R;
      const N = O("c-input"), p = O("el-form-item"), b = O("el-option"), m = O("c-select"), y = O("el-form");
      return x(), H("div", Ba, [
        J("div", Ua, se((R = S.value) == null ? void 0 : R.name), 1),
        e(y, {
          class: "custom-properties__content",
          model: S.value,
          "label-position": "top"
        }, {
          default: t(() => [
            e(p, {
              label: "流程名称",
              prop: "name",
              placeholder: "请输入流程名称"
            }, {
              default: t(() => [
                e(N, {
                  modelValue: S.value.name,
                  "onUpdate:modelValue": A[0] || (A[0] = (M) => S.value.name = M),
                  disabled: h.value,
                  onBlur: _
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            e(p, { label: "流程Id" }, {
              default: t(() => [
                e(N, {
                  value: S.value.id,
                  disabled: ""
                }, null, 8, ["value"])
              ]),
              _: 1
            }),
            e(p, { label: "审核角色" }, {
              default: t(() => [
                e(m, {
                  modelValue: S.value.assignee,
                  "onUpdate:modelValue": A[1] || (A[1] = (M) => S.value.assignee = M),
                  disabled: h.value,
                  placeholder: "请选择审核角色",
                  onChange: _
                }, {
                  default: t(() => [
                    (x(!0), H(ee, null, we(U.roleList, (M) => (x(), W(b, {
                      key: M.id,
                      label: M.name,
                      value: M.id
                    }, null, 8, ["label", "value"]))), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model"])
      ]);
    };
  }
}), Oa = /* @__PURE__ */ ke(Ia, [["__scopeId", "data-v-708093bc"]]);
let Va = `
      <bpmn2:definitions xmlns:bpmn2="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="sample-diagram" targetNamespace="http://bpmn.io/schema/bpmn" xsi:schemaLocation="http://www.omg.org/spec/BPMN/20100524/MODEL BPMN20.xsd">
        <bpmn2:process id="process{str}" name="流程{str}" isExecutable="true">
          <bpmn2:startEvent id="StartEvent_1" name="开始" />
          <bpmn2:userTask id="UserTask_1" name="提交申请" />
          <bpmn2:userTask id="UserTask_2" name="审批" />
          <bpmn2:exclusiveGateway id="Gateway_1" name="是否通过" />
          <bpmn2:serviceTask id="ServiceTask_1" name="通过处理" />
          <bpmn2:serviceTask id="ServiceTask_2" name="驳回处理" />
          <bpmn2:exclusiveGateway id="Gateway_2" name="汇合" />
          <bpmn2:endEvent id="EndEvent_1" name="结束" />
          <bpmn2:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="UserTask_1" />
          <bpmn2:sequenceFlow id="Flow_2" sourceRef="UserTask_1" targetRef="UserTask_2" />
          <bpmn2:sequenceFlow id="Flow_3" sourceRef="UserTask_2" targetRef="Gateway_1" />
          <bpmn2:sequenceFlow id="Flow_4" sourceRef="Gateway_1" targetRef="ServiceTask_1" name="通过">
            <bpmn2:conditionExpression xsi:type="bpmn2:tFormalExpression">\${pass}</bpmn2:conditionExpression>
          </bpmn2:sequenceFlow>
          <bpmn2:sequenceFlow id="Flow_5" sourceRef="Gateway_1" targetRef="ServiceTask_2" name="驳回">
            <bpmn2:conditionExpression xsi:type="bpmn2:tFormalExpression">\${!pass}</bpmn2:conditionExpression>
          </bpmn2:sequenceFlow>
          <bpmn2:sequenceFlow id="Flow_6" sourceRef="ServiceTask_1" targetRef="Gateway_2" />
          <bpmn2:sequenceFlow id="Flow_7" sourceRef="ServiceTask_2" targetRef="Gateway_2" />
          <bpmn2:sequenceFlow id="Flow_8" sourceRef="Gateway_2" targetRef="EndEvent_1" />
        </bpmn2:process>
        <bpmndi:BPMNDiagram id="BPMNDiagram_1">
          <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="process{str}">
            <bpmndi:BPMNShape id="StartEvent_1_di" bpmnElement="StartEvent_1">
              <dc:Bounds x="80" y="232" width="36" height="36" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="UserTask_1_di" bpmnElement="UserTask_1">
              <dc:Bounds x="180" y="210" width="100" height="80" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="UserTask_2_di" bpmnElement="UserTask_2">
              <dc:Bounds x="340" y="210" width="100" height="80" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="Gateway_1_di" bpmnElement="Gateway_1">
              <dc:Bounds x="500" y="225" width="50" height="50" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="ServiceTask_1_di" bpmnElement="ServiceTask_1">
              <dc:Bounds x="630" y="100" width="100" height="80" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="ServiceTask_2_di" bpmnElement="ServiceTask_2">
              <dc:Bounds x="630" y="320" width="100" height="80" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="Gateway_2_di" bpmnElement="Gateway_2">
              <dc:Bounds x="800" y="225" width="50" height="50" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNShape id="EndEvent_1_di" bpmnElement="EndEvent_1">
              <dc:Bounds x="910" y="232" width="36" height="36" />
            </bpmndi:BPMNShape>
            <bpmndi:BPMNEdge id="Flow_1_di" bpmnElement="Flow_1">
              <di:waypoint x="116" y="250" />
              <di:waypoint x="180" y="250" />
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_2_di" bpmnElement="Flow_2">
              <di:waypoint x="280" y="250" />
              <di:waypoint x="340" y="250" />
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_3_di" bpmnElement="Flow_3">
              <di:waypoint x="440" y="250" />
              <di:waypoint x="500" y="250" />
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_4_di" bpmnElement="Flow_4">
              <di:waypoint x="525" y="225" />
              <di:waypoint x="525" y="140" />
              <di:waypoint x="630" y="140" />
              <bpmndi:BPMNLabel>
                <dc:Bounds x="540" y="155" width="22" height="14" />
              </bpmndi:BPMNLabel>
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_5_di" bpmnElement="Flow_5">
              <di:waypoint x="525" y="275" />
              <di:waypoint x="525" y="360" />
              <di:waypoint x="630" y="360" />
              <bpmndi:BPMNLabel>
                <dc:Bounds x="540" y="375" width="22" height="14" />
              </bpmndi:BPMNLabel>
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_6_di" bpmnElement="Flow_6">
              <di:waypoint x="730" y="140" />
              <di:waypoint x="800" y="140" />
              <di:waypoint x="800" y="225" />
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_7_di" bpmnElement="Flow_7">
              <di:waypoint x="730" y="360" />
              <di:waypoint x="800" y="360" />
              <di:waypoint x="800" y="275" />
            </bpmndi:BPMNEdge>
            <bpmndi:BPMNEdge id="Flow_8_di" bpmnElement="Flow_8">
              <di:waypoint x="850" y="250" />
              <di:waypoint x="910" y="250" />
            </bpmndi:BPMNEdge>
          </bpmndi:BPMNPlane>
        </bpmndi:BPMNDiagram>
      </bpmn2:definitions>`;
const Ma = {
  initTemplate: function(U) {
    return Va.replace(/{str}/g, U);
  }
}, $a = { class: "flex-wrap bpmn-editor" }, Ra = /* @__PURE__ */ Oe({
  name: "CBpmnEditor",
  __name: "bpmn-editor",
  props: {
    xml: {
      type: String,
      default: ""
    },
    propsWidth: {
      type: String,
      default: "320px"
    },
    roleList: {
      type: Array,
      default: () => []
    },
    product: {
      type: String,
      default: ""
    }
  },
  setup(U, { expose: q }) {
    const u = U;
    let s;
    const h = o(null);
    let S;
    const _ = o({}), C = {
      translate: ["value", ze]
    }, A = () => {
      const c = {};
      return u.product === "flowable" && (c.flowable = Je), u.product === "activiti" && (c.activiti = Ke), c;
    }, N = () => {
      s = new Ve({
        container: "#bpmn-canvas",
        additionalModules: [dt, C, qe],
        moddleExtensions: A()
      }), s.on("selection.changed", (c) => {
        const w = c && c.newSelection && c.newSelection[0];
        if (w && w.type === "bpmn:UserTask") {
          S = w;
          const { name: a, id: E, $attrs: G } = w.businessObject;
          _.value = { name: a, id: E, assignee: G == null ? void 0 : G["camunda:assignee"] };
        } else
          S = null, _.value = {};
      }), b(u.xml);
    }, p = () => {
      var G;
      const c = s == null ? void 0 : s.get("canvas");
      if (!c)
        return;
      c.zoom("fit-viewport");
      const w = (G = document.querySelector(".main .viewport")) == null ? void 0 : G.getBBox();
      if (!w)
        return;
      const a = c.viewbox(), E = {
        x: w.x + w.width / 2 + 340,
        y: w.y + w.height / 2
      };
      c.viewbox({
        x: E.x - a.width / 2,
        y: E.y - a.height / 2,
        width: a.width,
        height: a.height
      });
    }, b = async (c) => {
      if (!c || !s) {
        const w = Ma.initTemplate((/* @__PURE__ */ new Date()).getTime());
        try {
          await s.importXML(w);
        } catch {
          s.createDiagram();
        }
        p(), r();
        return;
      }
      try {
        await s.importXML(c), p();
      } catch {
        s.createDiagram(), p();
      }
    };
    Z(
      () => u.xml,
      (c) => {
        c && b(c);
      }
    );
    const m = async ({ name: c, assignee: w }) => {
      if (!S)
        return !1;
      (s == null ? void 0 : s.get("modeling")).updateProperties(S, {
        name: c,
        "camunda:assignee": w
      });
    }, y = o(!0), R = () => {
      var c;
      return !!((c = h.value) != null && c.querySelector(".bts-token"));
    }, M = () => {
      const c = s == null ? void 0 : s.get("simulator"), w = s == null ? void 0 : s.get("elementRegistry"), a = w == null ? void 0 : w.filter((G) => G.type === "bpmn:StartEvent")[0], E = a ? c == null ? void 0 : c.findSubscriptions({ element: a }) : [];
      E != null && E.length && (c == null || c.trigger({ event: E[0].event, scope: E[0].scope }));
    };
    let K = "";
    const P = () => {
      var E, G, D, f;
      const c = s == null ? void 0 : s.get("pauseSimulation"), w = c == null ? void 0 : c.paletteEntry;
      w && !K && (K = w.innerHTML), c == null || c.activate(), w && (w.innerHTML = K, w.classList.remove("active")), c && (c.isPaused = !0), (D = (G = (E = s == null ? void 0 : s.get("canvas")) == null ? void 0 : E.getContainer()) == null ? void 0 : G.parentNode) == null || D.classList.remove("paused");
      const a = (f = h.value) == null ? void 0 : f.querySelector('.bts-palette .bts-entry[title="Reset Simulation"]');
      a == null || a.classList.remove("disabled");
    }, v = () => {
      var a, E;
      const c = (a = s == null ? void 0 : s.get("pauseSimulation")) == null ? void 0 : a.paletteEntry;
      c && !c.dataset.btsStartHooked && (c.dataset.btsStartHooked = "1", c.addEventListener("click", () => {
        R() || M();
      }));
      const w = (E = h.value) == null ? void 0 : E.querySelector('.bts-palette .bts-entry[title="Reset Simulation"]');
      w && !w.dataset.btsStartHooked && (w.dataset.btsStartHooked = "1", w.addEventListener("click", () => {
        R() || M();
      }));
    }, r = () => {
      s == null || s.get("toggleMode").toggleMode(), P(), v(), y.value = !0;
    }, L = () => {
      s == null || s.get("toggleMode").toggleMode(), y.value = !y.value, y.value && (P(), v());
    }, T = async () => {
      const { err: c, xml: w } = await (s == null ? void 0 : s.saveXML());
      return c ? !1 : w;
    };
    return Ce(() => {
      N();
      const c = new ResizeObserver(() => {
        var w, a;
        (a = s == null ? void 0 : (w = s.get("canvas")).resized) == null || a.call(w);
      });
      h.value && c.observe(h.value);
    }), q({ saveXml: T, processSimulation: L }), (c, w) => {
      const a = O("c-switch");
      return x(), H("div", $a, [
        J("div", {
          class: "flex-wrap bpmn-editor__simulation",
          style: Le({ right: `calc(${u.propsWidth} + 8px)` })
        }, [
          w[2] || (w[2] = F(" 模拟： ", -1)),
          e(a, {
            "model-value": y.value,
            width: 48,
            "onUpdate:modelValue": L
          }, {
            checked: t(() => [...w[0] || (w[0] = [
              F("开", -1)
            ])]),
            unchecked: t(() => [...w[1] || (w[1] = [
              F("关", -1)
            ])]),
            _: 1
          }, 8, ["model-value"])
        ], 4),
        J("div", {
          id: "bpmn-canvas",
          ref_key: "canvasRef",
          ref: h
        }, null, 512),
        e(Oa, {
          "business-object": _.value,
          "role-list": u.roleList,
          style: Le({ width: u.propsWidth }),
          onChange: m
        }, null, 8, ["business-object", "role-list", "style"])
      ]);
    };
  }
}), Ga = /* @__PURE__ */ ke(Ra, [["__scopeId", "data-v-881d7a04"]]), ln = Re(La), sn = Re(Ga);
export {
  ln as CBpmn,
  sn as CBpmnEditor
};
