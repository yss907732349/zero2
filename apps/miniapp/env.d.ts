/// <reference types="@dcloudio/types" />
/// <reference types="vite/client" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<object, object, unknown>;
  export default component;
}

declare module "@dcloudio/vite-plugin-uni" {
  import type { Plugin } from "vite";
  type UniPluginFactory = () => Plugin | Plugin[];
  const uni: UniPluginFactory | { default: UniPluginFactory };
  export default uni;
}
