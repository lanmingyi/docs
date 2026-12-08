import { computed as r, openBlock as f, createElementBlock as p, normalizeStyle as g, normalizeClass as b, createVNode as h, unref as y } from "vue";
import k from "@tinymce/tinymce-vue";
import { w as v } from "./with-install-DHeMuzV3.js";
const x = /* @__PURE__ */ Object.assign({
  name: "CTinymce"
}, {
  __name: "tinymce-editor",
  props: {
    theme: {
      type: Boolean,
      default: !1
    },
    toolbar: {
      type: String,
      default: "kityformula-editor undo redo restoredraft | cut copy image | fontsize | forecolor backcolor bold italic underline strikethrough link | alignleft aligncenter alignright alignjustify lineheight outdent indent |  styleselect formatselect fontselect fontsizeselect | bullist numlist | blockquote subscript superscript removeformat"
    },
    modelValue: {
      type: String,
      required: !0,
      default: ""
    },
    menubar: {
      type: [Boolean, String],
      default: "file edit insert format table"
      // tools help
    },
    height: {
      type: String,
      default: "100%"
    },
    id: {
      type: [String, Number],
      default: "myTinymce"
    },
    color: {
      type: String,
      default: "#fff"
    },
    readonly: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue"],
  setup(i, { emit: s }) {
    const e = i, c = s, l = r({
      get() {
        return e.modelValue;
      },
      set(t) {
        c("update:modelValue", t);
      }
    }), m = {
      language: "zh-Hans",
      //汉化
      skin_url: "/tinymce/ui/oxide-dark",
      //皮肤
      content_css: "/tinymce/content/default/content.css",
      content_style: `body{overflow:auto !important;font-size:14px;font-family:Microsoft YaHei,微软雅黑,宋体,Arial,Helvetica,sans-serif;line-height:1.5;color:${e.color}}}img {max-width:100%;}`,
      //height: 600,
      menubar: e.menubar,
      menu: {
        file: {
          title: "File",
          items: "newdocument preview | export | deleteallconversations"
          // newdocument |
        },
        edit: {
          title: "Edit",
          items: "undo redo restoredraft | cut copy | selectall | searchreplace"
        },
        view: {
          title: "View",
          items: "code | visualaid visualchars visualblocks | preview  | showcomments"
        },
        insert: {
          title: "Insert",
          items: "link media addcomment pageembed codesample inserttable | charmap | tableofcontents | insertdatetime"
        },
        format: {
          title: "Format",
          items: "bold italic underline strikethrough superscript subscript codeformat | blocks fontfamily fontsize align lineheight | forecolor backcolor | language | removeformat"
        },
        tools: { title: "Tools", items: "a11ycheck code wordcount" },
        table: {
          title: "Table",
          items: "inserttable | cell row column | advtablesort | tableprops deletetable"
        },
        help: { title: "Help", items: "help" }
      },
      /**
       * kityformula-editor  公式
       * code codesample 代码
       */
      plugins: "preview searchreplace autolink directionality visualblocks visualchars  image link  template table insertdatetime advlist lists wordcount  help autosave  autoresize kityformula-editor",
      toolbar: e.toolbar,
      toolbar_sticky: !1,
      toolbar_mode: "sliding",
      // floating  sliding  scrolling
      line_height_formats: "1 1.2 1.4 1.6 2",
      //行高
      font_size_formats: "12px 14px 16px 18px 20px 22px 24px 28px 32px 36px 48px 56px 72px",
      //字体大小
      font_family_formats: "微软雅黑=Microsoft YaHei,Helvetica Neue,PingFang SC,sans-serif;苹果苹方=PingFang SC,Microsoft YaHei,sans-serif;宋体=simsun,serif;仿宋=FangSong,serif;黑体=CHei,sans-serif;Arial=arial,helvetica,sans-serif;Arial Black=arial black,avant garde;Book Antiqua=book antiqua,palatino;",
      // 上传图片
      images_filetypes: "jpeg,jpg,png,gif,bmp",
      // images_upload_url: 'http://test.ihycc.cn/api/common/upload',
      // images_upload_base_path: 'http://www.baidu.com',
      images_upload_handler: function(t, a, o) {
        return new Promise(function(u, _) {
          const n = new FileReader();
          n.readAsDataURL(t.blob()), n.onload = function() {
            u(this.result);
          };
        });
      },
      placeholder: "在这里输入文字",
      branding: !1,
      //tiny技术支持信息是否显
      statusbar: !1,
      //最下方的元素路径和字数统计那一栏是否显
      elementpath: !1,
      //元素路径是否显示
      custom_undo_redo_levels: 10,
      //撤销和重做的次数
      draggable_modal: !0
      // 对话框允许拖动
    }, d = r(() => e.height || "100%");
    return (t, a) => (f(), p("div", {
      class: b(["tinymce-box", i.theme && "theme-tinymce"]),
      style: g({ height: d.value })
    }, [
      h(y(k), {
        "api-key": "rnqa07mc4nsgetpbmjcm2ocxdzssg4gtxdplbee45u9orwnc",
        id: e.id,
        modelValue: l.value,
        "onUpdate:modelValue": a[0] || (a[0] = (o) => l.value = o),
        init: m,
        disabled: i.readonly
      }, null, 8, ["id", "modelValue", "disabled"])
    ], 6));
  }
}), V = v(x);
export {
  V as CTinymce
};
