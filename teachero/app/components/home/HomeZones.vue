<script setup lang="ts">
import { ref } from 'vue'
import { getCoreRowModel, getPaginationRowModel } from '@tanstack/vue-table'

import { selectedOrganization } from '@/composables/useOrganization'

interface RevenueRow {
  name: string
  email: string
  revenue: number
}

// Example data (replace with your API data)
const data = ref<RevenueRow[]>([
  { name: 'John Doe', email: 'john@example.com', revenue: 12500 },
  { name: 'Jane Smith', email: 'jane@example.com', revenue: 9800 },
  { name: 'Bob Johnson', email: 'bob@example.com', revenue: 15700 }
])

// Only show specific columns
const columns = [
  {
    accessorKey: 'name',
    header: 'Customer'
  },
  {
    accessorKey: 'email',
    header: 'Email'
  },
  {
    accessorKey: 'revenue',
    header: 'Revenue',
    cell: ({ row }: any) => `$${row.original.revenue.toLocaleString()}`
  }
]

// Minimal pagination setup
const pagination = ref({
  pageIndex: 0,
  pageSize: 5
})
</script>

<template>
    <UCard class="shrink-0" :ui="{ body: '!px-0 !pt-0 !pb-3' }">
    <template #header>
        <div>
        <p class="text-3xl text-highlighted font-semibold">
          Zones
        </p>
        </div>
    </template>
    <UTable
    ref="table"
    :pagination-options="{
        getPaginationRowModel: getPaginationRowModel()
    }"
    class="shrink-0"
    :data="data"
    :columns="columns"
    :ui="{
        base: 'table-fixed border-separate border-spacing-0',
        thead: '[&>tr]:bg-elevated/50 [&>tr]:after:content-none',
        tbody: '[&>tr]:last:[&>td]:border-b-0',
        th: 'py-2 first:rounded-l-lg last:rounded-r-lg border-y border-default first:border-l last:border-r',
        td: 'border-b border-default',
        separator: 'h-0'
    }"
    >
    </UTable>
</UCard>
</template>
