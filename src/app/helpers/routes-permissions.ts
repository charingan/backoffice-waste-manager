import { inject } from "@angular/core"
import { NgxPermissionsService } from "ngx-permissions"

export function permitDashboard() {
    const permissions = inject(NgxPermissionsService)
    return permissions.hasPermission('G1')
}
