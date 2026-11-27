<script setup lang="ts">
import { ref } from 'vue'
import InputText from 'primevue/inputtext'
import Textarea from 'primevue/textarea'
import Password from 'primevue/password'
import InputNumber from 'primevue/inputnumber'
import InputMask from 'primevue/inputmask'
import Select from 'primevue/select'
import MultiSelect from 'primevue/multiselect'
import Checkbox from 'primevue/checkbox'
import RadioButton from 'primevue/radiobutton'
import ToggleSwitch from 'primevue/toggleswitch'
import Slider from 'primevue/slider'
import Rating from 'primevue/rating'
import DatePicker from 'primevue/datepicker'
import PageHeader from 'shared/components/common/PageHeader.vue'
import DemoBlock from 'shared/components/common/DemoBlock.vue'

const text = ref('')
const pw = ref('')
const num = ref(12)
const phone = ref('')
const city = ref(null)
const tags = ref<string[]>(['Design'])
const checked = ref(true)
const radio = ref('b')
const toggle = ref(true)
const slider = ref(40)
const rating = ref(4)
const date = ref<Date | null>(new Date())
</script>

<template>
  <div>
    <PageHeader title="Input" subtitle="Text, numeric, selection and date controls." eyebrow="UI Kit" />
    <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
      <DemoBlock title="Text inputs" subtitle="Default, filled, disabled and invalid states">
        <div class="space-y-3">
          <div><label class="field-label">Default</label><InputText v-model="text" placeholder="Type something…" class="w-full" /></div>
          <div><label class="field-label">With value</label><InputText value="Gene Russell" class="w-full" /></div>
          <div><label class="field-label">Disabled</label><InputText value="Read only value" disabled class="w-full" /></div>
          <div>
            <label class="field-label">Invalid</label>
            <InputText value="not-an-email" invalid class="w-full" />
            <p class="mt-1 text-[11.5px] text-rose-500">Enter a valid email address.</p>
          </div>
          <div><label class="field-label">Textarea</label><Textarea rows="2" class="w-full" placeholder="Add a note" /></div>
        </div>
      </DemoBlock>

      <DemoBlock title="Password & masked" subtitle="Visibility toggle and formatted input">
        <div class="space-y-3">
          <div><label class="field-label">Password</label><Password v-model="pw" toggleMask class="w-full" inputClass="w-full" placeholder="Enter password" /></div>
          <div><label class="field-label">Phone</label><InputMask v-model="phone" mask="+39 999 999 9999" placeholder="+39 333 000 0000" class="w-full" /></div>
          <div><label class="field-label">Quantity</label><InputNumber v-model="num" showButtons :min="0" :max="100" class="w-full" /></div>
          <div><label class="field-label">Date</label><DatePicker v-model="date" class="w-full" showIcon iconDisplay="input" /></div>
        </div>
      </DemoBlock>

      <DemoBlock title="Selection" subtitle="Single, multiple and boolean">
        <div class="space-y-3">
          <div><label class="field-label">City</label><Select v-model="city" :options="['Milano', 'Roma', 'Torino', 'Bologna']" placeholder="Select a city" showClear class="w-full" /></div>
          <div><label class="field-label">Tags</label><MultiSelect v-model="tags" :options="['Design', 'Engineering', 'Product', 'Growth']" display="chip" class="w-full" /></div>
          <div class="flex flex-wrap gap-5 pt-1">
            <div class="flex items-center gap-2"><Checkbox v-model="checked" binary inputId="c1" /><label for="c1" class="text-[12.5px]" style="color: var(--text-body)">Checkbox</label></div>
            <div class="flex items-center gap-2"><RadioButton v-model="radio" value="a" inputId="r1" /><label for="r1" class="text-[12.5px]" style="color: var(--text-body)">Option A</label></div>
            <div class="flex items-center gap-2"><RadioButton v-model="radio" value="b" inputId="r2" /><label for="r2" class="text-[12.5px]" style="color: var(--text-body)">Option B</label></div>
            <div class="flex items-center gap-2"><ToggleSwitch v-model="toggle" /><span class="text-[12.5px]" style="color: var(--text-body)">Switch</span></div>
          </div>
        </div>
      </DemoBlock>

      <DemoBlock title="Range & rating" subtitle="Slider and star rating">
        <div class="space-y-5 pt-1">
          <div>
            <label class="field-label">Budget — ${{ slider }}k</label>
            <Slider v-model="slider" :min="0" :max="100" />
          </div>
          <div>
            <label class="field-label">Satisfaction</label>
            <Rating v-model="rating" :cancel="false" />
          </div>
          <div>
            <label class="field-label">Sizes</label>
            <div class="flex gap-2">
              <button v-for="s in ['XS', 'S', 'M', 'L', 'XL']" :key="s" class="h-8 w-9 rounded-lg border text-[12px] font-medium" :class="s === 'M' ? 'border-slate-900 bg-slate-900 text-white' : ''" :style="s === 'M' ? {} : { borderColor: 'var(--card-border)', color: 'var(--text-body)' }">{{ s }}</button>
            </div>
          </div>
        </div>
      </DemoBlock>
    </div>
  </div>
</template>
