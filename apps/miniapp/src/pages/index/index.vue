<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useFoundationStore } from "../../stores/foundation";

const store = useFoundationStore();
const { status } = storeToRefs(store);
</script>

<template>
  <view class="page">
    <text class="title">AI人物调查</text>
    <text class="status">{{ status }}</text>
  </view>
</template>

<style scoped>
.page {
  min-height: 100vh;
  padding: 48rpx;
  background: #ffffff;
}

.title {
  display: block;
  color: #111111;
  font-size: 36rpx;
  font-weight: 600;
  line-height: 1.4;
}

.status {
  display: block;
  margin-top: 24rpx;
  color: #555555;
  font-size: 26rpx;
  line-height: 1.5;
}
</style>
