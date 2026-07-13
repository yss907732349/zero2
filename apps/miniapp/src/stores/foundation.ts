import { defineStore } from "pinia";

export const useFoundationStore = defineStore("foundation", {
  state: () => ({
    status: "foundation-shell" as const
  })
});
