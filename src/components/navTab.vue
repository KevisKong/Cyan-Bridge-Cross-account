<template>
  <div class="tabContext">

    <div class="navigation">
      <div class="navigation-logo">
        <img class="logo" src="./unknown.png">
      </div>
      <nav class="navigation-tab">
        <RouterLink class="navigation-tab-item" to="/home">Home</RouterLink>
        <RouterLink class="navigation-tab-item" to="/accounting">Accounting</RouterLink>
        <RouterLink class="navigation-tab-item" to="/accountManage">Account Manage</RouterLink>
        <RouterLink class="navigation-tab-item" to="/intelligence">Intelligence</RouterLink>
        <RouterLink class="navigation-tab-item" to="/setting">Setting</RouterLink>
      </nav>
    </div>
    <div class="content">
      <RouterView></RouterView>
    </div>

  </div>

</template>

<script setup lang="ts" name="mainTab">
//code main tab for accounting web
import { RouterLink, RouterView } from 'vue-router';




</script>

<style lang="less" scoped>
.tabContext {
  display: inline-block;
}


.navigation {

  .navigation-logo {
    display: inline-block;
    width: 150px;

    .logo {
      background-image: "./unknown.png";
      width: 50px;
      height: 50px;
    }
  }

  .navigation-tab {
    display: inline-block;

    .navigation-tab-item {
      margin: 10px;
      font-size: 18px;
      color: black
    }
  }
}

nav {
  display: inline-block;
}
</style>
