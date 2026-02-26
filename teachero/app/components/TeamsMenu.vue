<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import { selectedOrganization, setSelectedOrganization, fetchOrganizations, organizations } from '@/composables/useOrganization'

const config = useRuntimeConfig();
const apiUrl = config.public.apiUrl;

const showModal = ref(false);
const nameInput = ref(null);
const newOrganizationName = ref('');

defineProps<{
  collapsed?: boolean
}>()

fetchOrganizations();

const items = computed<DropdownMenuItem[][]>(() => {
  if (!organizations.value?.length) return [[]]

  return [
    organizations.value.map((organization) => ({
      ...organization,
      onSelect() {
        setSelectedOrganization(organization);
      }
    })),
    [
      {
        label: 'Create organization',
        icon: 'i-lucide-circle-plus',
        onSelect() {
          showModal.value = true;
          nextTick(() => nameInput.value?.focus());
        }
      },
      {
        label: 'Manage organizations',
        icon: 'i-lucide-cog'
      }
    ]
  ]
})

function cancelNewOrganization() {
  showModal.value = false;
  newOrganizationName.value = '';
}

async function confirmNewOrganization() {
  if (!newOrganizationName.value.trim()) return
  
    showModal.value = false
    // POST request to create organization
    const created = await $fetch(`${apiUrl}/api/organizations/create`, {
      method: 'POST',
      body: { 
        label: newOrganizationName.value.trim()
       }
    })

    console.log(created);

    // Add new org to the list (or refresh)
    organizations.value = [created, ...organizations.value]

    // Set the new org as selected
    selectedOrganization.value = created

    newOrganizationName.value = '';
}
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{ align: 'center', collisionPadding: 12 }"
    :ui="{ content: collapsed ? 'w-40' : 'w-(--reka-dropdown-menu-trigger-width)' }"
  >
    <UButton
      v-bind="{
        ...selectedOrganization,
        label: collapsed ? undefined : selectedOrganization?.label,
        trailingIcon: collapsed ? undefined : 'i-lucide-chevrons-up-down'
      }"
      color="neutral"
      variant="ghost"
      block
      :square="collapsed"
      class="data-[state=open]:bg-elevated"
      :class="[!collapsed && 'py-2']"
      :ui="{
        trailingIcon: 'text-dimmed'
      }"
    />
  </UDropdownMenu>

  <div v-if="showModal" class="modal-overlay">
    <div class="modal">
      <h3>Name a new organization</h3>
      <input
        v-model="newOrganizationName"
        type="text"
        placeholder="Enter zone name..."
        @keyup.enter="confirmNewOrganization"
        ref="nameInput"
      />
      <div class="modal-buttons">
        <button @click="confirmNewOrganization">Confirm</button>
        <button @click="cancelNewOrganization">Cancel</button>
      </div>
    </div>
  </div>
</template>


<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: black;
  padding: 24px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 280px;
}
.modal h3 { margin: 0; }
.modal input {
  padding: 8px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.modal-buttons {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}
.modal-buttons button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
.modal-buttons button:first-child { background: #3b82f6; color: white; }
.modal-buttons button:last-child { background: #333; }
</style>