<template>
    <n-card title="Учётные записи">
        <template #header-extra>
            <n-button type="primary" tertiary size="small" @click="add">+</n-button>
        </template>

        <n-alert type="info" :closable="false" class="mb-2">
            Для нескольких меток используйте разделитель «;»
        </n-alert>

        <div v-if="store.items.length === 0">Пока пусто. Нажмите «+».</div>

        <account-row v-for="acc in store.items" :key="acc.id" :account="acc" @remove="remove" />
    </n-card>
</template>
<script setup lang="ts">
import useAccountList from './AccountList'
import AccountRow from '../account-row/AccountRow.vue'
const { store, add, remove } = useAccountList()
</script>
<style lang="stylus" src="./AccountList.styl"></style>