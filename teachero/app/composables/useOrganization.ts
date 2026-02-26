import { ref } from 'vue'

export const organizations = ref<any[]>([])
export const selectedOrganization = ref<any>(null)

export function setSelectedOrganization(org: any) {
  selectedOrganization.value = org
}

export function setOrganizations(orgs: any[]) {
    organizations.value = orgs
    if (orgs.length && !selectedOrganization.value) {
        selectedOrganization.value = orgs[0]
    }
}

export async function fetchOrganizations() {
    const config = useRuntimeConfig()
    const apiUrl = config.public.apiUrl

    try {
        const data = await $fetch(`${apiUrl}/api/organizations/fetch`, {
        method: 'GET',
        default: () => []
        })

        setOrganizations(data)  // <-- use setOrganizations here
    } catch (err) {
        console.error('Failed to fetch organizations', err)
    }
}