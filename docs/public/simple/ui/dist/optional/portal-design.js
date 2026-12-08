import { defineComponent as B, computed as K, openBlock as v, createElementBlock as U, normalizeStyle as W, createBlock as T, resolveDynamicComponent as Ue, createCommentVNode as F, ref as D, watch as j, createElementVNode as x, toDisplayString as A, createVNode as t, unref as M, withCtx as a, normalizeClass as Y, createTextVNode as g, onBeforeUnmount as ze, resolveComponent as S, Fragment as H, renderList as N, onMounted as ve, createSlots as de, nextTick as he, withModifiers as ae, withDirectives as te, vShow as le, renderSlot as Z } from "vue";
import { useMediaQuery as De } from "@vueuse/core";
import { Modal as Le, message as Oe } from "ant-design-vue";
import Ie from "ant-design-vue/es/locale/zh_CN";
import me from "vuedraggable";
import { ApartmentOutlined as Ee, FileTextOutlined as Ye, BarChartOutlined as We, LineChartOutlined as je, PieChartOutlined as Ke, DeploymentUnitOutlined as Je, CloudOutlined as Ge, CalendarOutlined as _e, ClockCircleOutlined as qe, UnorderedListOutlined as Xe, PlayCircleOutlined as be, CreditCardOutlined as Qe, TagsOutlined as Ze, AppstoreOutlined as et, DoubleRightOutlined as $e, CopyOutlined as ge, DeleteOutlined as oe, CloseOutlined as tt } from "@ant-design/icons-vue";
import { _ as G } from "./_plugin-vue_export-helper-CHgC5LLL.js";
import { g as ne } from "./get-object-by-string-DX-E-KAE.js";
import { Q as lt, v as at, Y as ot } from "./index-CtFd0_cY.js";
import { useRouter as we } from "vue-router";
import * as xe from "echarts";
import { a as nt } from "./formatter-T8xQd8lv.js";
import { w as Fe } from "./with-install-DHeMuzV3.js";
const Ce = {
  "/mockXHR/portal/getNumByGrade": {
    data: { grade: 45, staff: 172, student: 835, teacher: 86, tranStudent: 46 }
  },
  "/mockXHR/portal/getTimeLine": {
    data: [
      { startDate: "2024-01-01", endDate: "2024-01-02", text: "示例日程一" },
      { startDate: "2024-01-03", endDate: "2024-01-04", text: "示例日程二" },
      { startDate: "2024-01-05", endDate: "2024-01-06", text: "示例日程三" },
      { startDate: "2024-01-08", endDate: "2024-01-09", text: "示例日程四" }
    ]
  },
  "/mockXHR/portal/pieData": {
    legend: ["直接访问", "邮件营销", "联盟广告", "视频广告", "搜索引擎"],
    seriesData: [
      { value: 335, name: "直接访问" },
      { value: 310, name: "邮件营销" },
      { value: 234, name: "联盟广告" },
      { value: 135, name: "视频广告" },
      { value: 148, name: "搜索引擎" }
    ]
  },
  "/mockXHR/portal/lineChart": {
    xData: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    yData: [820, 932, 901, 934, 1290, 1330, 1320],
    seriesData: [
      { name: "访问量", data: [820, 932, 901, 934, 1290, 1330, 1320] }
    ]
  },
  "/mockXHR/portal/barChart": {
    xData: ["1月", "2月", "3月", "4月", "5月", "6月", "7月"],
    seriesData: [
      { name: "销量", data: [120, 200, 150, 80, 70, 110, 130] }
    ]
  },
  "/office/scheduler/getMyScheduler": [
    { text: "产品评审", startDate: "2024-01-01", endDate: "2024-01-01", eventType: 1, uuid: "1" },
    { text: "周会", startDate: "2024-01-03", endDate: "2024-01-03", eventType: 2, uuid: "2" },
    { text: "客户拜访", startDate: "2024-01-05", endDate: "2024-01-06", eventType: 3, uuid: "3" }
  ],
  "/system/topicBase/getPageSet": {
    rows: [
      { uuid: "1", title: "示例公告一", createTime: "2024-01-01 10:00:00" },
      { uuid: "2", title: "示例公告二", createTime: "2024-01-02 11:00:00" },
      { uuid: "3", title: "示例公告三", createTime: "2024-01-03 12:00:00" },
      { uuid: "4", title: "示例公告四", createTime: "2024-01-04 13:00:00" },
      { uuid: "5", title: "示例公告五", createTime: "2024-01-05 14:00:00" },
      { uuid: "6", title: "示例公告六", createTime: "2024-01-06 15:00:00" },
      { uuid: "7", title: "示例公告七", createTime: "2024-01-07 16:00:00" }
    ],
    pageNo: 1,
    pageSize: 7,
    totalCount: 7
  },
  "/workflow/apiFlowableTask/getToDoTasks": {
    rows: [
      { modelKey: "1", taskId: "1", processInstanceId: "1", nodeId: "1", processDefinitionId: "1", formName: "示例流程一", flowStartTime: "2024-01-01 10:00:00" },
      { modelKey: "2", taskId: "2", processInstanceId: "2", nodeId: "2", processDefinitionId: "2", formName: "示例流程二", flowStartTime: "2024-01-02 11:00:00" },
      { modelKey: "3", taskId: "3", processInstanceId: "3", nodeId: "3", processDefinitionId: "3", formName: "示例流程三", flowStartTime: "2024-01-03 12:00:00" }
    ],
    pageNo: 1,
    pageSize: 7,
    totalCount: 3
  }
};
function Se(o) {
  return Ce[o] ? Ce[o] : null;
}
const ye = {
  mockXHR: "/mockXHR",
  system: "/system",
  workflow: "/workflow",
  office: "/office"
};
let Pe = { ...ye };
const Ve = Object.keys(ye);
function He(o, h, u) {
  return o === h ? u : o.startsWith(`${h}/`) ? `${u}${o.slice(h.length)}` : null;
}
function it(o) {
  if (!o) return o;
  for (const h of Ve) {
    const u = He(o, ye[h], Pe[h]);
    if (u !== null) return u;
  }
  return o;
}
function rt(o) {
  if (!o) return o;
  for (const h of Ve) {
    const u = He(o, Pe[h], ye[h]);
    if (u !== null) return u;
  }
  return o;
}
function ie(o, h, u) {
  const l = it(h);
  return ((o || "post").toLowerCase() === "get" ? lt(l, u) : at(l, u)).then((s) => {
    if (s == null) {
      const d = Se(rt(l)) ?? Se(h);
      return d ?? {};
    }
    return s;
  });
}
const ut = [
  { type: "grid", label: "栅格布局", children: [] },
  { type: "tabs", label: "标签页布局", children: [] },
  { type: "card", label: "卡片列表", children: [] },
  { type: "miniCard", label: "小卡片", children: [] },
  { type: "list", label: "列表", children: [] },
  { type: "timeLine", label: "时间轴", children: [] },
  { type: "calendar", label: "日程", children: [] },
  { type: "weather", label: "天气", children: [] },
  { type: "flowCard", label: "待办流程", children: [] },
  { type: "pie", label: "饼图", children: [] },
  { type: "line", label: "折线图", children: [] },
  { type: "bar", label: "柱状图", children: [] }
], Be = [
  {
    type: "grid",
    label: "栅格布局",
    icon: "icon-zhage",
    columns: [{ span: 12, list: [] }, { span: 12, list: [] }],
    options: { design: !0, gutters: 0, vgutters: 0 },
    key: "",
    model: ""
  },
  {
    type: "tabs",
    label: "标签页布局",
    icon: "icon-biaoqianye",
    options: {
      design: !0,
      tabBarGutter: null,
      type: "line",
      tabPosition: "top",
      size: "default",
      animated: !0
    },
    columns: [
      { value: "1", label: "选项1", list: [] },
      { value: "2", label: "选项2", list: [] }
    ],
    key: "",
    model: ""
  }
], Te = [
  {
    type: "card",
    label: "卡片列表",
    icon: "icon-kapian",
    options: {
      design: !0,
      gutters: 24,
      vgutters: 24,
      method: "post",
      url: "/mockXHR/portal/getNumByGrade",
      parameter: "",
      iconFont: "",
      action: !1,
      formType: "combbox",
      col: { xs: 24, sm: 12, md: 12, lg: 6, xl: 6, xxl: 6 },
      dataList: [
        {
          label: "卡片1",
          icon: "tree",
          count: "grade",
          unit: "万元",
          explain: "卡片1说明",
          backgroundColor: "linear-gradient(67.0deg,#5171fd 0.0,#c97afd 100.0%)"
        },
        {
          label: "卡片2",
          icon: "tree",
          count: "staff",
          unit: "万元",
          explain: "卡片2说明",
          backgroundColor: "linear-gradient(67.0deg,#3dadf6 0.0,#737bfc 100.0%)"
        },
        {
          label: "卡片3",
          icon: "tree",
          count: "student",
          unit: "万元",
          explain: "卡片3说明",
          backgroundColor: "linear-gradient(67.0deg,#ea677c 0.0,#ef9b5f 100.0%)"
        },
        {
          label: "卡片4",
          icon: "tree",
          count: "teacher",
          unit: "万元",
          explain: "卡片4说明",
          backgroundColor: "linear-gradient(67.0deg,#42d79b 0.0,#a6e25f 100.0%)"
        }
      ]
    },
    key: "",
    model: ""
  },
  {
    type: "miniCard",
    label: "小卡片",
    icon: "icon-dianbozhibov1213",
    options: {
      design: !0,
      gutters: 24,
      vgutters: 24,
      width: "130px",
      height: "84px",
      iconFontSize: 30,
      fontSize: 16,
      borderRadius: "5px",
      layout: "horizontal",
      col: { xs: 24, sm: 12, md: 12, lg: 6, xl: 6, xxl: 6 },
      columns: [
        { title: "小卡片1", url: "/system/config/index", background: "#ec1313b3", iconFont: "tree" },
        { title: "小卡片2", url: "/system/config/index", background: "#ec6f15", iconFont: "tree" },
        { title: "小卡片3", url: "/system/config/index", background: "#b4ec13", iconFont: "tree" },
        { title: "小卡片4", url: "/system/config/index", background: "#12a2b5a6", iconFont: "tree" }
      ]
    },
    key: "",
    model: ""
  },
  {
    type: "list",
    label: "列表",
    icon: "icon-biaodanliebiao-03",
    options: {
      design: !0,
      height: "400px",
      title: "新闻",
      titleShow: !0,
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      method: "post",
      url: "/system/topicBase/getPageSet",
      isShowDetail: !0,
      detailUrl: "/system/topicBase/detail",
      isShowList: !0,
      listUrl: "/system/topicBase/index",
      parameter: "",
      pageSize: 7,
      pagination: !1,
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      }
    },
    key: "",
    model: ""
  },
  {
    type: "timeLine",
    label: "时间轴",
    icon: "icon-shijianzhou",
    options: {
      design: !0,
      title: "时间轴",
      titleShow: !0,
      height: "739px",
      method: "post",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/mockXHR/portal/getTimeLine",
      parameter: "",
      pageSize: 7,
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      }
    },
    key: "",
    model: ""
  },
  {
    type: "calendar",
    label: "日程",
    icon: "icon-richeng",
    options: {
      design: !0,
      title: "日程",
      titleShow: !0,
      height: "100%",
      method: "post",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/office/scheduler/getMyScheduler",
      parameter: ""
    },
    key: "",
    model: ""
  },
  {
    type: "weather",
    label: "天气",
    icon: "icon-tianqi",
    options: { design: !0, title: "天气", height: "300", layout: "1" },
    key: "",
    model: ""
  },
  {
    type: "flowCard",
    label: "待办流程",
    icon: "icon-liucheng",
    options: {
      design: !0,
      title: "待办流程",
      titleShow: !0,
      method: "post",
      height: "370px",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/workflow/apiFlowableTask/getToDoTasks",
      parameter: "",
      pageSize: 7,
      isShowList: !0,
      listUrl: "/workflow/apiFlowableTask/myMission/index",
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      }
    },
    key: "",
    model: ""
  }
], st = [
  {
    type: "pie",
    label: "饼图",
    icon: "icon-bingtu",
    options: {
      design: !0,
      title: "我的饼图",
      titleShow: !0,
      text: "85%",
      textShow: !0,
      subtext: "",
      textSize: 16,
      subtextSize: 14,
      textColor: "#000",
      subtextColor: "#000",
      ring: !0,
      radius: "35%,55%",
      center: "50%,50%",
      roseType: !1,
      position: { left: "center", top: "middle", right: "auto", bottom: "auto" },
      legend: {
        type: "plain",
        textSize: 12,
        show: !0,
        orient: "horizontal",
        left: "left",
        top: "top",
        right: "auto",
        bottom: "auto",
        itemWidth: 18,
        itemHeight: 11
      },
      width: "100%",
      height: "300px",
      method: "post",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/mockXHR/portal/pieData",
      parameter: "",
      pageSize: 7,
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      },
      colorLost: [
        { value: "#4FD8FF" },
        { value: "#C15FFF" },
        { value: "#FF5F55" },
        { value: "#FFC935" },
        { value: "#767BFB" },
        { value: "rgb(248,70,102)" }
      ]
    },
    key: "",
    model: ""
  },
  {
    type: "line",
    label: "折线图",
    icon: "icon-tubiaozhexiantu",
    options: {
      design: !0,
      title: "我的折线图",
      titleShow: !0,
      width: "100%",
      height: "300px",
      method: "post",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/mockXHR/portal/lineChart",
      parameter: "",
      pageSize: 7,
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      },
      text: "折线图示例",
      textShow: !1,
      subtext: "",
      textSize: 16,
      subtextSize: 14,
      textColor: "#000",
      subtextColor: "#000",
      smooth: !1,
      areaStyle: !1,
      linewidth: 2,
      symbolSize: 5,
      position: { left: "auto", top: "auto", right: "auto", bottom: "auto" },
      legend: {
        type: "plain",
        textSize: 12,
        show: !0,
        orient: "horizontal",
        left: "center",
        top: "top",
        right: "auto",
        bottom: "auto",
        itemWidth: 18,
        itemHeight: 11
      },
      grid: { left: 50, right: 20, bottom: 40, top: 30 },
      x: { names: "", textSize: 14, axisLine: !0, splitLine: !1 },
      y: { names: "", textSize: 14, axisLine: !0, splitLine: !1 },
      colorLost: [
        { value: "#4FD8FF" },
        { value: "#C15FFF" },
        { value: "#FF5F55" },
        { value: "#FFC935" },
        { value: "#767BFB" },
        { value: "rgb(248,70,102)" }
      ]
    },
    key: "",
    model: ""
  },
  {
    type: "bar",
    label: "柱状图",
    icon: "icon-tubiaozhu",
    options: {
      design: !0,
      title: "我的柱状图",
      titleShow: !0,
      width: "100%",
      height: "300px",
      method: "post",
      iconFont: "xinwen",
      iconFontColor: "#ff0000",
      url: "/mockXHR/portal/barChart",
      parameter: "",
      pageSize: 7,
      action: !1,
      formType: "combbox",
      formOptions: {
        name: "查询",
        method: "post",
        url: "/system/topicBase/getPageSet",
        parameter: "",
        staticList: [{ label: "选项一", value: 1 }, { label: "选项二", value: 2 }],
        dynamic: "static",
        code: "sex",
        tabList: [
          { label: "今日", value: 1 },
          { label: "本周", value: 2 },
          { label: "本月", value: 3 }
        ],
        radioStyle: "solid",
        dateType: "date",
        rangeDefaultValue: [],
        range: !1,
        showTime: !1,
        clearable: !1,
        rangePlaceholder: ["开始时间", "结束时间"],
        format: "YYYY-MM-DD",
        params: ""
      },
      text: "折线图示例",
      textShow: !1,
      subtext: "",
      textSize: 16,
      subtextSize: 14,
      textColor: "#000",
      subtextColor: "#000",
      showBackground: !1,
      barwidth: 8,
      barBorderRadius: 5,
      emphasis: !1,
      stack: !1,
      barGap: "20%",
      position: { left: "auto", top: "auto", right: "auto", bottom: "auto" },
      legend: {
        type: "plain",
        textSize: 12,
        show: !0,
        orient: "horizontal",
        left: "center",
        top: "top",
        right: "auto",
        bottom: "auto",
        itemWidth: 18,
        itemHeight: 11
      },
      grid: { left: 50, right: 20, bottom: 40, top: 30 },
      x: { names: "", textSize: 14, axisLine: !0, splitLine: !1 },
      y: { names: "", textSize: 14, axisLine: !0, splitLine: !1 },
      colorLost: [
        { value: "#4FD8FF" },
        { value: "#C15FFF" },
        { value: "#FF5F55" },
        { value: "#FFC935" },
        { value: "#767BFB" },
        { value: "rgb(248,70,102)" }
      ]
    },
    key: "",
    model: ""
  }
], dt = /* @__PURE__ */ B({
  name: "CPortalIcon",
  __name: "portal-icon",
  props: {
    icon: { default: "" },
    color: { default: "inherit" },
    size: { default: "16px" }
  },
  setup(o) {
    const h = o, u = {
      zhage: et,
      biaoqianye: Ze,
      kapian: Qe,
      dianbozhibov1213: be,
      "biaodanliebiao-03": Xe,
      shijianzhou: qe,
      richeng: _e,
      tianqi: Ge,
      liucheng: Je,
      bingtu: Ke,
      tubiaozhexiantu: je,
      tubiaozhu: We,
      xinwen: Ye,
      tree: Ee
    }, l = K(() => {
      const p = String(h.icon || "").replace(/^icon-/, "");
      return u[p] || null;
    });
    return (p, s) => (v(), U("span", {
      class: "portal-icon",
      style: W({ color: o.color, fontSize: o.size })
    }, [
      l.value ? (v(), T(Ue(l.value), { key: 0 })) : F("", !0)
    ], 4));
  }
}), X = /* @__PURE__ */ G(dt, [["__scopeId", "data-v-1c38cac2"]]), ct = { class: "com-content" }, pt = { class: "com-title" }, vt = ["onDragstart", "onClick"], mt = /* @__PURE__ */ B({
  name: "CPortalCollapseItem",
  __name: "collapse-item",
  props: {
    list: {},
    title: {}
  },
  emits: ["generateKey", "handleListPush", "start"],
  setup(o, { emit: h }) {
    const u = o, l = h, p = D([]);
    let s = 0;
    j(
      () => u.list,
      (c) => {
        p.value = (c && c.length > 0 ? c : []).map((b) => (b.__dragKey || (b.__dragKey = `left_${b.type || "item"}_${s++}`), b));
      },
      { deep: !0, immediate: !0 }
    );
    function d(c) {
      l("start", p.value[c.oldIndex].type);
    }
    return (c, b) => (v(), U("div", ct, [
      x("div", pt, A(o.title), 1),
      t(M(me), {
        tag: "ul",
        modelValue: p.value,
        "onUpdate:modelValue": b[0] || (b[0] = (m) => p.value = m),
        "item-key": "__dragKey",
        group: { name: "index-draggable", pull: "clone", put: !1 },
        sort: !1,
        animation: 180,
        "ghost-class": "moving",
        onStart: d
      }, {
        item: a(({ element: m, index: k }) => [
          x("li", {
            onDragstart: (z) => l("generateKey", p.value, k),
            onClick: (z) => l("handleListPush", m),
            class: Y(m.canEdit ? "undraggable" : "draggable")
          }, [
            x("span", null, [
              t(X, {
                icon: m.icon,
                class: "card-title-icon"
              }, null, 8, ["icon"])
            ]),
            g(" " + A(m.label), 1)
          ], 42, vt)
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]));
  }
}), pe = /* @__PURE__ */ G(mt, [["__scopeId", "data-v-f3ece1d4"]]), ft = /* @__PURE__ */ B({
  name: "CPortalCountTo",
  __name: "count-to",
  props: {
    startVal: { default: 0 },
    endVal: { default: 0 },
    duration: { default: 2e3 },
    decimals: { default: 0 }
  },
  setup(o) {
    const h = o, u = D(Number(h.startVal));
    let l = null;
    function p() {
      l != null && cancelAnimationFrame(l);
      const s = Date.now(), d = Number(h.startVal) || 0, c = Number(h.endVal) || 0, b = Number(h.duration) || 0, m = () => {
        const k = Date.now() - s, z = b <= 0 ? 1 : Math.min(k / b, 1), f = 1 - Math.pow(1 - z, 3);
        u.value = Number((d + (c - d) * f).toFixed(h.decimals)), z < 1 && (l = requestAnimationFrame(m));
      };
      l = requestAnimationFrame(m);
    }
    return j(() => [h.startVal, h.endVal, h.duration], p, { immediate: !0 }), ze(() => {
      l != null && cancelAnimationFrame(l);
    }), (s, d) => (v(), U("span", null, A(u.value), 1));
  }
}), yt = { class: "cardList-wrapper" }, bt = { class: "card-title" }, gt = { class: "all-count" }, ht = { class: "suffix" }, wt = /* @__PURE__ */ B({
  name: "CPortalCardList",
  __name: "card-list",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D({
      grade: 45,
      staff: 172,
      student: 835,
      teacher: 86,
      tranStudent: 46
    });
    function l() {
      var d;
      const p = ((d = h.record) == null ? void 0 : d.options) || {}, s = ne(p.parameter, ",", ":");
      ie(p.method || "post", p.url, s).then((c) => {
        u.value = (c == null ? void 0 : c.data) || u.value;
      }).catch(() => {
      });
    }
    return j(
      () => h.record,
      () => l(),
      { deep: !0, immediate: !0 }
    ), (p, s) => {
      const d = S("a-space"), c = S("a-col"), b = S("a-row");
      return v(), U("div", yt, [
        t(b, {
          gutter: [o.record.options.gutters, o.record.options.vgutters],
          class: "cardList-wrapper-row-159357"
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.record.options.dataList, (m, k) => (v(), T(c, {
              xs: o.record.options.col.xs,
              md: o.record.options.col.md,
              sm: o.record.options.col.sm,
              lg: o.record.options.col.lg,
              xxl: o.record.options.col.xxl,
              key: k
            }, {
              default: a(() => [
                x("div", {
                  class: Y(["card-item", "card-item-" + k]),
                  style: W({ background: m.backgroundColor })
                }, [
                  x("div", bt, [
                    t(d, { size: 8 }, {
                      default: a(() => [
                        t(X, {
                          icon: m.icon
                        }, null, 8, ["icon"]),
                        g(A(m.label), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  x("div", gt, [
                    t(ft, {
                      "start-val": 0,
                      "end-val": u.value[m.count],
                      duration: 2200
                    }, null, 8, ["end-val"]),
                    x("span", ht, A(m.unit), 1)
                  ])
                ], 6)
              ]),
              _: 2
            }, 1032, ["xs", "md", "sm", "lg", "xxl"]))), 128))
          ]),
          _: 1
        }, 8, ["gutter"])
      ]);
    };
  }
}), xt = /* @__PURE__ */ G(wt, [["__scopeId", "data-v-4e4224d6"]]), kt = {
  key: 0,
  class: "card-title-filter"
}, Ct = /* @__PURE__ */ B({
  name: "CPortalCardTitle",
  __name: "card-title",
  props: {
    formType: {},
    formOptions: {}
  },
  emits: ["sendCurrent"],
  setup(o, { emit: h }) {
    const u = o, l = h, p = D(""), s = D(""), d = D([]);
    j(
      () => u.formType,
      (b) => {
        var m, k, z;
        (b === "tab" || b === "radioButton") && (p.value = ((z = (k = (m = u.formOptions) == null ? void 0 : m.tabList) == null ? void 0 : k[0]) == null ? void 0 : z.value) ?? "");
      },
      { deep: !0, immediate: !0 }
    ), ve(() => {
      var b;
      if (((b = u.formOptions) == null ? void 0 : b.dynamic) === "dynamic") {
        const m = ne(u.formOptions.params, ",", ":");
        ie(u.formOptions.method, u.formOptions.url, m).then((k) => {
          d.value = k;
        }).catch(() => {
        });
      }
    });
    function c(b) {
      p.value = b, l("sendCurrent", p.value);
    }
    return (b, m) => {
      const k = S("a-select-option"), z = S("a-select"), f = S("a-input"), e = S("a-radio-button"), i = S("a-radio-group");
      return v(), U("div", null, [
        ~["date", "combbox", "text"].indexOf(o.formType ?? "") ? (v(), U("div", kt, [
          o.formType === "date" ? (v(), T(M(ot), {
            key: 0,
            modelValue: s.value,
            "onUpdate:modelValue": m[0] || (m[0] = (r) => s.value = r),
            type: o.formOptions.dateType,
            "date-format": o.formOptions.format,
            style: { width: "65%" },
            placeholder: "请选择" + o.formOptions.name,
            "show-time": o.formOptions.showTime
          }, null, 8, ["modelValue", "type", "date-format", "placeholder", "show-time"])) : o.formType === "combbox" ? (v(), U(H, { key: 1 }, [
            o.formOptions.dynamic === "static" ? (v(), T(z, {
              key: 0,
              value: s.value,
              "onUpdate:value": m[1] || (m[1] = (r) => s.value = r),
              style: { width: "80%" },
              placeholder: "请选择" + o.formOptions.name,
              onChange: c
            }, {
              default: a(() => [
                (v(!0), U(H, null, N(o.formOptions.staticList, (r, y) => (v(), T(k, {
                  key: y,
                  value: r.value
                }, {
                  default: a(() => [
                    g(A(r.label), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            }, 8, ["value", "placeholder"])) : o.formOptions.dynamic === "dynamic" ? (v(), T(z, {
              key: 1,
              value: s.value,
              "onUpdate:value": m[2] || (m[2] = (r) => s.value = r),
              style: { width: "80%" },
              placeholder: "请选择" + o.formOptions.name,
              onChange: c
            }, {
              default: a(() => [
                (v(!0), U(H, null, N(d.value, (r, y) => (v(), T(k, {
                  key: y,
                  value: r.value
                }, {
                  default: a(() => [
                    g(A(r.label), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            }, 8, ["value", "placeholder"])) : (v(), T(f, {
              key: 2,
              value: s.value,
              "onUpdate:value": m[3] || (m[3] = (r) => s.value = r),
              style: { width: "80%" },
              placeholder: "请选择" + o.formOptions.name,
              onChange: m[4] || (m[4] = (r) => c(r.target.value))
            }, null, 8, ["value", "placeholder"]))
          ], 64)) : o.formType === "text" ? (v(), T(f, {
            key: 2,
            value: p.value,
            "onUpdate:value": m[5] || (m[5] = (r) => p.value = r),
            style: { width: "80%" },
            "allow-clear": "",
            onChange: m[6] || (m[6] = (r) => c(r.target.value)),
            placeholder: "请选择" + o.formOptions.name
          }, null, 8, ["value", "placeholder"])) : F("", !0)
        ])) : o.formType === "radioButton" ? (v(), T(i, {
          key: 1,
          value: p.value,
          "onUpdate:value": m[7] || (m[7] = (r) => p.value = r),
          "button-style": o.formOptions.radioStyle,
          onChange: m[8] || (m[8] = (r) => c(r.target.value))
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.formOptions.tabList, (r, y) => (v(), T(e, {
              value: r.value,
              key: y
            }, {
              default: a(() => [
                g(A(r.label), 1)
              ]),
              _: 2
            }, 1032, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["value", "button-style"])) : F("", !0)
      ]);
    };
  }
}), ce = /* @__PURE__ */ G(Ct, [["__scopeId", "data-v-3f79300f"]]), St = { style: { "font-size": "12px" } }, Tt = { class: "list-title" }, Ut = /* @__PURE__ */ B({
  name: "CPortalArticleCard",
  __name: "article-card",
  props: {
    record: {}
  },
  setup(o) {
    const h = o;
    let u = null;
    try {
      u = we();
    } catch {
      u = null;
    }
    const l = D({}), p = D({}), s = D([]), d = D(!0), c = D({
      size: "small",
      onChange: (i) => {
        m(i);
      },
      current: 1,
      pageSize: 10
    });
    j(
      () => h.record,
      (i) => {
        var r;
        l.value = (i == null ? void 0 : i.options) || {}, p.value = ((r = i == null ? void 0 : i.options) == null ? void 0 : r.formOptions) || {};
      },
      { deep: !0, immediate: !0 }
    );
    const b = K(() => (c.value.pageSize = l.value.pageSize ? l.value.pageSize : 7, k(), l.value.pagination ? c.value : !1));
    function m(i) {
      c.value.current = i, k();
    }
    function k(i) {
      let r = ne(l.value.parameter, ",", ":");
      r = {
        ...r,
        pageSize: l.value.pageSize ? l.value.pageSize : 7,
        pageNo: c.value.current ? c.value.current : 1
      }, i && (r[p.value.params] = i), ie(l.value.method || "post", l.value.url, r).then((y) => {
        s.value = y.rows, c.value.current = y.pageNo, c.value.pageSize = y.pageSize, c.value.total = y.totalCount;
      }).catch(() => {
      }).finally(() => {
        d.value = !1;
      });
    }
    function z(i) {
      return i ? i.substr(0, 11) : "";
    }
    function f(i) {
      if (!l.value.isShowDetail) return !1;
      l.value.detailUrl && u && u.push({ path: l.value.detailUrl, query: { uuid: i.uuid } });
    }
    function e() {
      l.value.isShowList && u && u.push({ path: l.value.listUrl });
    }
    return ve(() => {
      k();
    }), (i, r) => {
      const y = S("a-list-item"), C = S("a-list"), $ = S("a-card");
      return v(), T($, {
        hoverable: !0,
        class: "art-card-15696",
        style: W({ overflow: "auto", height: l.value.height })
      }, de({
        extra: a(() => [
          l.value.titleShow && l.value.action ? (v(), T(ce, {
            key: 0,
            "form-type": l.value.formType,
            "form-options": p.value,
            onSendCurrent: k
          }, null, 8, ["form-type", "form-options"])) : F("", !0),
          l.value.isShowList ? (v(), U("a", {
            key: 1,
            style: { "margin-left": "8px" },
            onClick: r[0] || (r[0] = (P) => e())
          }, [
            r[1] || (r[1] = g("更多 ", -1)),
            t(M($e))
          ])) : F("", !0)
        ]),
        default: a(() => [
          t(C, {
            class: "demo-loadmore-list156486",
            loading: d.value,
            "item-layout": "horizontal",
            "data-source": s.value,
            pagination: b.value
          }, {
            renderItem: a(({ item: P }) => [
              t(y, {
                style: { cursor: "pointer" },
                onClick: (R) => f(P)
              }, {
                actions: a(() => [
                  x("span", St, A(z(P.createTime)), 1)
                ]),
                default: a(() => [
                  x("span", Tt, A(P.title), 1)
                ]),
                _: 2
              }, 1032, ["onClick"])
            ]),
            _: 1
          }, 8, ["loading", "data-source", "pagination"])
        ]),
        _: 2
      }, [
        l.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: l.value.iconFont,
              class: "card-title-icon",
              style: W({ color: l.value.iconFontColor })
            }, null, 8, ["icon", "style"]),
            x("span", null, A(l.value.title), 1)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["style"]);
    };
  }
}), zt = /* @__PURE__ */ G(Ut, [["__scopeId", "data-v-021027a9"]]), Dt = /* @__PURE__ */ B({
  name: "CPortalTimeLine",
  __name: "time-line",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D([]), l = D(!0), p = D({}), s = D({});
    j(
      () => h.record,
      (b) => {
        var m;
        p.value = (b == null ? void 0 : b.options) || {}, s.value = ((m = b == null ? void 0 : b.options) == null ? void 0 : m.formOptions) || {};
      },
      { deep: !0, immediate: !0 }
    );
    const d = K(() => {
      var m;
      const b = (m = h.record) == null ? void 0 : m.options.height;
      return b || "100%";
    });
    function c(b) {
      var k, z, f, e, i;
      let m = ne((k = h.record) == null ? void 0 : k.options.parameter, ",", ":");
      m = {
        ...m,
        pageSize: (z = h.record) != null && z.options.pageSize ? (f = h.record) == null ? void 0 : f.options.pageSize : 7
      }, b && (m[s.value.params] = b), ie(((e = h.record) == null ? void 0 : e.options.method) || "post", (i = h.record) == null ? void 0 : i.options.url, m).then((r) => {
        u.value = (r == null ? void 0 : r.data) || [];
      }).catch(() => {
      }).finally(() => {
        l.value = !1;
      });
    }
    return ve(() => {
      c();
    }), (b, m) => {
      const k = S("a-timeline-item"), z = S("a-timeline"), f = S("a-card");
      return v(), T(f, {
        hoverable: !0,
        style: W({ height: d.value }),
        class: "c-schedule-159357"
      }, de({
        default: a(() => [
          t(z, { class: "padding-sm" }, {
            default: a(() => [
              (v(!0), U(H, null, N(u.value, (e, i) => (v(), T(k, { key: i }, {
                default: a(() => [
                  x("p", null, A(e.startDate) + " - " + A(e.endDate), 1),
                  x("p", null, A(e.text), 1)
                ]),
                _: 2
              }, 1024))), 128))
            ]),
            _: 1
          })
        ]),
        _: 2
      }, [
        p.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: p.value.iconFont,
              class: "card-title-icon"
            }, null, 8, ["icon"]),
            x("span", null, A(p.value.title), 1)
          ]),
          key: "0"
        } : void 0,
        p.value.action && p.value.titleShow ? {
          name: "extra",
          fn: a(() => [
            t(ce, {
              "form-type": p.value.formType,
              "form-options": s.value,
              onSendCurrent: c
            }, null, 8, ["form-type", "form-options"])
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["style"]);
    };
  }
}), Lt = /* @__PURE__ */ G(Dt, [["__scopeId", "data-v-8d668117"]]);
function ke() {
  const o = D(null);
  let h = null;
  return ve(() => {
    h = () => {
      o.value && typeof o.value.resize == "function" && o.value.resize();
    }, window.addEventListener("resize", h);
  }), ze(() => {
    h && (window.removeEventListener("resize", h), h = null), o.value && (o.value.dispose(), o.value = null);
  }), o;
}
const Ot = /* @__PURE__ */ B({
  name: "CPortalBarChart",
  __name: "bar-chart",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D({}), l = D({}), p = D([]), s = D([]), d = D([]), c = D(), b = ke();
    j(
      () => h.record,
      (e) => {
        var i;
        u.value = (e == null ? void 0 : e.options) || {}, l.value = ((i = e == null ? void 0 : e.options) == null ? void 0 : i.formOptions) || {}, he(() => {
          z(), d.value = (u.value.colorLost || []).map((r) => r.value);
        });
      },
      { deep: !0, immediate: !0 }
    );
    const m = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.width;
      return e || "100%";
    }), k = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.height;
      return e || "100%";
    });
    function z(e) {
      const i = ne(u.value.parameter, ",", ":");
      e && (i[l.value.params] = e), ie(u.value.method || "post", u.value.url, i).then((r) => {
        p.value = r.xData, s.value = r.seriesData, s.value.forEach((y) => {
          y.type = "bar", y.barWidth = u.value.barwidth, y.showBackground = u.value.showBackground, y.emphasis = {
            focus: u.value.emphasis ? "series" : "none"
          }, u.value.stack ? y.stack = "bar" : delete y.stack, y.itemStyle = {
            normal: {
              barBorderRadius: u.value.barBorderRadius
            }
          }, y.barGap = u.value.barGap;
        }), f();
      }).catch(() => {
      });
    }
    function f() {
      var r, y, C, $, P, R, I, L, O, q;
      if (!c.value) return;
      const e = xe.init(c.value);
      b.value = e;
      const i = u.value.legend;
      e.setOption(
        {
          color: d.value,
          title: [
            {
              text: u.value.text,
              subtext: u.value.subtext,
              textStyle: {
                color: u.value.textColor,
                fontSize: u.value.textSize
              },
              subtextStyle: {
                color: u.value.subtextColor,
                fontSize: u.value.subtextSize
              },
              show: u.value.textShow,
              top: (r = u.value.position) == null ? void 0 : r.top,
              left: (y = u.value.position) == null ? void 0 : y.left,
              right: (C = u.value.position) == null ? void 0 : C.right,
              bottom: ($ = u.value.position) == null ? void 0 : $.bottom
            }
          ],
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "shadow"
            },
            padding: [5, 10]
          },
          grid: {
            top: (P = u.value.grid) == null ? void 0 : P.top,
            left: (R = u.value.grid) == null ? void 0 : R.left,
            right: (I = u.value.grid) == null ? void 0 : I.right,
            bottom: (L = u.value.grid) == null ? void 0 : L.bottom
          },
          legend: {
            show: i == null ? void 0 : i.show,
            left: i == null ? void 0 : i.left,
            top: i == null ? void 0 : i.top,
            right: i == null ? void 0 : i.right,
            bottom: i == null ? void 0 : i.bottom,
            orient: i == null ? void 0 : i.orient,
            type: i == null ? void 0 : i.type,
            itemWidth: i == null ? void 0 : i.itemWidth,
            itemHeight: i == null ? void 0 : i.itemHeight,
            textStyle: {
              fontSize: i == null ? void 0 : i.textSize
            }
          },
          xAxis: [
            {
              type: "category",
              data: p.value,
              axisLine: {
                lineStyle: {
                  color: "#cecece"
                }
              },
              axisLabel: {
                color: "#666"
              },
              axisTick: {
                show: !1
              },
              splitLine: {
                show: (O = u.value.x) == null ? void 0 : O.splitLine
              }
            }
          ],
          yAxis: [
            {
              type: "value",
              axisTick: {
                show: !1
              },
              axisLine: {
                lineStyle: {
                  color: "#cecece"
                }
              },
              axisLabel: {
                color: "#666"
              },
              splitLine: {
                show: (q = u.value.y) == null ? void 0 : q.splitLine
              }
            }
          ],
          series: s.value
        },
        !0
      ), e.resize();
    }
    return (e, i) => {
      const r = S("a-card-meta"), y = S("a-card");
      return v(), T(y, {
        hoverable: !0,
        class: "chart-box-122343"
      }, de({
        default: a(() => [
          t(r, null, {
            description: a(() => [
              x("div", {
                ref_key: "barChartEl",
                ref: c,
                style: W({ width: m.value, height: k.value })
              }, null, 4)
            ]),
            _: 1
          })
        ]),
        _: 2
      }, [
        u.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: u.value.iconFont,
              class: "card-title-icon",
              style: W({ color: u.value.iconFontColor })
            }, null, 8, ["icon", "style"]),
            x("span", null, A(u.value.title), 1)
          ]),
          key: "0"
        } : void 0,
        u.value.action && u.value.titleShow ? {
          name: "extra",
          fn: a(() => [
            t(ce, {
              "form-type": u.value.formType,
              "form-options": l.value,
              onSendCurrent: z
            }, null, 8, ["form-type", "form-options"])
          ]),
          key: "1"
        } : void 0
      ]), 1024);
    };
  }
}), It = /* @__PURE__ */ B({
  name: "CPortalLineChart",
  __name: "line-chart",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D({}), l = D({}), p = D([]), s = D([]), d = D([]), c = D(), b = ke();
    j(
      () => h.record,
      (e) => {
        var i;
        u.value = (e == null ? void 0 : e.options) || {}, l.value = ((i = e == null ? void 0 : e.options) == null ? void 0 : i.formOptions) || {}, he(() => {
          z(), d.value = (u.value.colorLost || []).map((r) => r.value);
        });
      },
      { deep: !0, immediate: !0 }
    );
    const m = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.width;
      return e || "100%";
    }), k = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.height;
      return e || "100%";
    });
    function z(e) {
      const i = ne(u.value.parameter, ",", ":");
      e && (i[l.value.params] = e), ie(u.value.method || "post", u.value.url, i).then((r) => {
        p.value = r.xData, s.value = r.seriesData, s.value.forEach((y) => {
          y.type = "line", y.smooth = u.value.smooth, u.value.areaStyle ? y.areaStyle = {} : delete y.areaStyle, y.lineStyle = {
            width: u.value.linewidth
          }, y.symbolSize = u.value.symbolSize;
        }), f();
      }).catch(() => {
      });
    }
    function f() {
      var r, y, C, $, P, R, I, L, O, q, _, Q, E, re, w, n, V;
      if (!c.value) return;
      const e = xe.init(c.value);
      b.value = e;
      const i = u.value.legend;
      e.setOption(
        {
          color: d.value,
          title: [
            {
              text: u.value.text,
              subtext: u.value.subtext,
              textStyle: {
                color: u.value.textColor,
                fontSize: u.value.textSize
              },
              subtextStyle: {
                color: u.value.subtextColor,
                fontSize: u.value.subtextSize
              },
              show: u.value.textShow,
              top: (r = u.value.position) == null ? void 0 : r.top,
              left: (y = u.value.position) == null ? void 0 : y.left,
              right: (C = u.value.position) == null ? void 0 : C.right,
              bottom: ($ = u.value.position) == null ? void 0 : $.bottom
            }
          ],
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "cross"
            }
          },
          legend: {
            show: i == null ? void 0 : i.show,
            left: i == null ? void 0 : i.left,
            top: i == null ? void 0 : i.top,
            right: i == null ? void 0 : i.right,
            bottom: i == null ? void 0 : i.bottom,
            orient: i == null ? void 0 : i.orient,
            type: i == null ? void 0 : i.type,
            containLabel: !0,
            itemWidth: i == null ? void 0 : i.itemWidth,
            itemHeight: i == null ? void 0 : i.itemHeight,
            textStyle: {
              fontSize: i == null ? void 0 : i.textSize
            }
          },
          grid: {
            top: (P = u.value.grid) == null ? void 0 : P.top,
            left: (R = u.value.grid) == null ? void 0 : R.left,
            right: (I = u.value.grid) == null ? void 0 : I.right,
            bottom: (L = u.value.grid) == null ? void 0 : L.bottom
          },
          xAxis: [
            {
              type: "category",
              name: (O = u.value.x) == null ? void 0 : O.name,
              boundaryGap: !1,
              data: p.value,
              axisLine: {
                show: (q = u.value.x) == null ? void 0 : q.axisLine,
                lineStyle: {
                  color: "#cecece"
                }
              },
              axisLabel: {
                color: "#666",
                fontSize: (_ = u.value.x) == null ? void 0 : _.textSize,
                rotate: (Q = u.value.x) == null ? void 0 : Q.rotate
              },
              axisTick: {
                show: !1
              },
              axisPointer: {
                snap: !0
              },
              splitLine: {
                show: (E = u.value.x) == null ? void 0 : E.splitLine
              }
            }
          ],
          yAxis: [
            {
              type: "value",
              name: (re = u.value.y) == null ? void 0 : re.name,
              axisTick: {
                show: !1
              },
              axisLine: {
                show: (w = u.value.y) == null ? void 0 : w.axisLine,
                lineStyle: {
                  color: "#cecece"
                }
              },
              axisLabel: {
                color: "#666",
                fontSize: (n = u.value.y) == null ? void 0 : n.textSize
              },
              splitLine: {
                show: (V = u.value.y) == null ? void 0 : V.splitLine
              },
              axisPointer: {
                snap: !0
              }
            }
          ],
          series: s.value
        },
        !0
      ), e.resize();
    }
    return (e, i) => {
      const r = S("a-card-meta"), y = S("a-card");
      return v(), T(y, { hoverable: !0 }, de({
        default: a(() => [
          t(r, null, {
            description: a(() => [
              x("div", {
                ref_key: "lineChartEl",
                ref: c,
                style: W({ width: m.value, height: k.value })
              }, null, 4)
            ]),
            _: 1
          })
        ]),
        _: 2
      }, [
        u.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: u.value.iconFont,
              class: "card-title-icon",
              style: W({ color: u.value.iconFontColor })
            }, null, 8, ["icon", "style"]),
            x("span", null, A(u.value.title), 1)
          ]),
          key: "0"
        } : void 0,
        u.value.action && u.value.titleShow ? {
          name: "extra",
          fn: a(() => [
            t(ce, {
              "form-type": u.value.formType,
              "form-options": l.value,
              onSendCurrent: z
            }, null, 8, ["form-type", "form-options"])
          ]),
          key: "1"
        } : void 0
      ]), 1024);
    };
  }
}), $t = /* @__PURE__ */ B({
  name: "CPortalPieChart",
  __name: "pie-chart",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D([]), l = D([]), p = D({}), s = D({}), d = D([]), c = D(), b = ke();
    j(
      () => h.record,
      (e) => {
        var i;
        p.value = (e == null ? void 0 : e.options) || {}, s.value = ((i = e == null ? void 0 : e.options) == null ? void 0 : i.formOptions) || {}, d.value = (p.value.colorLost || []).map((r) => r.value), he(() => {
          z();
        });
      },
      { deep: !0, immediate: !0 }
    );
    const m = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.width;
      return e || "100%";
    }), k = K(() => {
      var i;
      const e = (i = h.record) == null ? void 0 : i.options.height;
      return e || "100%";
    });
    function z(e) {
      const i = ne(p.value.parameter, ",", ":");
      e && (i[s.value.params] = e), ie(p.value.method || "post", p.value.url, i).then((r) => {
        u.value = r.legend, l.value = r.seriesData, f();
      }).catch(() => {
      });
    }
    function f() {
      var r, y, C, $;
      if (!c.value) return;
      const e = xe.init(c.value);
      b.value = e;
      const i = p.value.legend;
      e.setOption(
        {
          color: d.value,
          title: [
            {
              text: p.value.text,
              subtext: p.value.subtext,
              textStyle: {
                color: p.value.textColor,
                fontSize: p.value.textSize
              },
              subtextStyle: {
                color: p.value.subtextColor,
                fontSize: p.value.subtextSize
              },
              show: p.value.textShow,
              top: (r = p.value.position) == null ? void 0 : r.top,
              left: (y = p.value.position) == null ? void 0 : y.left,
              right: (C = p.value.position) == null ? void 0 : C.right,
              bottom: ($ = p.value.position) == null ? void 0 : $.bottom
            }
          ],
          tooltip: {
            trigger: "item",
            formatter: (P) => P.marker + " " + P.name + "：" + P.value + " (" + P.percent + "%)"
          },
          legend: {
            show: i == null ? void 0 : i.show,
            left: i == null ? void 0 : i.left,
            top: i == null ? void 0 : i.top,
            right: i == null ? void 0 : i.right,
            bottom: i == null ? void 0 : i.bottom,
            type: i == null ? void 0 : i.type,
            orient: i == null ? void 0 : i.orient,
            itemWidth: i == null ? void 0 : i.itemWidth,
            itemHeight: i == null ? void 0 : i.itemHeight,
            data: u.value,
            textStyle: {
              fontSize: i == null ? void 0 : i.textSize
            }
          },
          series: [
            {
              name: "消费类型",
              type: "pie",
              icon: "circle",
              radius: p.value.radius ? p.value.radius.split(",") : void 0,
              center: p.value.center ? p.value.center.split(",") : void 0,
              roseType: p.value.roseType,
              itemStyle: {
                normal: {
                  borderColor: "#fff",
                  borderWidth: 1
                }
              },
              data: l.value,
              label: {},
              labelLine: {
                normal: {
                  show: !0
                }
              }
            }
          ]
        },
        !0
      ), e.resize();
    }
    return (e, i) => {
      const r = S("a-card-meta"), y = S("a-card");
      return v(), T(y, { hoverable: !0 }, de({
        default: a(() => [
          t(r, null, {
            description: a(() => [
              x("div", {
                ref_key: "pieChartEl",
                ref: c,
                style: W({ width: m.value, height: k.value })
              }, null, 4)
            ]),
            _: 1
          })
        ]),
        _: 2
      }, [
        p.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: p.value.iconFont,
              class: "card-title-icon",
              style: W({ color: p.value.iconFontColor })
            }, null, 8, ["icon", "style"]),
            x("span", null, A(p.value.title), 1)
          ]),
          key: "0"
        } : void 0,
        p.value.action && p.value.titleShow ? {
          name: "extra",
          fn: a(() => [
            t(ce, {
              "form-type": p.value.formType,
              "form-options": s.value,
              onSendCurrent: z
            }, null, 8, ["form-type", "form-options"])
          ]),
          key: "1"
        } : void 0
      ]), 1024);
    };
  }
}), Ft = { class: "portal-calendar__events" }, Pt = /* @__PURE__ */ B({
  name: "CPortalCalendar",
  __name: "calendar",
  props: {
    record: {}
  },
  setup(o) {
    const h = o, u = D([]);
    function l(d) {
      return {
        title: d.text,
        startDate: d.startDate,
        endDate: d.endDate,
        eventType: d.eventType,
        uuid: d.uuid
      };
    }
    function p() {
      var b;
      const d = ((b = h.record) == null ? void 0 : b.options) || {}, c = ne(d.parameter, ",", ":");
      ie(d.method || "post", d.url, c).then((m) => {
        if (m && m.statusCode !== 300) {
          const k = [];
          (m.forEach ? m : []).forEach((z) => {
            k.push(l(z));
          }), u.value = k;
        }
      }).catch(() => {
      });
    }
    function s(d) {
      const c = d.format("YYYY-MM-DD");
      return u.value.filter((b) => String(b.startDate).indexOf(c) === 0);
    }
    return j(
      () => h.record,
      () => p(),
      { deep: !0, immediate: !0 }
    ), (d, c) => {
      const b = S("a-badge"), m = S("a-calendar"), k = S("a-card");
      return v(), T(k, {
        bordered: !1,
        class: "portal-calendar"
      }, {
        default: a(() => [
          t(m, { fullscreen: !1 }, {
            dateCellRender: a(({ current: z }) => [
              x("ul", Ft, [
                (v(!0), U(H, null, N(s(z), (f) => (v(), U("li", {
                  key: f.uuid
                }, [
                  t(b, {
                    status: "processing",
                    text: f.text
                  }, null, 8, ["text"])
                ]))), 128))
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
}), Vt = /* @__PURE__ */ G(Pt, [["__scopeId", "data-v-db17ac9d"]]), Ht = { class: "portal-weather__icon" }, Bt = /* @__PURE__ */ B({
  name: "CPortalWeather",
  __name: "weather",
  props: {
    height: { default: "300px" },
    layout: { default: "1" }
  },
  setup(o) {
    return (h, u) => (v(), U("div", {
      class: "portal-weather",
      style: W({ height: o.height })
    }, [
      x("div", {
        class: Y(["portal-weather__layout", o.layout === "2" ? "vertical" : "horizontal"])
      }, [
        x("div", Ht, [
          t(X, {
            icon: "tianqi",
            size: o.layout === "2" ? "48px" : "36px",
            color: "#ffc53d"
          }, null, 8, ["size"])
        ]),
        u[0] || (u[0] = x("div", { class: "portal-weather__info" }, [
          x("div", { class: "portal-weather__temp" }, "24°C"),
          x("div", { class: "portal-weather__desc" }, "晴 · 东南风 3 级"),
          x("div", { class: "portal-weather__city" }, "示例城市")
        ], -1))
      ], 2)
    ], 4));
  }
}), Mt = /* @__PURE__ */ G(Bt, [["__scopeId", "data-v-295cbcd7"]]), At = { class: "list-title" }, Rt = { class: "list-action" }, Nt = /* @__PURE__ */ B({
  name: "CPortalFlowCard",
  __name: "flow-card",
  props: {
    record: {}
  },
  setup(o) {
    const h = o;
    let u = null;
    try {
      u = we();
    } catch {
      u = null;
    }
    const l = D([]), p = D(!0), s = D({}), d = D({}), c = D({
      size: "small",
      onChange: (f) => {
        m(f);
      },
      current: 1,
      pageSize: 10
    });
    j(
      () => h.record,
      (f) => {
        var e;
        s.value = (f == null ? void 0 : f.options) || {}, d.value = ((e = f == null ? void 0 : f.options) == null ? void 0 : e.formOptions) || {};
      },
      { deep: !0, immediate: !0 }
    );
    const b = K(() => (c.value.pageSize = s.value.pageSize ? s.value.pageSize : 7, k(), s.value.pagination ? c.value : !1));
    function m(f) {
      c.value.current = f, k();
    }
    function k(f) {
      let e = ne(s.value.parameter, ",", ":");
      e = {
        ...e,
        pageSize: s.value.pageSize ? s.value.pageSize : 7,
        pageNo: c.value.current ? c.value.current : 1
      }, f && (e[d.value.params] = f), ie(s.value.method || "post", s.value.url, e).then((i) => {
        l.value = i.rows, c.value.current = i.pageNo, c.value.pageSize = i.pageSize, c.value.total = i.totalCount;
      }).catch(() => {
      }).finally(() => {
        p.value = !1;
      });
    }
    function z() {
      s.value.isShowList && u && u.push({ path: s.value.listUrl });
    }
    return ve(() => {
      k();
    }), (f, e) => {
      const i = S("a-list-item-meta"), r = S("a-tag"), y = S("a-list-item"), C = S("a-list"), $ = S("a-card");
      return v(), T($, {
        hoverable: !0,
        class: "art-card-15696",
        style: W({ overflow: "auto", height: s.value.height })
      }, de({
        extra: a(() => [
          s.value.action && s.value.titleShow ? (v(), T(ce, {
            key: 0,
            "form-type": s.value.formType,
            "form-options": d.value,
            onSendCurrent: k
          }, null, 8, ["form-type", "form-options"])) : F("", !0),
          s.value.isShowList ? (v(), U("a", {
            key: 1,
            style: { "margin-left": "8px" },
            onClick: e[0] || (e[0] = (P) => z())
          }, [
            e[1] || (e[1] = g(" 更多 ", -1)),
            t(M($e))
          ])) : F("", !0)
        ]),
        default: a(() => [
          t(C, {
            class: "demo-loadmore-list123456",
            loading: p.value,
            "item-layout": "horizontal",
            "data-source": l.value,
            pagination: b.value
          }, {
            renderItem: a(({ item: P }) => [
              t(y, { style: { cursor: "pointer" } }, {
                default: a(() => [
                  t(i, null, {
                    title: a(() => [
                      x("span", At, A(P.formName), 1)
                    ]),
                    _: 2
                  }, 1024),
                  x("div", Rt, [
                    x("span", null, A(P.flowStartTime), 1),
                    t(r, {
                      color: "cyan",
                      class: "margin-left-xs",
                      style: { overflow: "unset" }
                    }, {
                      default: a(() => [...e[2] || (e[2] = [
                        g(" 办理 ", -1)
                      ])]),
                      _: 1
                    }),
                    t(r, {
                      style: { overflow: "unset" },
                      color: "blue"
                    }, {
                      default: a(() => [...e[3] || (e[3] = [
                        g(" 流程图 ", -1)
                      ])]),
                      _: 1
                    })
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 1
          }, 8, ["loading", "data-source", "pagination"])
        ]),
        _: 2
      }, [
        s.value.titleShow ? {
          name: "title",
          fn: a(() => [
            t(X, {
              icon: s.value.iconFont,
              class: "card-title-icon",
              style: W({ color: s.value.iconFontColor })
            }, null, 8, ["icon", "style"]),
            x("span", null, A(s.value.title), 1)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["style"]);
    };
  }
}), Et = /* @__PURE__ */ G(Nt, [["__scopeId", "data-v-e423ad83"]]), Yt = { class: "mini-card-1598357132" }, Wt = {
  key: 0,
  class: "mini-card-horizontal"
}, jt = ["onClick"], Kt = ["onClick"], Jt = { class: "mini-card-vertical-iconBox" }, Gt = /* @__PURE__ */ B({
  name: "CPortalMiniCard",
  __name: "mini-card",
  props: {
    record: {}
  },
  setup(o) {
    const h = o;
    let u = null;
    try {
      u = we();
    } catch {
      u = null;
    }
    const l = D({});
    j(
      () => h.record,
      (s) => {
        l.value = (s == null ? void 0 : s.options) || {};
      },
      { deep: !0, immediate: !0 }
    );
    function p(s) {
      s.url && u && u.push(s.url);
    }
    return (s, d) => {
      const c = S("a-col"), b = S("a-row");
      return v(), U("div", Yt, [
        t(b, {
          gutter: [o.record.options.gutters, o.record.options.vgutters],
          class: "cardList-wrapper-row-159357"
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(l.value.columns, (m, k) => (v(), T(c, {
              xs: o.record.options.col.xs,
              md: o.record.options.col.md,
              sm: o.record.options.col.sm,
              lg: o.record.options.col.lg,
              xxl: o.record.options.col.xxl,
              key: k
            }, {
              default: a(() => [
                l.value.layout === "vertical" ? (v(), U("div", Wt, [
                  x("div", {
                    class: "mini-card-iconBox",
                    onClick: (z) => p(m),
                    style: W({
                      background: m.background,
                      width: l.value.width,
                      height: l.value.height,
                      borderRadius: l.value.borderRadius
                    })
                  }, [
                    t(X, {
                      icon: m.iconFont,
                      size: l.value.iconFontSize + "px",
                      class: "mini-card-icon"
                    }, null, 8, ["icon", "size"])
                  ], 12, jt),
                  x("div", {
                    class: "mini-card-title",
                    style: W({ fontSize: l.value.fontSize + "px", width: l.value.width })
                  }, A(m.title), 5)
                ])) : (v(), U("div", {
                  key: 1,
                  class: "mini-card-vertical",
                  style: W({
                    background: m.background,
                    width: l.value.width,
                    height: l.value.height,
                    borderRadius: l.value.borderRadius
                  }),
                  onClick: (z) => p(m)
                }, [
                  x("div", Jt, [
                    t(X, {
                      icon: m.iconFont,
                      size: l.value.iconFontSize + "px",
                      class: "mini-card-vertical-icon"
                    }, null, 8, ["icon", "size"])
                  ]),
                  x("div", {
                    class: "mini-card-vertical-title",
                    style: W({ fontSize: l.value.fontSize + "px", fontWeight: l.value.fontWeight })
                  }, A(m.title), 5)
                ], 12, Kt))
              ]),
              _: 2
            }, 1032, ["xs", "md", "sm", "lg", "xxl"]))), 128))
          ]),
          _: 1
        }, 8, ["gutter"])
      ]);
    };
  }
}), _t = /* @__PURE__ */ G(Gt, [["__scopeId", "data-v-f623b5f8"]]), Me = /* @__PURE__ */ B({
  name: "CPortalWidgetListItem",
  __name: "list-item",
  props: {
    record: {}
  },
  setup(o) {
    const h = {
      card: xt,
      list: zt,
      timeLine: Lt,
      bar: Ot,
      line: It,
      pie: $t,
      calendar: Vt,
      weather: Mt,
      flowCard: Et,
      miniCard: _t
    };
    return (u, l) => (v(), U("div", null, [
      h[o.record.type] ? (v(), T(Ue(h[o.record.type]), {
        key: 0,
        record: o.record
      }, null, 8, ["record"])) : F("", !0)
    ]));
  }
}), qt = { class: "form-item-box" }, Xt = /* @__PURE__ */ B({
  name: "CPortalListNode",
  __name: "list-node",
  props: {
    record: {},
    selectItem: { default: () => ({}) },
    hideModel: { type: Boolean, default: !1 }
  },
  emits: ["handle-select-item", "handle-copy", "handle-delete", "handle-show-right-menu"],
  setup(o, { emit: h }) {
    const u = h;
    return (l, p) => (v(), U("div", {
      class: Y(["drag-move-box", { active: o.record.key === o.selectItem.key }]),
      onClick: p[2] || (p[2] = ae((s) => u("handle-select-item", o.record), ["stop"]))
    }, [
      x("div", qt, [
        t(Me, { record: o.record }, null, 8, ["record"])
      ]),
      x("div", {
        class: Y(["copy", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
        onClick: p[0] || (p[0] = ae((s) => u("handle-copy"), ["stop"]))
      }, [
        t(M(ge))
      ], 2),
      x("div", {
        class: Y(["delete", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
        onClick: p[1] || (p[1] = ae((s) => u("handle-delete"), ["stop"]))
      }, [
        t(M(oe))
      ], 2)
    ], 2));
  }
}), Qt = { class: "grid-col" }, Zt = /* @__PURE__ */ B({
  name: "CPortalLayoutItem",
  __name: "layout-item",
  props: {
    record: { type: Object, required: !0 },
    selectItem: { type: Object, required: !0 },
    startType: { type: String, required: !0 },
    insertAllowedType: { type: Array, required: !0 },
    hideModel: { type: Boolean, default: !1 }
  },
  emits: [
    "handle-select-item",
    "handle-copy",
    "handle-delete",
    "handle-show-right-menu",
    "handle-col-add",
    "drag-start"
  ],
  setup(o, { emit: h }) {
    const u = h;
    function l(d, c, b, m) {
      u("handle-show-right-menu", d, c, b, m);
    }
    function p(d) {
      u("handle-select-item", d);
    }
    function s(d, c) {
      u("handle-col-add", d, c);
    }
    return (d, c) => {
      const b = S("CPortalLayoutItem"), m = S("a-col"), k = S("a-row"), z = S("a-tab-pane"), f = S("a-tabs");
      return v(), U("div", {
        class: Y({
          "layout-width": ["grid", "table", "card", "divider", "html"].includes(o.record.type)
        })
      }, [
        o.record.type === "grid" ? (v(), U("div", {
          key: 0,
          class: Y(["grid-box", { active: o.record.key === o.selectItem.key }]),
          onClick: c[4] || (c[4] = ae((e) => p(o.record), ["stop"]))
        }, [
          t(k, {
            class: "grid-row",
            gutter: [o.record.options.gutters, o.record.options.vgutters]
          }, {
            default: a(() => [
              (v(!0), U(H, null, N(o.record.columns, (e, i) => (v(), T(m, {
                class: "grid-col",
                key: i,
                span: e.span || 0
              }, {
                default: a(() => [
                  t(M(me), {
                    tag: "div",
                    class: "draggable-box",
                    modelValue: e.list,
                    "onUpdate:modelValue": (r) => e.list = r,
                    "item-key": "key",
                    group: "index-draggable",
                    "ghost-class": "moving",
                    animation: 180,
                    handle: ".drag-move",
                    onStart: (r) => u("drag-start", r, e.list),
                    onAdd: (r) => u("handle-col-add", r, e.list)
                  }, {
                    item: a(({ element: r }) => [
                      t(b, {
                        class: "drag-move",
                        record: r,
                        "select-item": o.selectItem,
                        "start-type": o.startType,
                        "insert-allowed-type": o.insertAllowedType,
                        "hide-model": o.hideModel,
                        onHandleSelectItem: p,
                        onHandleColAdd: s,
                        onHandleCopy: c[0] || (c[0] = (y) => u("handle-copy")),
                        onHandleDelete: c[1] || (c[1] = (y) => u("handle-delete")),
                        onHandleShowRightMenu: l
                      }, null, 8, ["record", "select-item", "start-type", "insert-allowed-type", "hide-model"])
                    ]),
                    _: 1
                  }, 8, ["modelValue", "onUpdate:modelValue", "onStart", "onAdd"])
                ]),
                _: 2
              }, 1032, ["span"]))), 128))
            ]),
            _: 1
          }, 8, ["gutter"]),
          x("div", {
            class: Y(["copy", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
            onClick: c[2] || (c[2] = ae((e) => u("handle-copy"), ["stop"]))
          }, [
            t(M(ge))
          ], 2),
          x("div", {
            class: Y(["delete", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
            onClick: c[3] || (c[3] = ae((e) => u("handle-delete"), ["stop"]))
          }, [
            t(M(oe))
          ], 2)
        ], 2)) : o.record.type === "tabs" ? (v(), U("div", {
          key: 1,
          class: Y(["grid-box", { active: o.record.key === o.selectItem.key }]),
          onClick: c[9] || (c[9] = ae((e) => p(o.record), ["stop"]))
        }, [
          t(f, {
            class: "grid-row",
            "default-active-key": 0,
            "tab-bar-gutter": o.record.options.tabBarGutter || null,
            type: o.record.options.type,
            size: o.record.options.size,
            "tab-position": o.record.options.tabPosition,
            animated: o.record.options.animated
          }, {
            default: a(() => [
              (v(!0), U(H, null, N(o.record.columns, (e, i) => (v(), T(z, {
                key: i,
                tab: e.label
              }, {
                default: a(() => [
                  x("div", Qt, [
                    t(M(me), {
                      tag: "div",
                      class: "draggable-box",
                      modelValue: e.list,
                      "onUpdate:modelValue": (r) => e.list = r,
                      "item-key": "key",
                      group: "index-draggable",
                      "ghost-class": "moving",
                      animation: 180,
                      handle: ".drag-move",
                      onStart: (r) => u("drag-start", r, e.list),
                      onAdd: (r) => u("handle-col-add", r, e.list)
                    }, {
                      item: a(({ element: r }) => [
                        t(b, {
                          class: "drag-move",
                          record: r,
                          "select-item": o.selectItem,
                          "start-type": o.startType,
                          "insert-allowed-type": o.insertAllowedType,
                          "hide-model": o.hideModel,
                          onHandleSelectItem: p,
                          onHandleColAdd: s,
                          onHandleCopy: c[5] || (c[5] = (y) => u("handle-copy")),
                          onHandleDelete: c[6] || (c[6] = (y) => u("handle-delete")),
                          onHandleShowRightMenu: l
                        }, null, 8, ["record", "select-item", "start-type", "insert-allowed-type", "hide-model"])
                      ]),
                      _: 1
                    }, 8, ["modelValue", "onUpdate:modelValue", "onStart", "onAdd"])
                  ])
                ]),
                _: 2
              }, 1032, ["tab"]))), 128))
            ]),
            _: 1
          }, 8, ["tab-bar-gutter", "type", "size", "tab-position", "animated"]),
          x("div", {
            class: Y(["copy", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
            onClick: c[7] || (c[7] = ae((e) => u("handle-copy"), ["stop"]))
          }, [
            t(M(ge))
          ], 2),
          x("div", {
            class: Y(["delete", o.record.key === o.selectItem.key ? "active" : "unactivated"]),
            onClick: c[8] || (c[8] = ae((e) => u("handle-delete"), ["stop"]))
          }, [
            t(M(oe))
          ], 2)
        ], 2)) : (v(), T(Xt, {
          key: o.record.key,
          record: o.record,
          "select-item": o.selectItem,
          "hide-model": o.hideModel,
          onHandleSelectItem: p,
          onHandleCopy: c[10] || (c[10] = (e) => u("handle-copy")),
          onHandleDelete: c[11] || (c[11] = (e) => u("handle-delete")),
          onHandleShowRightMenu: c[12] || (c[12] = (e) => u("handle-show-right-menu"))
        }, null, 8, ["record", "select-item", "hide-model"]))
      ], 2);
    };
  }
}), el = { class: "form-panel" }, tl = { class: "hint-text" }, Ae = /* @__PURE__ */ B({
  name: "CPortalLayoutPanel",
  __name: "layout-panel",
  props: {
    noModel: {},
    startType: {},
    data: {},
    selectItem: {},
    hideModel: { type: Boolean }
  },
  emits: ["handle-set-select-item", "fetch-data"],
  setup(o, { emit: h }) {
    const u = o, l = h, p = D([
      "list",
      "card",
      "bar",
      "pie",
      "line",
      "calendar",
      "timeLine",
      "weather",
      "flowCard"
    ]);
    function s(z) {
      const f = z.newIndex, e = JSON.stringify(u.data.list);
      u.data.list = JSON.parse(e), delete u.data.list[f].component, l("handle-set-select-item", u.data.list[f], 1);
    }
    function d(z, f, e = !1) {
      const i = z.newIndex, r = f[i].type + "_" + (/* @__PURE__ */ new Date()).getTime();
      if (f[i].key === "" || e) {
        if (f[i] = {
          ...f[i],
          key: r,
          model: r
        }, u.noModel.includes(f[i].type) && delete f[i].model, typeof f[i].options < "u") {
          const C = JSON.stringify(f[i].options);
          f[i].options = JSON.parse(C);
        }
        if (typeof f[i].rules < "u") {
          const C = JSON.stringify(f[i].rules);
          f[i].rules = JSON.parse(C);
        }
        if (typeof f[i].list < "u" && (f[i].list = []), typeof f[i].columns < "u") {
          const C = JSON.stringify(f[i].columns);
          f[i].columns = JSON.parse(C), f[i].columns.forEach(($) => {
            $.list = [];
          });
        }
      }
      const y = JSON.stringify(f[i]);
      f[i] = JSON.parse(y), l("handle-set-select-item", f[i], 1);
    }
    function c(z, f) {
      l("handle-set-select-item", f[z.oldIndex]);
    }
    function b(z) {
      l("handle-set-select-item", z);
    }
    function m(z = !0, f) {
      const e = (i) => {
        i.forEach((r, y) => {
          var C;
          if (r.key === ((C = u.selectItem) == null ? void 0 : C.key)) {
            z ? i.splice(y + 1, 0, r) : i.splice(y + 1, 0, f);
            const $ = { newIndex: y + 1 };
            d($, i, !0);
            return;
          }
          (r.type === "grid" || r.type === "tabs") && r.columns.forEach(($) => {
            e($.list);
          });
        });
      };
      e(u.data.list);
    }
    function k() {
      const z = (f) => f.filter((e, i) => {
        var r;
        return (e.type === "grid" || e.type === "tabs") && e.columns.forEach((y) => {
          y.list = z(y.list);
        }), e.key !== ((r = u.selectItem) == null ? void 0 : r.key) ? !0 : (l("handle-set-select-item", f[i], 0), !1);
      });
      u.data.list = z(u.data.list);
    }
    return (z, f) => (v(), U("div", el, [
      te(x("p", tl, "从左侧选择控件添加", 512), [
        [le, o.data.list.length === 0]
      ]),
      t(M(me), {
        tag: "div",
        class: "draggable-box",
        style: { width: "100%" },
        modelValue: o.data.list,
        "onUpdate:modelValue": f[0] || (f[0] = (e) => o.data.list = e),
        "item-key": "key",
        group: "index-draggable",
        "ghost-class": "moving",
        animation: 180,
        handle: ".drag-move",
        onAdd: s,
        onStart: c
      }, {
        item: a(({ element: e }) => [
          t(Zt, {
            class: "drag-move",
            record: e,
            "select-item": o.selectItem,
            "start-type": o.startType,
            "insert-allowed-type": p.value,
            "hide-model": o.hideModel,
            onDragStart: c,
            onHandleSelectItem: b,
            onHandleCopy: m,
            onHandleDelete: k,
            onHandleColAdd: d
          }, null, 8, ["record", "select-item", "start-type", "insert-allowed-type", "hide-model"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]));
  }
}), ll = { class: "operating-area" }, al = { class: "left-btn-box" }, ol = { class: "right-btn-box" }, nl = /* @__PURE__ */ B({
  name: "CPortalOperatingArea",
  __name: "operating-area",
  props: {
    toolbars: { default: () => ["save", "preview", "reset", "close"] },
    showToolbarsText: { type: Boolean, default: !1 }
  },
  emits: ["handleSave", "handlePreview", "handleReset", "handleClose"],
  setup(o, { emit: h }) {
    const u = h;
    return (l, p) => {
      const s = S("a-button"), d = S("a-tooltip");
      return v(), U("div", ll, [
        x("div", al, [
          t(s, {
            type: "link",
            onClick: p[0] || (p[0] = (c) => u("handleSave"))
          }, {
            icon: a(() => [
              t(M(be))
            ]),
            default: a(() => [
              p[4] || (p[4] = g(" 保存 ", -1))
            ]),
            _: 1
          }),
          t(s, {
            type: "link",
            onClick: p[1] || (p[1] = (c) => u("handlePreview"))
          }, {
            icon: a(() => [
              t(M(be))
            ]),
            default: a(() => [
              p[5] || (p[5] = g(" 预览 ", -1))
            ]),
            _: 1
          }),
          t(s, {
            type: "link",
            class: "delete-btn",
            onClick: p[2] || (p[2] = (c) => u("handleReset"))
          }, {
            icon: a(() => [
              t(M(oe))
            ]),
            default: a(() => [
              p[6] || (p[6] = g(" 清空 ", -1))
            ]),
            _: 1
          }),
          Z(l.$slots, "left-action", {}, void 0, !0)
        ]),
        x("div", ol, [
          Z(l.$slots, "right-action", {}, void 0, !0),
          t(d, { title: "关闭" }, {
            default: a(() => [
              o.toolbars.includes("close") ? (v(), U("a", {
                key: 0,
                class: "close-btn",
                onClick: p[3] || (p[3] = (c) => u("handleClose"))
              }, [
                t(M(tt))
              ])) : F("", !0)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), fe = /* @__PURE__ */ G(nl, [["__scopeId", "data-v-64e76196"]]), il = { class: "c-color-picker" }, rl = ["title"], ul = ["value", "disabled"], sl = /* @__PURE__ */ B({
  name: "CPortalColorPicker",
  __name: "color-picker",
  props: {
    modelValue: { default: "" },
    disabled: { type: Boolean, default: !1 },
    placeholder: { default: "" },
    showText: { type: Boolean, default: !0 }
  },
  emits: ["change", "update:modelValue"],
  setup(o, { emit: h }) {
    const u = o, l = h, p = K(() => {
      const c = /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.exec(u.modelValue || "");
      return c ? c[1].length === 3 ? "#" + c[1].split("").map((b) => b + b).join("") : u.modelValue : "#000000";
    });
    function s(c) {
      const b = c && c.target ? c.target.value : String(c);
      l("change", b), l("update:modelValue", b);
    }
    function d(c) {
      const b = c && c.target ? c.target.value : String(c);
      l("change", b), l("update:modelValue", b);
    }
    return (c, b) => {
      const m = S("a-input");
      return v(), U("div", il, [
        o.showText ? (v(), T(m, {
          key: 0,
          class: "c-color-picker-text",
          value: o.modelValue,
          disabled: o.disabled,
          placeholder: o.placeholder,
          onChange: s
        }, null, 8, ["value", "disabled", "placeholder"])) : F("", !0),
        x("div", {
          class: Y(["c-color-swatch", { "c-color-swatch-only": !o.showText }]),
          style: W({ background: o.modelValue || "transparent" }),
          title: o.modelValue
        }, [
          x("input", {
            type: "color",
            class: "c-color-picker-input",
            value: p.value,
            disabled: o.disabled,
            onInput: d
          }, null, 40, ul)
        ], 14, rl)
      ]);
    };
  }
}), se = /* @__PURE__ */ G(sl, [["__scopeId", "data-v-de96b69e"]]), dl = { class: "option-change-container" }, cl = ["onClick"], pl = ["onClick"], vl = ["onClick"], ml = ["onClick"], fl = ["onClick"], yl = /* @__PURE__ */ B({
  name: "CPortalChangeOption",
  __name: "change-option",
  props: {
    modelValue: { default: () => [] },
    type: { default: "option" }
  },
  emits: ["update:modelValue"],
  setup(o, { emit: h }) {
    const u = o, l = h;
    function p(r) {
      l("update:modelValue", r);
    }
    function s(r) {
      return r ? typeof r == "string" ? r : typeof r.toHexString == "function" ? r.toHexString() : String(r) : "";
    }
    function d() {
      const r = [
        ...u.modelValue,
        {
          value: `${u.modelValue.length + 1}`,
          label: "选项" + (u.modelValue.length + 1),
          list: u.type === "tab" ? [] : void 0
        }
      ];
      p(r);
    }
    function c() {
      const r = [
        ...u.modelValue,
        {
          value: `${u.modelValue.length + 1}`,
          label: "卡片" + (u.modelValue.length + 1),
          unit: "个",
          count: "text",
          icon: "",
          backgroundColor: "linear-gradient(67.0deg,#eb5008 0.0,#e02e87 100.0%)"
        }
      ];
      p(r);
    }
    function b() {
      const r = [
        ...u.modelValue,
        {
          title: "卡片" + (u.modelValue.length + 1),
          iconFont: "tree",
          background: "#ff0000",
          url: ""
        }
      ];
      p(r);
    }
    function m() {
      const r = [...u.modelValue, { span: 12, list: [] }];
      p(r);
    }
    function k(r) {
      p(u.modelValue.filter((y, C) => C !== r));
    }
    function z(r, y) {
      const C = u.modelValue;
      C[y].backgroundColor = s(r), p(C);
    }
    function f(r, y) {
      const C = u.modelValue;
      C[y].background = s(r), p(C);
    }
    function e() {
      const r = u.modelValue;
      r.push("#000"), p(r);
    }
    function i(r, y) {
      const C = u.modelValue;
      C[y].value = s(r), p(C);
    }
    return (r, y) => {
      const C = S("a-input"), $ = S("a-col"), P = S("a-row"), R = S("a-input-number");
      return v(), U("div", dl, [
        o.type === "option" || o.type === "tab" ? (v(), T(P, {
          key: 0,
          gutter: 8
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.modelValue, (I, L) => (v(), U("div", {
              class: "option-change-box",
              key: L
            }, [
              t($, { span: 9 }, {
                default: a(() => [
                  t(C, {
                    value: I.label,
                    "onUpdate:value": (O) => I.label = O,
                    placeholder: "名称"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 9 }, {
                default: a(() => [
                  t(C, {
                    value: I.value,
                    "onUpdate:value": (O) => I.value = O,
                    placeholder: "值"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 6 }, {
                default: a(() => [
                  x("div", {
                    onClick: (O) => k(L),
                    class: "option-delete-box"
                  }, [
                    t(M(oe))
                  ], 8, cl)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            t($, { span: 24 }, {
              default: a(() => [
                x("a", { onClick: d }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : F("", !0),
        o.type === "card" ? (v(), T(P, {
          key: 1,
          gutter: 8
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.modelValue, (I, L) => (v(), U("div", {
              class: "option-change-box",
              key: L
            }, [
              t($, { span: 8 }, {
                default: a(() => [
                  t(C, {
                    value: I.label,
                    "onUpdate:value": (O) => I.label = O,
                    placeholder: "文字"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 8 }, {
                default: a(() => [
                  t(C, {
                    value: I.icon,
                    "onUpdate:value": (O) => I.icon = O,
                    placeholder: "图标"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 8 }, {
                default: a(() => [
                  t(C, {
                    value: I.unit,
                    "onUpdate:value": (O) => I.unit = O,
                    placeholder: "单位"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 12 }, {
                default: a(() => [
                  t(C, {
                    value: I.count,
                    "onUpdate:value": (O) => I.count = O,
                    placeholder: "键值"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 8 }, {
                default: a(() => [
                  t(se, {
                    "model-value": I.backgroundColor,
                    "show-text": !1,
                    onChange: (O) => z(O, L)
                  }, null, 8, ["model-value", "onChange"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 4 }, {
                default: a(() => [
                  x("div", {
                    onClick: (O) => k(L),
                    class: "option-delete-box"
                  }, [
                    t(M(oe))
                  ], 8, pl)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            t($, { span: 24 }, {
              default: a(() => [
                x("a", { onClick: c }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : o.type === "colspan" ? (v(), T(P, {
          key: 2,
          gutter: 8
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.modelValue, (I, L) => (v(), U("div", {
              class: "option-change-box",
              key: L
            }, [
              t($, { span: 18 }, {
                default: a(() => [
                  t(R, {
                    style: { width: "100%" },
                    max: 24,
                    value: I.span,
                    "onUpdate:value": (O) => I.span = O,
                    placeholder: "名称"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 6 }, {
                default: a(() => [
                  x("div", {
                    onClick: (O) => k(L),
                    class: "option-delete-box"
                  }, [
                    t(M(oe))
                  ], 8, vl)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            t($, { span: 24 }, {
              default: a(() => [
                x("a", { onClick: m }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : F("", !0),
        o.type === "miniCard" ? (v(), T(P, {
          key: 3,
          gutter: 8
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.modelValue, (I, L) => (v(), U("div", {
              class: "option-change-box",
              key: L
            }, [
              t($, { span: 9 }, {
                default: a(() => [
                  t(C, {
                    value: I.title,
                    "onUpdate:value": (O) => I.title = O,
                    placeholder: "文字"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 9 }, {
                default: a(() => [
                  t(C, {
                    value: I.iconFont,
                    "onUpdate:value": (O) => I.iconFont = O,
                    placeholder: "图标"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 4 }, {
                default: a(() => [
                  t(se, {
                    "model-value": I.background,
                    "show-text": !1,
                    onChange: (O) => f(O, L)
                  }, null, 8, ["model-value", "onChange"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 22 }, {
                default: a(() => [
                  t(C, {
                    value: I.url,
                    "onUpdate:value": (O) => I.url = O,
                    placeholder: "url"
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 2 }, {
                default: a(() => [
                  x("div", {
                    onClick: (O) => k(L),
                    class: "option-delete-box"
                  }, [
                    t(M(oe))
                  ], 8, ml)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            t($, { span: 24 }, {
              default: a(() => [
                x("a", { onClick: b }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : F("", !0),
        o.type === "color" ? (v(), T(P, {
          key: 4,
          gutter: 8
        }, {
          default: a(() => [
            (v(!0), U(H, null, N(o.modelValue, (I, L) => (v(), U("div", {
              class: "option-change-box",
              key: L
            }, [
              t($, { span: 6 }, {
                default: a(() => [
                  t(se, {
                    "model-value": I.value,
                    "show-text": !1,
                    onChange: (O) => i(O, L)
                  }, null, 8, ["model-value", "onChange"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 14 }, {
                default: a(() => [
                  t(C, {
                    value: I.value,
                    "onUpdate:value": (O) => I.value = O
                  }, null, 8, ["value", "onUpdate:value"])
                ]),
                _: 2
              }, 1024),
              t($, { span: 4 }, {
                default: a(() => [
                  x("div", {
                    onClick: (O) => k(L),
                    class: "option-delete-box"
                  }, [
                    t(M(oe))
                  ], 8, fl)
                ]),
                _: 2
              }, 1024)
            ]))), 128)),
            t($, { span: 24 }, {
              default: a(() => [
                x("a", { onClick: e }, "添加")
              ]),
              _: 1
            })
          ]),
          _: 1
        })) : F("", !0)
      ]);
    };
  }
}), ue = /* @__PURE__ */ G(yl, [["__scopeId", "data-v-37a75af3"]]), bl = /* @__PURE__ */ B({
  name: "CPortalIconPicker",
  __name: "icon-picker",
  props: {
    value: { default: "" },
    placeholder: { default: "请选择图标" }
  },
  emits: ["update:value", "change"],
  setup(o, { emit: h }) {
    const u = o, l = h, p = [
      { value: "xinwen", label: "新闻" },
      { value: "tree", label: "目录" },
      { value: "richeng", label: "日程" },
      { value: "shijianzhou", label: "时间轴" },
      { value: "liucheng", label: "流程" },
      { value: "zhage", label: "栅格" },
      { value: "kapian", label: "卡片" },
      { value: "bingtu", label: "饼图" },
      { value: "tubiaozhexiantu", label: "折线图" },
      { value: "tubiaozhu", label: "柱状图" }
    ], s = K({
      get: () => u.value,
      set: (d) => {
        l("update:value", d), l("change", d);
      }
    });
    return (d, c) => {
      const b = S("a-select-option"), m = S("a-select");
      return v(), T(m, {
        value: s.value,
        "onUpdate:value": c[0] || (c[0] = (k) => s.value = k),
        "allow-clear": "",
        placeholder: o.placeholder
      }, {
        default: a(() => [
          (v(), U(H, null, N(p, (k) => t(b, {
            key: k.value,
            value: k.value
          }, {
            default: a(() => [
              t(X, {
                icon: k.value,
                style: { "margin-right": "6px" }
              }, null, 8, ["icon"]),
              g(" " + A(k.label), 1)
            ]),
            _: 2
          }, 1032, ["value"])), 64))
        ]),
        _: 1
      }, 8, ["value", "placeholder"]);
    };
  }
}), gl = { class: "properties-centent kk-checkbox" }, hl = { class: "head-title" }, wl = { class: "properties-body" }, xl = { class: "hint-box" }, kl = { class: "flex" }, Cl = { class: "flex" }, Sl = { class: "change-col-box" }, Tl = { class: "flex" }, Ul = { class: "flex" }, zl = { class: "flex" }, Dl = { class: "flex justify-between flex-wrap" }, Ll = {
  style: { width: "45%" },
  class: "flex"
}, Ol = {
  style: { width: "45%" },
  class: "flex"
}, Il = {
  style: { width: "45%" },
  class: "flex"
}, $l = {
  style: { width: "45%" },
  class: "flex"
}, Fl = { class: "flex justify-between flex-wrap" }, Pl = {
  style: { width: "45%" },
  class: "flex"
}, Vl = {
  style: { width: "45%" },
  class: "flex"
}, Hl = {
  style: { width: "45%" },
  class: "flex"
}, Bl = {
  style: { width: "45%" },
  class: "flex"
}, Ml = { class: "hint-box" }, Al = /* @__PURE__ */ B({
  name: "CPortalLayoutItemProperties",
  __name: "layout-item-properties",
  props: {
    selectItem: { type: Object, required: !0 },
    hideModel: { type: Boolean, default: !0 },
    designer: { type: String }
  },
  emits: ["fetch-data"],
  setup(o, { emit: h }) {
    const u = o, l = D({}), p = D(1), s = { xs: { span: 24 }, sm: { span: 7 } }, d = { xs: { span: 24 }, sm: { span: 17 } };
    j(
      () => u.selectItem,
      (f) => {
        l.value = f.options || {};
      },
      { deep: !0 }
    );
    function c(f) {
      return f ? typeof f == "string" ? f : typeof f.toHexString == "function" ? f.toHexString() : String(f) : "";
    }
    function b(f, e) {
      u.selectItem.options[e] = c(f);
    }
    function m(f) {
      l.value.col.xs = l.value.col.sm = l.value.col.md = l.value.col.lg = l.value.col.xl = l.value.col.xxl = f;
    }
    function k() {
    }
    function z(f) {
      u.selectItem.options.iconFont = f;
    }
    return (f, e) => {
      const i = S("a-input-number"), r = S("a-form-item"), y = S("a-input"), C = S("a-checkbox"), $ = S("a-slider"), P = S("a-radio"), R = S("a-radio-group"), I = S("a-radio-button"), L = S("a-select-option"), O = S("a-select"), q = S("a-input-group"), _ = S("a-textarea"), Q = S("a-divider"), E = S("a-collapse-panel"), re = S("a-collapse"), w = S("a-form");
      return v(), U("div", gl, [
        te(x("div", hl, "控件属性设置", 512), [
          [le, !o.selectItem.key]
        ]),
        x("div", wl, [
          te(x("p", xl, "未选择控件", 512), [
            [le, !o.selectItem.key]
          ]),
          te(t(w, { "label-align": "left" }, {
            default: a(() => [
              t(re, {
                activeKey: p.value,
                "onUpdate:activeKey": e[103] || (e[103] = (n) => p.value = n)
              }, {
                default: a(() => [
                  t(E, {
                    key: "1",
                    header: "控件基本属性"
                  }, {
                    default: a(() => [
                      ~["grid", "card", "miniCard"].indexOf(o.selectItem.type) ? (v(), T(r, {
                        key: 0,
                        label: "栅格间距",
                        "label-col": { xs: { span: 24 }, sm: { span: 6 } },
                        "wrapper-col": { xs: { span: 24 }, sm: { span: 18 } }
                      }, {
                        default: a(() => [
                          x("div", kl, [
                            e[104] || (e[104] = g(" 水平间距： ", -1)),
                            t(i, {
                              style: { width: "60% !important" },
                              min: 0,
                              max: 48,
                              value: l.value.gutters,
                              "onUpdate:value": e[0] || (e[0] = (n) => l.value.gutters = n),
                              placeholder: "请输入水平间距："
                            }, null, 8, ["value"])
                          ]),
                          x("div", Cl, [
                            e[105] || (e[105] = g(" 垂直间距： ", -1)),
                            t(i, {
                              style: { width: "60% !important" },
                              min: 0,
                              max: 48,
                              value: l.value.vgutters,
                              "onUpdate:value": e[1] || (e[1] = (n) => l.value.vgutters = n),
                              placeholder: "请输入垂直间距"
                            }, null, 8, ["value"])
                          ])
                        ]),
                        _: 1
                      })) : F("", !0),
                      o.selectItem.type === "grid" ? (v(), T(r, {
                        key: 1,
                        label: "列配置项",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(ue, {
                            modelValue: o.selectItem.columns,
                            "onUpdate:modelValue": e[2] || (e[2] = (n) => o.selectItem.columns = n),
                            type: "colspan"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })) : F("", !0),
                      ~["grid", "tabs"].indexOf(o.selectItem.type) ? F("", !0) : (v(), T(r, {
                        key: 2,
                        label: "标签",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(y, {
                            value: o.selectItem.label,
                            "onUpdate:value": e[3] || (e[3] = (n) => o.selectItem.label = n),
                            placeholder: "请输入"
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      })),
                      !~["grid", "tabs"].indexOf(o.selectItem.type) && o.designer === "admin" ? (v(), T(r, {
                        key: 3,
                        label: "可编辑",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(C, {
                            checked: l.value.design,
                            "onUpdate:checked": e[4] || (e[4] = (n) => l.value.design = n)
                          }, {
                            default: a(() => [...e[106] || (e[106] = [
                              g("可编辑", -1)
                            ])]),
                            _: 1
                          }, 8, ["checked"])
                        ]),
                        _: 1
                      })) : F("", !0),
                      ~["card", "miniCard"].indexOf(o.selectItem.type) ? (v(), U(H, { key: 4 }, [
                        t(r, {
                          label: "标签间距",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            x("div", Sl, [
                              t($, {
                                id: "test",
                                max: 24,
                                min: 0,
                                value: l.value.col.lg,
                                "onUpdate:value": e[5] || (e[5] = (n) => l.value.col.lg = n),
                                onChange: m
                              }, null, 8, ["value"])
                            ])
                          ]),
                          _: 1
                        }),
                        o.selectItem.type === "card" ? (v(), T(r, {
                          key: 0,
                          label: "列配置项",
                          "label-col": { span: 24 },
                          "wrapper-col": { xs: { span: 24 }, sm: { span: 24 } }
                        }, {
                          default: a(() => [
                            t(ue, {
                              modelValue: l.value.dataList,
                              "onUpdate:modelValue": e[6] || (e[6] = (n) => l.value.dataList = n),
                              type: "card"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        })) : F("", !0)
                      ], 64)) : F("", !0),
                      o.selectItem.type === "tabs" ? (v(), U(H, { key: 5 }, [
                        t(r, {
                          label: "标签间距",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              value: l.value.tabBarGutter,
                              "onUpdate:value": e[7] || (e[7] = (n) => l.value.tabBarGutter = n),
                              placeholder: "请输入"
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "页签配置",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(ue, {
                              modelValue: o.selectItem.columns,
                              "onUpdate:modelValue": e[8] || (e[8] = (n) => o.selectItem.columns = n),
                              type: "tab"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        }),
                        t(r, { label: "页签位置" }, {
                          default: a(() => [
                            t(R, {
                              "button-style": "solid",
                              value: l.value.tabPosition,
                              "onUpdate:value": e[9] || (e[9] = (n) => l.value.tabPosition = n)
                            }, {
                              default: a(() => [
                                t(P, { value: "top" }, {
                                  default: a(() => [...e[107] || (e[107] = [
                                    g("top", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(P, { value: "right" }, {
                                  default: a(() => [...e[108] || (e[108] = [
                                    g("right", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(P, { value: "bottom" }, {
                                  default: a(() => [...e[109] || (e[109] = [
                                    g("bottom", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(P, { value: "left" }, {
                                  default: a(() => [...e[110] || (e[110] = [
                                    g("left", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "页签类型",
                          "label-col": s
                        }, {
                          default: a(() => [
                            t(R, {
                              "button-style": "solid",
                              class: "tabs-type-radio",
                              value: l.value.type,
                              "onUpdate:value": e[10] || (e[10] = (n) => l.value.type = n)
                            }, {
                              default: a(() => [
                                t(I, { value: "line" }, {
                                  default: a(() => [...e[111] || (e[111] = [
                                    g("line", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(I, { value: "card" }, {
                                  default: a(() => [...e[112] || (e[112] = [
                                    g("card", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(I, { value: "editable-card" }, {
                                  default: a(() => [...e[113] || (e[113] = [
                                    g("editable-card", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(R, {
                              "button-style": "solid",
                              value: l.value.size,
                              "onUpdate:value": e[11] || (e[11] = (n) => l.value.size = n)
                            }, {
                              default: a(() => [
                                t(I, { value: "large" }, {
                                  default: a(() => [...e[114] || (e[114] = [
                                    g("large", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(I, { value: "default" }, {
                                  default: a(() => [...e[115] || (e[115] = [
                                    g("default", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(I, { value: "small" }, {
                                  default: a(() => [...e[116] || (e[116] = [
                                    g("small", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "操作属性",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.animated,
                              "onUpdate:checked": e[12] || (e[12] = (n) => l.value.animated = n)
                            }, {
                              default: a(() => [...e[117] || (e[117] = [
                                g("动画切换", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        })
                      ], 64)) : F("", !0),
                      ~["grid", "card", "tabs", "miniCard"].indexOf(o.selectItem.type) ? F("", !0) : (v(), U(H, { key: 6 }, [
                        typeof l.value.titleShow < "u" ? (v(), T(r, {
                          key: 0,
                          label: "显示标题",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.titleShow,
                              "onUpdate:checked": e[13] || (e[13] = (n) => l.value.titleShow = n)
                            }, {
                              default: a(() => [...e[118] || (e[118] = [
                                g("标题显示", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        })) : F("", !0),
                        t(r, {
                          label: "标题",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.title,
                              "onUpdate:value": e[14] || (e[14] = (n) => l.value.title = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        ~["weather"].indexOf(o.selectItem.type) ? F("", !0) : (v(), T(r, {
                          key: 1,
                          label: "图标",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(bl, {
                              value: l.value.iconFont,
                              "onUpdate:value": e[15] || (e[15] = (n) => l.value.iconFont = n),
                              onChange: z
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })),
                        ~["weather"].indexOf(o.selectItem.type) ? F("", !0) : (v(), T(r, {
                          key: 2,
                          label: "图标颜色",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            x("div", Tl, [
                              t(se, {
                                "model-value": l.value.iconFontColor,
                                onChange: e[16] || (e[16] = (n) => b(n, "iconFontColor"))
                              }, null, 8, ["model-value"])
                            ])
                          ]),
                          _: 1
                        })),
                        ~["timeLine", "list", "flowCard"].indexOf(o.selectItem.type) ? (v(), T(r, {
                          key: 3,
                          label: "高度",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.height,
                              "onUpdate:value": e[17] || (e[17] = (n) => l.value.height = n),
                              placeholder: "请输入像素值或者百分比",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })) : F("", !0),
                        ~["weather"].indexOf(o.selectItem.type) ? (v(), T(r, {
                          key: 4,
                          label: "布局",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(R, {
                              value: l.value.layout,
                              "onUpdate:value": e[18] || (e[18] = (n) => l.value.layout = n)
                            }, {
                              default: a(() => [
                                t(I, { value: "1" }, {
                                  default: a(() => [...e[119] || (e[119] = [
                                    g("横版", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(I, { value: "2" }, {
                                  default: a(() => [...e[120] || (e[120] = [
                                    g("竖版", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        })) : F("", !0)
                      ], 64)),
                      ~["bar", "line", "pie"].indexOf(o.selectItem.type) ? (v(), U(H, { key: 7 }, [
                        t(r, {
                          label: "宽度",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.width,
                              "onUpdate:value": e[19] || (e[19] = (n) => l.value.width = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "高度",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.height,
                              "onUpdate:value": e[20] || (e[20] = (n) => l.value.height = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })
                      ], 64)) : F("", !0),
                      ~["grid", "tabs", "miniCard", "weather"].indexOf(o.selectItem.type) ? F("", !0) : (v(), T(r, {
                        key: 8,
                        label: "数据接口配置",
                        "label-col": { span: 24 },
                        "wrapper-col": { span: 24 }
                      }, {
                        default: a(() => [
                          t(q, { compact: "" }, {
                            default: a(() => [
                              t(O, {
                                value: l.value.method,
                                "onUpdate:value": e[21] || (e[21] = (n) => l.value.method = n),
                                style: { width: "25%" }
                              }, {
                                default: a(() => [
                                  t(L, { value: "get" }, {
                                    default: a(() => [...e[121] || (e[121] = [
                                      g("get", -1)
                                    ])]),
                                    _: 1
                                  }),
                                  t(L, { value: "post" }, {
                                    default: a(() => [...e[122] || (e[122] = [
                                      g("post", -1)
                                    ])]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["value"]),
                              t(y, {
                                style: { width: "75%" },
                                value: l.value.url,
                                "onUpdate:value": e[22] || (e[22] = (n) => l.value.url = n),
                                title: l.value.url,
                                placeholder: "请输入接口地址",
                                "allow-clear": ""
                              }, null, 8, ["value", "title"])
                            ]),
                            _: 1
                          }),
                          t(_, {
                            style: { "margin-top": "2px" },
                            value: l.value.parameter,
                            "onUpdate:value": e[23] || (e[23] = (n) => l.value.parameter = n),
                            placeholder: "请输入参数（格式：key:value，逗号分隔）"
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      })),
                      o.selectItem.type === "list" || o.selectItem.type === "flowCard" ? (v(), U(H, { key: 9 }, [
                        t(r, {
                          label: "分页条数",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              placeholder: "",
                              value: l.value.pageSize,
                              "onUpdate:value": e[24] || (e[24] = (n) => l.value.pageSize = n),
                              min: 0,
                              max: 20
                            }, null, 8, ["value"]),
                            t(C, {
                              checked: l.value.pagination,
                              "onUpdate:checked": e[25] || (e[25] = (n) => l.value.pagination = n)
                            }, {
                              default: a(() => [...e[123] || (e[123] = [
                                g("显示分页", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: " ",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.isShowList,
                              "onUpdate:checked": e[26] || (e[26] = (n) => l.value.isShowList = n)
                            }, {
                              default: a(() => [...e[124] || (e[124] = [
                                g("跳转到列表", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"]),
                            o.selectItem.type === "list" ? (v(), T(C, {
                              key: 0,
                              checked: l.value.isShowDetail,
                              "onUpdate:checked": e[27] || (e[27] = (n) => l.value.isShowDetail = n)
                            }, {
                              default: a(() => [...e[125] || (e[125] = [
                                g("跳转到详情", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])) : F("", !0)
                          ]),
                          _: 1
                        }),
                        l.value.isShowList ? (v(), T(r, {
                          key: 0,
                          label: "列表页地址",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.listUrl,
                              "onUpdate:value": e[28] || (e[28] = (n) => l.value.listUrl = n),
                              placeholder: "请输入"
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })) : F("", !0),
                        l.value.isShowDetail && o.selectItem.type === "list" ? (v(), T(r, {
                          key: 1,
                          label: "详情页地址",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.detailUrl,
                              "onUpdate:value": e[29] || (e[29] = (n) => l.value.detailUrl = n),
                              placeholder: "请输入"
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })) : F("", !0)
                      ], 64)) : F("", !0),
                      ~["grid", "card", "calendar", "tabs", "miniCard"].indexOf(o.selectItem.type) ? F("", !0) : (v(), U(H, { key: 10 }, [
                        l.value.action ? (v(), U(H, { key: 0 }, [
                          t(r, {
                            label: "组件类型",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(O, {
                                value: l.value.formType,
                                "onUpdate:value": e[30] || (e[30] = (n) => l.value.formType = n),
                                onChange: k
                              }, {
                                default: a(() => [
                                  t(L, { value: "text" }, {
                                    default: a(() => [...e[126] || (e[126] = [
                                      g("文本框", -1)
                                    ])]),
                                    _: 1
                                  }),
                                  t(L, { value: "combbox" }, {
                                    default: a(() => [...e[127] || (e[127] = [
                                      g("下拉框", -1)
                                    ])]),
                                    _: 1
                                  }),
                                  t(L, { value: "date" }, {
                                    default: a(() => [...e[128] || (e[128] = [
                                      g("日期", -1)
                                    ])]),
                                    _: 1
                                  }),
                                  t(L, { value: "radioButton" }, {
                                    default: a(() => [...e[129] || (e[129] = [
                                      g("单选按钮", -1)
                                    ])]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "字段名",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(_, {
                                value: l.value.formOptions.params,
                                "onUpdate:value": e[31] || (e[31] = (n) => l.value.formOptions.params = n),
                                placeholder: "请输入需要传递的字段名"
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "标题",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(y, {
                                value: l.value.formOptions.name,
                                "onUpdate:value": e[32] || (e[32] = (n) => l.value.formOptions.name = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          l.value.formType === "combbox" ? (v(), U(H, { key: 0 }, [
                            t(Q, null, {
                              default: a(() => [...e[130] || (e[130] = [
                                g("下拉框基础配置", -1)
                              ])]),
                              _: 1
                            }),
                            t(r, {
                              label: "选项配置",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(R, {
                                  "button-style": "solid",
                                  value: l.value.formOptions.dynamic,
                                  "onUpdate:value": e[33] || (e[33] = (n) => l.value.formOptions.dynamic = n),
                                  class: "margin-bottom-xs"
                                }, {
                                  default: a(() => [
                                    t(I, { value: "dynamic" }, {
                                      default: a(() => [...e[131] || (e[131] = [
                                        g(" 动态 ", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(I, { value: "static" }, {
                                      default: a(() => [...e[132] || (e[132] = [
                                        g(" 静态 ", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(I, { value: "code" }, {
                                      default: a(() => [...e[133] || (e[133] = [
                                        g(" 字典 ", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"]),
                                te(t(q, { compact: "" }, {
                                  default: a(() => [
                                    t(O, {
                                      value: l.value.formOptions.method,
                                      "onUpdate:value": e[34] || (e[34] = (n) => l.value.formOptions.method = n)
                                    }, {
                                      default: a(() => [
                                        t(L, { value: "get" }, {
                                          default: a(() => [...e[134] || (e[134] = [
                                            g("get", -1)
                                          ])]),
                                          _: 1
                                        }),
                                        t(L, { value: "post" }, {
                                          default: a(() => [...e[135] || (e[135] = [
                                            g("post", -1)
                                          ])]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["value"]),
                                    t(y, {
                                      style: { width: "72%" },
                                      value: l.value.formOptions.url,
                                      "onUpdate:value": e[35] || (e[35] = (n) => l.value.formOptions.url = n),
                                      placeholder: "请输入接口地址",
                                      "allow-clear": ""
                                    }, null, 8, ["value"])
                                  ]),
                                  _: 1
                                }, 512), [
                                  [le, l.value.formOptions.dynamic === "dynamic"]
                                ]),
                                te(t(_, {
                                  value: l.value.formOptions.parameter,
                                  "onUpdate:value": e[36] || (e[36] = (n) => l.value.formOptions.parameter = n),
                                  placeholder: "请输入参数"
                                }, null, 8, ["value"]), [
                                  [le, l.value.formOptions.dynamic === "dynamic"]
                                ]),
                                te(t(y, {
                                  value: l.value.formOptions.code,
                                  "onUpdate:value": e[37] || (e[37] = (n) => l.value.formOptions.code = n),
                                  placeholder: "参数名"
                                }, null, 8, ["value"]), [
                                  [le, l.value.formOptions.dynamic === "code"]
                                ]),
                                te(t(ue, {
                                  modelValue: l.value.formOptions.staticList,
                                  "onUpdate:modelValue": e[38] || (e[38] = (n) => l.value.formOptions.staticList = n)
                                }, null, 8, ["modelValue"]), [
                                  [le, l.value.formOptions.dynamic === "static"]
                                ])
                              ]),
                              _: 1
                            })
                          ], 64)) : F("", !0),
                          ~["radioButton"].indexOf(l.value.formType) ? (v(), U(H, { key: 1 }, [
                            t(r, {
                              label: "风格样式",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(R, {
                                  value: l.value.formOptions.radioStyle,
                                  "onUpdate:value": e[39] || (e[39] = (n) => l.value.formOptions.radioStyle = n)
                                }, {
                                  default: a(() => [
                                    t(I, { value: "solid" }, {
                                      default: a(() => [...e[136] || (e[136] = [
                                        g("填充", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(I, { value: "outline" }, {
                                      default: a(() => [...e[137] || (e[137] = [
                                        g("描边", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              _: 1
                            }),
                            t(r, {
                              label: "选项配置",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(ue, {
                                  modelValue: l.value.formOptions.tabList,
                                  "onUpdate:modelValue": e[40] || (e[40] = (n) => l.value.formOptions.tabList = n)
                                }, null, 8, ["modelValue"])
                              ]),
                              _: 1
                            })
                          ], 64)) : F("", !0),
                          l.value.formType === "date" && l.value.formOptions ? (v(), U(H, { key: 2 }, [
                            t(r, {
                              label: "日期格式",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(O, {
                                  value: l.value.formOptions.dateType,
                                  "onUpdate:value": e[41] || (e[41] = (n) => l.value.formOptions.dateType = n)
                                }, {
                                  default: a(() => [
                                    t(L, { value: "date" }, {
                                      default: a(() => [...e[138] || (e[138] = [
                                        g("年月日", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "month" }, {
                                      default: a(() => [...e[139] || (e[139] = [
                                        g("月份", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "rang" }, {
                                      default: a(() => [...e[140] || (e[140] = [
                                        g("时间范围", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              _: 1
                            }),
                            t(r, {
                              label: "日期格式",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(y, {
                                  value: l.value.formOptions.format,
                                  "onUpdate:value": e[42] || (e[42] = (n) => l.value.formOptions.format = n),
                                  placeholder: "请输入",
                                  "allow-clear": ""
                                }, null, 8, ["value"])
                              ]),
                              _: 1
                            }),
                            t(r, {
                              label: " ",
                              "label-col": s,
                              "wrapper-col": d
                            }, {
                              default: a(() => [
                                t(C, {
                                  checked: l.value.formOptions.clearable,
                                  "onUpdate:checked": e[43] || (e[43] = (n) => l.value.formOptions.clearable = n)
                                }, {
                                  default: a(() => [...e[141] || (e[141] = [
                                    g("可清除", -1)
                                  ])]),
                                  _: 1
                                }, 8, ["checked"]),
                                t(C, {
                                  checked: l.value.formOptions.showTime,
                                  "onUpdate:checked": e[44] || (e[44] = (n) => l.value.formOptions.showTime = n)
                                }, {
                                  default: a(() => [...e[142] || (e[142] = [
                                    g("显示时间", -1)
                                  ])]),
                                  _: 1
                                }, 8, ["checked"])
                              ]),
                              _: 1
                            })
                          ], 64)) : F("", !0)
                        ], 64)) : F("", !0)
                      ], 64))
                    ]),
                    _: 1
                  }),
                  ~["bar", "line", "pie"].indexOf(o.selectItem.type) ? (v(), U(H, { key: 0 }, [
                    t(E, {
                      key: "3",
                      header: "标题设置"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.textShow,
                              "onUpdate:checked": e[45] || (e[45] = (n) => l.value.textShow = n)
                            }, {
                              default: a(() => [...e[143] || (e[143] = [
                                g("标题显示", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "主标题",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.text,
                              "onUpdate:value": e[46] || (e[46] = (n) => l.value.text = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "字体大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              min: 0,
                              value: l.value.textSize,
                              "onUpdate:value": e[47] || (e[47] = (n) => l.value.textSize = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "字体颜色",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            x("div", Ul, [
                              t(se, {
                                "model-value": l.value.textColor,
                                onChange: e[48] || (e[48] = (n) => b(n, "textColor"))
                              }, null, 8, ["model-value"]),
                              t(y, {
                                value: l.value.textColor,
                                "onUpdate:value": e[49] || (e[49] = (n) => l.value.textColor = n),
                                placeholder: "请输入",
                                readonly: "",
                                class: "margin-left-sm"
                              }, null, 8, ["value"])
                            ])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "副标题",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.subtext,
                              "onUpdate:value": e[50] || (e[50] = (n) => l.value.subtext = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "字体大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              min: 0,
                              value: l.value.subtextSize,
                              "onUpdate:value": e[51] || (e[51] = (n) => l.value.subtextSize = n),
                              placeholder: "请输入"
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "字体颜色",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            x("div", zl, [
                              t(se, {
                                "model-value": l.value.subtextColor,
                                onChange: e[52] || (e[52] = (n) => b(n, "textColor"))
                              }, null, 8, ["model-value"]),
                              t(y, {
                                value: l.value.subtextColor,
                                "onUpdate:value": e[53] || (e[53] = (n) => l.value.subtextColor = n),
                                placeholder: "请输入",
                                readonly: "",
                                class: "margin-left-sm"
                              }, null, 8, ["value"])
                            ])
                          ]),
                          _: 1
                        }),
                        t(r, { label: "位置" }, {
                          default: a(() => [
                            x("div", Dl, [
                              x("div", Ll, [
                                e[148] || (e[148] = g(" 上： ", -1)),
                                t(O, {
                                  value: l.value.position.top,
                                  "onUpdate:value": e[54] || (e[54] = (n) => l.value.position.top = n)
                                }, {
                                  default: a(() => [
                                    t(L, { value: "auto" }, {
                                      default: a(() => [...e[144] || (e[144] = [
                                        g("居中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "top" }, {
                                      default: a(() => [...e[145] || (e[145] = [
                                        g("上", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "middle" }, {
                                      default: a(() => [...e[146] || (e[146] = [
                                        g("中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "bottom" }, {
                                      default: a(() => [...e[147] || (e[147] = [
                                        g("下", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              x("div", Ol, [
                                e[149] || (e[149] = g(" 下： ", -1)),
                                t(y, {
                                  value: l.value.position.bottom,
                                  "onUpdate:value": e[55] || (e[55] = (n) => l.value.position.bottom = n),
                                  placeholder: "请输入像素值或者百分比",
                                  "allow-clear": ""
                                }, null, 8, ["value"])
                              ]),
                              x("div", Il, [
                                e[154] || (e[154] = g(" 左： ", -1)),
                                t(O, {
                                  value: l.value.position.left,
                                  "onUpdate:value": e[56] || (e[56] = (n) => l.value.position.left = n)
                                }, {
                                  default: a(() => [
                                    t(L, { value: "auto" }, {
                                      default: a(() => [...e[150] || (e[150] = [
                                        g("居中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "left" }, {
                                      default: a(() => [...e[151] || (e[151] = [
                                        g("左", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "center" }, {
                                      default: a(() => [...e[152] || (e[152] = [
                                        g("中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "right" }, {
                                      default: a(() => [...e[153] || (e[153] = [
                                        g("右", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              x("div", $l, [
                                e[155] || (e[155] = g(" 右： ", -1)),
                                t(y, {
                                  value: l.value.position.right,
                                  "onUpdate:value": e[57] || (e[57] = (n) => l.value.position.right = n),
                                  placeholder: "请输入像素值或者百分比",
                                  "allow-clear": ""
                                }, null, 8, ["value"])
                              ])
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    t(E, {
                      key: "4",
                      header: "图例操作"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.legend.show,
                              "onUpdate:checked": e[58] || (e[58] = (n) => l.value.legend.show = n)
                            }, {
                              default: a(() => [...e[156] || (e[156] = [
                                g("显示图例", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "图例类型",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(O, {
                              value: l.value.legend.type,
                              "onUpdate:value": e[59] || (e[59] = (n) => l.value.legend.type = n)
                            }, {
                              default: a(() => [
                                t(L, { value: "plain" }, {
                                  default: a(() => [...e[157] || (e[157] = [
                                    g("普通图例", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(L, { value: "scroll" }, {
                                  default: a(() => [...e[158] || (e[158] = [
                                    g("滚动图例", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "字体大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              min: 0,
                              value: l.value.legend.textSize,
                              "onUpdate:value": e[60] || (e[60] = (n) => l.value.legend.textSize = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "宽度",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              min: 0,
                              value: l.value.legend.itemWidth,
                              "onUpdate:value": e[61] || (e[61] = (n) => l.value.legend.itemWidth = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "高度",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(i, {
                              min: 0,
                              value: l.value.legend.itemHeight,
                              "onUpdate:value": e[62] || (e[62] = (n) => l.value.legend.itemHeight = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, { label: "图例位置" }, {
                          default: a(() => [
                            x("div", Fl, [
                              x("div", Pl, [
                                e[163] || (e[163] = g(" 上： ", -1)),
                                t(O, {
                                  value: l.value.legend.top,
                                  "onUpdate:value": e[63] || (e[63] = (n) => l.value.legend.top = n)
                                }, {
                                  default: a(() => [
                                    t(L, { value: "auto" }, {
                                      default: a(() => [...e[159] || (e[159] = [
                                        g("居中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "top" }, {
                                      default: a(() => [...e[160] || (e[160] = [
                                        g("上", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "middle" }, {
                                      default: a(() => [...e[161] || (e[161] = [
                                        g("中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "bottom" }, {
                                      default: a(() => [...e[162] || (e[162] = [
                                        g("下", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              x("div", Vl, [
                                e[164] || (e[164] = g(" 下： ", -1)),
                                t(y, {
                                  value: l.value.legend.bottom,
                                  "onUpdate:value": e[64] || (e[64] = (n) => l.value.legend.bottom = n),
                                  placeholder: "请输入像素值或者百分比",
                                  "allow-clear": ""
                                }, null, 8, ["value"])
                              ]),
                              x("div", Hl, [
                                e[169] || (e[169] = g(" 左： ", -1)),
                                t(O, {
                                  value: l.value.legend.left,
                                  "onUpdate:value": e[65] || (e[65] = (n) => l.value.legend.left = n)
                                }, {
                                  default: a(() => [
                                    t(L, { value: "auto" }, {
                                      default: a(() => [...e[165] || (e[165] = [
                                        g("居中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "left" }, {
                                      default: a(() => [...e[166] || (e[166] = [
                                        g("左", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "center" }, {
                                      default: a(() => [...e[167] || (e[167] = [
                                        g("中", -1)
                                      ])]),
                                      _: 1
                                    }),
                                    t(L, { value: "right" }, {
                                      default: a(() => [...e[168] || (e[168] = [
                                        g("右", -1)
                                      ])]),
                                      _: 1
                                    })
                                  ]),
                                  _: 1
                                }, 8, ["value"])
                              ]),
                              x("div", Bl, [
                                e[170] || (e[170] = g(" 右： ", -1)),
                                t(y, {
                                  value: l.value.legend.right,
                                  "onUpdate:value": e[66] || (e[66] = (n) => l.value.legend.right = n),
                                  placeholder: "请输入像素值或者百分比",
                                  "allow-clear": ""
                                }, null, 8, ["value"])
                              ])
                            ])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "布局朝向",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(O, {
                              value: l.value.legend.orient,
                              "onUpdate:value": e[67] || (e[67] = (n) => l.value.legend.orient = n)
                            }, {
                              default: a(() => [
                                t(L, { value: "vertical" }, {
                                  default: a(() => [...e[171] || (e[171] = [
                                    g("竖排", -1)
                                  ])]),
                                  _: 1
                                }),
                                t(L, { value: "horizontal" }, {
                                  default: a(() => [...e[172] || (e[172] = [
                                    g("横排", -1)
                                  ])]),
                                  _: 1
                                })
                              ]),
                              _: 1
                            }, 8, ["value"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    o.selectItem.type === "pie" ? (v(), T(E, {
                      key: "5",
                      header: "饼图设置"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.ring,
                              "onUpdate:checked": e[68] || (e[68] = (n) => l.value.ring = n)
                            }, {
                              default: a(() => [...e[173] || (e[173] = [
                                g("设置为环形", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "半径大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.radius,
                              "onUpdate:value": e[69] || (e[69] = (n) => l.value.radius = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.roseType,
                              "onUpdate:checked": e[70] || (e[70] = (n) => l.value.roseType = n)
                            }, {
                              default: a(() => [...e[174] || (e[174] = [
                                g("南丁格尔玫瑰", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "圆心位置",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              value: l.value.center,
                              "onUpdate:value": e[71] || (e[71] = (n) => l.value.center = n),
                              placeholder: "请输入",
                              "allow-clear": ""
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : F("", !0),
                    o.selectItem.type === "line" ? (v(), T(E, {
                      key: "6",
                      header: "折线设置"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.smooth,
                              "onUpdate:checked": e[72] || (e[72] = (n) => l.value.smooth = n)
                            }, {
                              default: a(() => [...e[175] || (e[175] = [
                                g("是否平滑", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.areaStyle,
                              "onUpdate:checked": e[73] || (e[73] = (n) => l.value.areaStyle = n)
                            }, {
                              default: a(() => [...e[176] || (e[176] = [
                                g("面积堆积", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "线宽",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t($, {
                              id: "line",
                              max: 100,
                              min: 0,
                              value: l.value.linewidth,
                              "onUpdate:value": e[74] || (e[74] = (n) => l.value.linewidth = n)
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "标记大小",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t($, {
                              id: "line",
                              max: 100,
                              min: 0,
                              value: l.value.symbolSize,
                              "onUpdate:value": e[75] || (e[75] = (n) => l.value.symbolSize = n)
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : F("", !0),
                    o.selectItem.type === "bar" ? (v(), T(E, {
                      key: "10",
                      header: "柱体设置"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.showBackground,
                              "onUpdate:checked": e[76] || (e[76] = (n) => l.value.showBackground = n)
                            }, {
                              default: a(() => [...e[177] || (e[177] = [
                                g("显示背景", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.emphasis,
                              "onUpdate:checked": e[77] || (e[77] = (n) => l.value.emphasis = n)
                            }, {
                              default: a(() => [...e[178] || (e[178] = [
                                g("高亮样式", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(C, {
                              checked: l.value.stack,
                              "onUpdate:checked": e[78] || (e[78] = (n) => l.value.stack = n)
                            }, {
                              default: a(() => [...e[179] || (e[179] = [
                                g("堆叠式", -1)
                              ])]),
                              _: 1
                            }, 8, ["checked"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "柱宽",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t($, {
                              id: "line",
                              max: 100,
                              min: 0,
                              value: l.value.barwidth,
                              "onUpdate:value": e[79] || (e[79] = (n) => l.value.barwidth = n)
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "圆角",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t($, {
                              id: "line",
                              max: 100,
                              min: 0,
                              value: l.value.barBorderRadius,
                              "onUpdate:value": e[80] || (e[80] = (n) => l.value.barBorderRadius = n)
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        }),
                        t(r, {
                          label: "柱状间距",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(y, {
                              id: "line",
                              value: l.value.barGap,
                              "onUpdate:value": e[81] || (e[81] = (n) => l.value.barGap = n),
                              placeholder: "请输入百分比"
                            }, null, 8, ["value"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })) : F("", !0),
                    o.selectItem.type === "line" || o.selectItem.type === "bar" ? (v(), U(H, { key: 3 }, [
                      t(E, {
                        key: "7",
                        header: "X轴设置"
                      }, {
                        default: a(() => [
                          t(r, {
                            label: "名称",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(y, {
                                value: l.value.x.name,
                                "onUpdate:value": e[82] || (e[82] = (n) => l.value.x.name = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(C, {
                                checked: l.value.x.axisLine,
                                "onUpdate:checked": e[83] || (e[83] = (n) => l.value.x.axisLine = n)
                              }, {
                                default: a(() => [...e[180] || (e[180] = [
                                  g("显示坐标轴线", -1)
                                ])]),
                                _: 1
                              }, 8, ["checked"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(C, {
                                checked: l.value.x.splitLine,
                                "onUpdate:checked": e[84] || (e[84] = (n) => l.value.x.splitLine = n)
                              }, {
                                default: a(() => [...e[181] || (e[181] = [
                                  g("显示网格线", -1)
                                ])]),
                                _: 1
                              }, 8, ["checked"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "字体大小",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.x.textSize,
                                "onUpdate:value": e[85] || (e[85] = (n) => l.value.x.textSize = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "字体角度",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t($, {
                                id: "line",
                                max: 100,
                                min: 0,
                                value: l.value.x.rotate,
                                "onUpdate:value": e[86] || (e[86] = (n) => l.value.x.rotate = n)
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      t(E, {
                        key: "8",
                        header: "Y轴设置"
                      }, {
                        default: a(() => [
                          t(r, {
                            label: "名称",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(y, {
                                value: l.value.y.name,
                                "onUpdate:value": e[87] || (e[87] = (n) => l.value.y.name = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(C, {
                                checked: l.value.y.axisLine,
                                "onUpdate:checked": e[88] || (e[88] = (n) => l.value.y.axisLine = n)
                              }, {
                                default: a(() => [...e[182] || (e[182] = [
                                  g("显示坐标轴线", -1)
                                ])]),
                                _: 1
                              }, 8, ["checked"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(C, {
                                checked: l.value.y.splitLine,
                                "onUpdate:checked": e[89] || (e[89] = (n) => l.value.y.splitLine = n)
                              }, {
                                default: a(() => [...e[183] || (e[183] = [
                                  g("显示网格线", -1)
                                ])]),
                                _: 1
                              }, 8, ["checked"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "字体大小",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.y.textSize,
                                "onUpdate:value": e[90] || (e[90] = (n) => l.value.y.textSize = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      t(E, {
                        key: "9",
                        header: "坐标轴边距"
                      }, {
                        default: a(() => [
                          t(r, {
                            label: "左边距",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.grid.left,
                                "onUpdate:value": e[91] || (e[91] = (n) => l.value.grid.left = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "右边距",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.grid.right,
                                "onUpdate:value": e[92] || (e[92] = (n) => l.value.grid.right = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "上边距",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.grid.top,
                                "onUpdate:value": e[93] || (e[93] = (n) => l.value.grid.top = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          }),
                          t(r, {
                            label: "下边距",
                            "label-col": s,
                            "wrapper-col": d
                          }, {
                            default: a(() => [
                              t(i, {
                                min: 0,
                                value: l.value.grid.bottom,
                                "onUpdate:value": e[94] || (e[94] = (n) => l.value.grid.bottom = n),
                                placeholder: "请输入",
                                "allow-clear": ""
                              }, null, 8, ["value"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ], 64)) : F("", !0),
                    t(E, {
                      key: "13",
                      header: "自定义配色"
                    }, {
                      default: a(() => [
                        t(r, {
                          label: "",
                          "label-col": s,
                          "wrapper-col": d
                        }, {
                          default: a(() => [
                            t(ue, {
                              modelValue: l.value.colorLost,
                              "onUpdate:modelValue": e[95] || (e[95] = (n) => l.value.colorLost = n),
                              type: "color"
                            }, null, 8, ["modelValue"])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ], 64)) : F("", !0),
                  o.selectItem.type === "miniCard" ? (v(), T(E, {
                    key: "12",
                    header: "小卡片设置"
                  }, {
                    default: a(() => [
                      t(r, {
                        label: "布局",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(R, {
                            "button-style": "solid",
                            value: l.value.layout,
                            "onUpdate:value": e[96] || (e[96] = (n) => l.value.layout = n),
                            class: "margin-bottom-xs"
                          }, {
                            default: a(() => [
                              t(I, { value: "vertical" }, {
                                default: a(() => [...e[184] || (e[184] = [
                                  g(" 竖向 ", -1)
                                ])]),
                                _: 1
                              }),
                              t(I, { value: "horizontal" }, {
                                default: a(() => [...e[185] || (e[185] = [
                                  g(" 横向 ", -1)
                                ])]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "宽度",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(y, {
                            value: l.value.width,
                            "onUpdate:value": e[97] || (e[97] = (n) => l.value.width = n),
                            placeholder: "请输入",
                            "allow-clear": ""
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "高度",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(y, {
                            value: l.value.height,
                            "onUpdate:value": e[98] || (e[98] = (n) => l.value.height = n),
                            placeholder: "请输入",
                            "allow-clear": ""
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "文字大小",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(i, {
                            min: 0,
                            value: l.value.fontSize,
                            "onUpdate:value": e[99] || (e[99] = (n) => l.value.fontSize = n),
                            placeholder: "请输入"
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "图标大小",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(i, {
                            min: 0,
                            value: l.value.iconFontSize,
                            "onUpdate:value": e[100] || (e[100] = (n) => l.value.iconFontSize = n),
                            placeholder: "请输入"
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "圆角",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(y, {
                            value: l.value.borderRadius,
                            "onUpdate:value": e[101] || (e[101] = (n) => l.value.borderRadius = n),
                            placeholder: "请输入",
                            "allow-clear": ""
                          }, null, 8, ["value"])
                        ]),
                        _: 1
                      }),
                      t(r, {
                        label: "列表项配置",
                        "label-col": s,
                        "wrapper-col": d
                      }, {
                        default: a(() => [
                          t(ue, {
                            modelValue: l.value.columns,
                            "onUpdate:modelValue": e[102] || (e[102] = (n) => l.value.columns = n),
                            type: "miniCard"
                          }, null, 8, ["modelValue"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })) : F("", !0)
                ]),
                _: 1
              }, 8, ["activeKey"])
            ]),
            _: 1
          }, 512), [
            [
              le,
              o.selectItem.key && l.value.design || o.selectItem.key && o.designer === "admin"
            ]
          ]),
          te(x("p", Ml, " 选择控件无操作权限 ", 512), [
            [
              le,
              o.selectItem.key !== "" && !~["grid", "tabs"].indexOf(o.selectItem.type) && o.designer !== "admin" && !l.value.design
            ]
          ])
        ])
      ]);
    };
  }
}), Re = /* @__PURE__ */ G(Al, [["__scopeId", "data-v-4260b4f4"]]), Rl = { key: 2 }, Nl = /* @__PURE__ */ B({
  name: "CPortalBuildBlocks",
  __name: "build-blocks",
  props: {
    record: { type: Object, required: !0 }
  },
  emits: ["handle-reset", "change"],
  setup(o, { emit: h }) {
    const u = h;
    function l(p, s) {
      u("change", p, s);
    }
    return (p, s) => {
      const d = S("CPortalBuildBlocks"), c = S("a-tab-pane"), b = S("a-tabs"), m = S("a-col"), k = S("a-row");
      return o.record.type === "tabs" ? (v(), T(b, {
        key: 0,
        class: "grid-row",
        "default-active-key": 0,
        "tab-bar-gutter": o.record.options.tabBarGutter,
        type: o.record.options.type,
        size: o.record.options.size,
        "tab-position": o.record.options.tabPosition,
        animated: o.record.options.animated
      }, {
        default: a(() => [
          (v(!0), U(H, null, N(o.record.columns, (z, f) => (v(), T(c, {
            key: f,
            tab: z.label
          }, {
            default: a(() => [
              (v(!0), U(H, null, N(z.list, (e) => (v(), T(d, {
                key: e.key,
                record: e,
                onChange: l
              }, null, 8, ["record"]))), 128))
            ]),
            _: 2
          }, 1032, ["tab"]))), 128))
        ]),
        _: 1
      }, 8, ["tab-bar-gutter", "type", "size", "tab-position", "animated"])) : o.record.type === "grid" ? (v(), T(k, {
        key: 1,
        gutter: [o.record.options.gutters, o.record.options.vgutters]
      }, {
        default: a(() => [
          (v(!0), U(H, null, N(o.record.columns, (z, f) => (v(), T(m, {
            class: "grid-col",
            key: f,
            span: z.span || 0
          }, {
            default: a(() => [
              (v(!0), U(H, null, N(z.list, (e) => (v(), T(d, {
                key: e.key,
                record: e,
                onChange: l
              }, null, 8, ["record"]))), 128))
            ]),
            _: 2
          }, 1032, ["span"]))), 128))
        ]),
        _: 1
      }, 8, ["gutter"])) : (v(), U("div", Rl, [
        (v(), T(Me, {
          key: o.record.key,
          record: o.record,
          onChange: l
        }, null, 8, ["record"]))
      ]));
    };
  }
}), El = /* @__PURE__ */ B({
  name: "CPortalBuild",
  __name: "build",
  props: {
    value: {},
    selectItem: { default: () => ({}) },
    hideModel: { type: Boolean, default: !1 }
  },
  setup(o) {
    return (h, u) => (v(), U("div", null, [
      (v(!0), U(H, null, N(o.value.list, (l, p) => (v(), T(Nl, {
        key: p,
        record: l
      }, null, 8, ["record"]))), 128))
    ]));
  }
}), Ne = /* @__PURE__ */ B({
  name: "CPortalPreview",
  __name: "preview",
  props: {
    data: { type: Object }
  },
  setup(o, { expose: h }) {
    const u = o, l = D(!1), p = D(850), s = D({});
    j(
      () => u.data,
      (c) => {
        c && (s.value = c);
      },
      { deep: !0, immediate: !0 }
    ), h({
      visible: l,
      previewWidth: p,
      jsonData: s
    });
    function d() {
      l.value = !1;
    }
    return (c, b) => {
      const m = S("a-modal");
      return v(), T(m, {
        title: "预览",
        open: l.value,
        width: `${p.value}px`,
        "destroy-on-close": !0,
        "ok-text": "关闭",
        "cancel-text": "关闭",
        class: "pre-modal",
        onOk: d,
        onCancel: d
      }, {
        default: a(() => [
          t(El, {
            value: s.value,
            id: "printKFormBuild"
          }, null, 8, ["value"])
        ]),
        _: 1
      }, 8, ["open", "width"]);
    };
  }
}), Yl = { class: "left" }, Wl = { class: "right" }, jl = /* @__PURE__ */ B({
  name: "CPortalDesign",
  __name: "index",
  props: {
    title: { type: String, default: "" },
    showHead: { type: Boolean, default: !0 },
    toolbarsTop: { type: Boolean, default: !1 },
    toolbars: {
      type: Array,
      default: () => ["save", "preview", "importJson", "exportJson", "exportCode", "reset", "close"]
    },
    showToolbarsText: { type: Boolean, default: !1 },
    fields: {
      type: Array,
      default: () => [
        "list",
        "schedule",
        "card",
        "grid",
        "bar",
        "pie",
        "line",
        "calendar",
        "timeLine",
        "weather",
        "flowCard",
        "tabs",
        "miniCard",
        "gauge"
      ]
    },
    hideModel: { type: Boolean, default: !1 },
    tName: { type: String },
    jsonData: { type: Object }
  },
  emits: ["save", "close"],
  setup(o, { expose: h, emit: u }) {
    const l = o, p = u, s = Ie, d = De("(max-width: 767px)"), c = D({ list: [] }), b = D({ key: "" }), m = D(""), k = ["button", "divider", "card", "grid", "table", "alert", "text", "html"], z = { width: 850 };
    D(!1);
    const f = D(0), e = D(null), i = D(null), r = K(() => {
      const w = $(c.value.list);
      return Te.forEach((n) => {
        n.canEdit = n.type == "weather" ? w : !1;
      }), Te.filter((n) => l.fields.includes(n.type));
    }), y = K(
      () => Be.filter((w) => l.fields.includes(w.type))
    ), C = K(
      () => st.filter((w) => l.fields.includes(w.type))
    );
    j(
      () => l.jsonData,
      (w) => {
        JSON.stringify(w) == "{}" ? c.value = { list: [] } : c.value = w;
      },
      { deep: !0, immediate: !0 }
    );
    function $(w) {
      let n = !1;
      return w.forEach((V) => {
        ["grid", "tabs"].includes(V.type) ? V.columns.forEach((J) => {
          J.list && J.list.length > 0 && (n = $(J.list));
        }) : V.type == "weather" && (n = !0);
      }), n;
    }
    function P(w, n) {
      const V = w[n].type + "_" + (/* @__PURE__ */ new Date()).getTime();
      w[n] = {
        ...w[n],
        key: V,
        model: V
      }, k.includes(w[n].type) && delete w[n].model;
    }
    function R(w) {
      if (!b.value.key) {
        const n = w.type + "_" + (/* @__PURE__ */ new Date()).getTime();
        w = {
          ...w,
          key: n,
          model: n
        }, k.includes(w.type) && delete w.model;
        const V = JSON.parse(JSON.stringify(w));
        return delete V.icon, delete V.component, c.value.list.push(V), O(V), !1;
      }
      e.value.handleCopy(!1, w);
    }
    function I() {
      const w = i.value;
      w.jsonData = c.value, w.previewWidth = z.width, w.visible = !0;
    }
    function L() {
      Le.confirm({
        title: "警告",
        content: "是否确认清空内容?",
        okText: "是",
        okType: "danger",
        cancelText: "否",
        onOk: () => {
          c.value.list = [], O({ key: "" }), Oe.success("已清空");
        }
      });
    }
    function O(w) {
      const n = (/* @__PURE__ */ new Date()).getTime();
      if (n - f.value < 100)
        return !1;
      f.value = n, b.value = w, m.value = w.type;
    }
    function q(w) {
      try {
        return typeof w != "object" ? !1 : (w.value = w, O({ key: "" }), !0);
      } catch (n) {
        return console.error(n), !1;
      }
    }
    function _(w) {
      m.value = w;
    }
    function Q() {
      p("save", JSON.stringify(c.value)), localStorage.setItem("formDesign", JSON.stringify(c.value)), b.value = {};
    }
    function E() {
      p("close"), b.value = {};
    }
    function re(w) {
      b.value = w;
    }
    return h({ handleSetData: q }), (w, n) => {
      const V = S("a-config-provider");
      return v(), T(V, { locale: M(s) }, {
        default: a(() => [
          x("div", {
            class: Y(["index-container-1592076357139", { mobile: M(d) }])
          }, [
            o.toolbarsTop ? (v(), T(fe, {
              key: 0,
              "show-toolbars-text": o.showToolbarsText,
              toolbars: o.toolbars,
              onHandleSave: Q,
              onHandlePreview: I,
              onHandleReset: L,
              onHandleClose: E
            }, {
              "left-action": a(() => [
                Z(w.$slots, "left-action")
              ]),
              "right-action": a(() => [
                Z(w.$slots, "right-action")
              ]),
              _: 3
            }, 8, ["show-toolbars-text", "toolbars"])) : F("", !0),
            x("div", {
              class: Y(["content", {
                "show-head": o.showHead,
                "toolbars-top": o.toolbarsTop,
                "show-head-and-toolbars-top": o.toolbarsTop && o.showHead
              }])
            }, [
              x("aside", Yl, [
                t(pe, {
                  title: "布局控件",
                  list: y.value,
                  onGenerateKey: P,
                  onHandleListPush: R,
                  onStart: _
                }, null, 8, ["list"]),
                t(pe, {
                  title: "基础控件",
                  list: r.value,
                  onGenerateKey: P,
                  onHandleListPush: R,
                  onStart: _
                }, null, 8, ["list"]),
                t(pe, {
                  title: "echarts图表",
                  list: C.value,
                  onGenerateKey: P,
                  onHandleListPush: R,
                  onStart: _
                }, null, 8, ["list"])
              ]),
              x("section", null, [
                o.toolbarsTop ? F("", !0) : (v(), T(fe, {
                  key: 0,
                  "show-toolbars-text": o.showToolbarsText,
                  toolbars: o.toolbars,
                  onHandleSave: Q,
                  onHandlePreview: I,
                  onHandleReset: L,
                  onHandleClose: E
                }, {
                  "left-action": a(() => [
                    Z(w.$slots, "left-action")
                  ]),
                  "right-action": a(() => [
                    Z(w.$slots, "right-action")
                  ]),
                  _: 3
                }, 8, ["show-toolbars-text", "toolbars"])),
                t(Ae, {
                  class: Y({ "no-toolbars-top": !o.toolbarsTop }),
                  data: c.value,
                  "select-item": b.value,
                  "no-model": k,
                  "hide-model": o.hideModel,
                  "start-type": m.value,
                  ref_key: "KFCP",
                  ref: e,
                  onHandleSetSelectItem: O,
                  onFetchData: re
                }, null, 8, ["class", "data", "select-item", "hide-model", "start-type"]),
                t(Ne, {
                  data: c.value,
                  ref_key: "previewModal",
                  ref: i
                }, null, 8, ["data"])
              ]),
              x("aside", Wl, [
                t(Re, {
                  class: "form-item-properties show-properties",
                  "select-item": b.value,
                  designer: "admin"
                }, null, 8, ["select-item"])
              ])
            ], 2)
          ], 2)
        ]),
        _: 3
      }, 8, ["locale"]);
    };
  }
}), Kl = { class: "left" }, Jl = { class: "right" }, Gl = /* @__PURE__ */ B({
  name: "CPortalDesignConsumer",
  __name: "design",
  props: {
    title: { type: String, default: "" },
    showHead: { type: Boolean, default: !0 },
    toolbarsTop: { type: Boolean, default: !1 },
    toolbars: {
      type: Array,
      default: () => ["save", "preview", "importJson", "exportJson", "exportCode", "reset", "close"]
    },
    showToolbarsText: { type: Boolean, default: !1 },
    fields: {
      type: Array,
      default: () => [
        "list",
        "schedule",
        "card",
        "grid",
        "bar",
        "pie",
        "line",
        "calendar",
        "timeLine",
        "weather",
        "flowCard",
        "tabs",
        "miniCard"
      ]
    },
    hideModel: { type: Boolean, default: !1 },
    menuData: { type: Object },
    jsonData: {}
  },
  emits: ["save", "close"],
  setup(o, { expose: h, emit: u }) {
    const l = o, p = u, s = Ie, d = De("(max-width: 767px)"), c = D({ list: [] }), b = D({ key: "" }), m = D(""), k = ["button", "divider", "card", "grid", "table", "alert", "text", "html"], z = { width: 850 }, f = D([]), e = ut;
    D(!1);
    const i = D(0), r = D(null), y = D(null), C = K(
      () => Be.filter((w) => l.fields.includes(w.type))
    );
    j(
      () => l.menuData,
      (w) => {
        let n = [];
        n = w && w.list ? w.list : [];
        const V = e;
        V.forEach((ee) => {
          ee.children = [];
        }), n.length > 0 && n.forEach((ee) => {
          nt(ee, V);
        });
        const J = V.filter((ee) => ee.children.length != 0);
        f.value = J.filter(
          (ee) => l.fields.includes(ee.type)
        );
      },
      { deep: !0, immediate: !0 }
    ), j(
      () => l.jsonData,
      (w) => {
        c.value = w;
        const n = $(c.value.list);
        f.value.forEach((V) => {
          V.children.forEach((J) => {
            J.canEdit = J.type == "weather" ? n : !1;
          });
        });
      },
      { deep: !0, immediate: !0 }
    );
    function $(w) {
      let n = !1;
      return w.forEach((V) => {
        ["grid", "tabs"].includes(V.type) ? V.columns.forEach((J) => {
          J.list && J.list.length > 0 && (n = $(J.list));
        }) : V.type == "weather" && (n = !0);
      }), n;
    }
    function P(w, n) {
      const V = w[n].type + "_" + (/* @__PURE__ */ new Date()).getTime();
      w[n] = {
        ...w[n],
        key: V,
        model: V
      }, k.includes(w[n].type) && delete w[n].model;
    }
    function R(w) {
      if (!b.value.key) {
        const n = w.type + "_" + (/* @__PURE__ */ new Date()).getTime();
        w = {
          ...w,
          key: n,
          model: n
        }, k.includes(w.type) && delete w.model;
        const V = JSON.parse(JSON.stringify(w));
        return delete V.icon, delete V.component, c.value.list.push(V), O(V), !1;
      }
      r.value.handleCopy(!1, w);
    }
    function I() {
      const w = y.value;
      w.jsonData = c.value, w.previewWidth = z.width, w.visible = !0;
    }
    function L() {
      Le.confirm({
        title: "警告",
        content: "是否确认清空内容?",
        okText: "是",
        okType: "danger",
        cancelText: "否",
        onOk: () => {
          c.value.list = [], O({ key: "" }), Oe.success("已清空");
        }
      });
    }
    function O(w) {
      const n = (/* @__PURE__ */ new Date()).getTime();
      if (n - i.value < 100)
        return !1;
      i.value = n, b.value = w, m.value = w.type;
    }
    function q(w) {
      try {
        return typeof w != "object" ? !1 : (w.value = w, O({ key: "" }), !0);
      } catch (n) {
        return console.error(n), !1;
      }
    }
    function _(w) {
      m.value = w;
    }
    function Q() {
      p("save", JSON.stringify(c.value));
    }
    function E() {
      p("close"), b.value = {};
    }
    function re(w) {
      b.value = w;
    }
    return h({ handleSetData: q }), (w, n) => {
      const V = S("a-config-provider");
      return v(), T(V, { locale: M(s) }, {
        default: a(() => [
          x("div", {
            class: Y(["index-container-1592076357139", { mobile: M(d) }])
          }, [
            o.toolbarsTop ? (v(), T(fe, {
              key: 0,
              "show-toolbars-text": o.showToolbarsText,
              toolbars: o.toolbars,
              onHandleSave: Q,
              onHandlePreview: I,
              onHandleReset: L,
              onHandleClose: E
            }, {
              "left-action": a(() => [
                Z(w.$slots, "left-action")
              ]),
              "right-action": a(() => [
                Z(w.$slots, "right-action")
              ]),
              _: 3
            }, 8, ["show-toolbars-text", "toolbars"])) : F("", !0),
            x("div", {
              class: Y(["content", {
                "show-head": o.showHead,
                "toolbars-top": o.toolbarsTop,
                "show-head-and-toolbars-top": o.toolbarsTop && o.showHead
              }])
            }, [
              x("aside", Kl, [
                t(pe, {
                  title: "布局控件",
                  list: C.value,
                  onGenerateKey: P,
                  onHandleListPush: R,
                  onStart: _
                }, null, 8, ["list"]),
                f.value.length > 0 ? (v(!0), U(H, { key: 0 }, N(f.value, (J, ee) => (v(), T(pe, {
                  key: ee + 1,
                  title: J.label,
                  list: J.children,
                  onGenerateKey: P,
                  onHandleListPush: R,
                  onStart: _
                }, null, 8, ["title", "list"]))), 128)) : F("", !0)
              ]),
              x("section", null, [
                o.toolbarsTop ? F("", !0) : (v(), T(fe, {
                  key: 0,
                  "show-toolbars-text": o.showToolbarsText,
                  toolbars: o.toolbars,
                  onHandleSave: Q,
                  onHandlePreview: I,
                  onHandleReset: L,
                  onHandleClose: E
                }, {
                  "left-action": a(() => [
                    Z(w.$slots, "left-action")
                  ]),
                  "right-action": a(() => [
                    Z(w.$slots, "right-action")
                  ]),
                  _: 3
                }, 8, ["show-toolbars-text", "toolbars"])),
                t(Ae, {
                  class: Y({ "no-toolbars-top": !o.toolbarsTop }),
                  data: c.value,
                  "select-item": b.value,
                  "no-model": k,
                  "hide-model": o.hideModel,
                  "start-type": m.value,
                  ref_key: "KFCP",
                  ref: r,
                  onHandleSetSelectItem: O,
                  onFetchData: re
                }, null, 8, ["class", "data", "select-item", "hide-model", "start-type"]),
                t(Ne, {
                  data: c.value,
                  ref_key: "previewModal",
                  ref: y
                }, null, 8, ["data"])
              ]),
              x("aside", Jl, [
                t(Re, {
                  class: "form-item-properties show-properties",
                  "select-item": b.value,
                  designer: "consumer"
                }, null, 8, ["select-item"])
              ])
            ], 2)
          ], 2)
        ]),
        _: 3
      }, 8, ["locale"]);
    };
  }
}), ra = Fe(jl), ua = Fe(Gl);
export {
  ra as CPortalDesign,
  ua as CPortalDesignConsumer
};
