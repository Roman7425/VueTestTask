<template>
    <div class="row-line">
        <n-form-item label="Метки" :feedback="errors.labelInput || undefined"
            :validation-status="errors.labelInput ? 'error' : undefined">
            <n-input v-model:value="labelInput" placeholder="XXX; YYYYY" maxlength="50" show-count @blur="onBlurAny" />
        </n-form-item>

        <n-form-item label="Тип записи" :feedback="errors.type || undefined"
            :validation-status="errors.type ? 'error' : undefined">
            <n-select :options="typeOptions" v-model:value="type" @update:value="onChangeType" />
        </n-form-item>

        <n-form-item label="Логин" :feedback="errors.login || undefined"
            :validation-status="errors.login ? 'error' : undefined">
            <n-input v-model:value="login" maxlength="100" show-count placeholder="Значение" @blur="onBlurAny" />
        </n-form-item>

        <n-form-item v-if="type === 'LOCAL'" label="Пароль" :feedback="errors.password || undefined"
            :validation-status="errors.password ? 'error' : undefined">
            <n-input v-model:value="password" type="password" show-password-on="mousedown" maxlength="100" show-count
                placeholder="******" @blur="onBlurAny" />
        </n-form-item>

        <div class="actions">
            <n-button quaternary type="error" @click="remove">Удалить</n-button>
        </div>

        <n-divider class="full-line" />
    </div>
</template>

<script setup lang="ts">
import type { Account } from '../../types/accounts'
import useAccountRow from './AccountRow'

const props = defineProps<{ account: Account }>()
const emit = defineEmits<{ (e: 'remove', id: string): void }>()
const {
    labelInput, type, login, password, errors, typeOptions,
    onChangeType, onBlurAny, remove
} = useAccountRow(props, emit)
</script>

<style lang="stylus" src="./AccountRow.styl"></style>