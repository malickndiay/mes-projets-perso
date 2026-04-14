import { Component, OnInit, inject } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap'
import { ProfilesService, SecurityPermission, FeatureObj } from '@/app/core/service/profiles.service'
import { ProfileDTO } from '@/app/core/service/users.service'

interface PermissionGroup {
  featureKey: string        // nom enum ex: AGENTS
  featureLabel: string      // description ex: Agents
  moduleLabel: string       // description module ex: Administration
  permissions: (SecurityPermission & { selected: boolean })[]
  allSelected: boolean
}

@Component({
  selector: 'app-profils-permissions',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModalModule],
  templateUrl: './profils-permissions.component.html',
})
export class ProfilsPermissionsComponent implements OnInit {
  private service = inject(ProfilesService)
  private modalService = inject(NgbModal)

  profiles: ProfileDTO[] = []
  allPermissions: SecurityPermission[] = []
  selectedProfile: ProfileDTO | null = null
  permissionGroups: PermissionGroup[] = []

  searchProfile = ''
  searchPermission = ''
  selectedModule = ''
  selectedFeature = ''
  modules: { name: string; description: string }[] = []
  features: FeatureObj[] = []
  loading = false
  savingPermissions = false
  newProfile: ProfileDTO = {}

  ngOnInit() {
    this.loadProfiles()
    this.loadAllPermissions()
    this.loadModules()
  }

  loadProfiles() {
    this.service.getAll({ page: 0, size: 200 }).subscribe({
      next: (res) => { this.profiles = res.content ?? res.payload ?? [] }
    })
  }

  loadAllPermissions() {
    this.service.getAllPermissions().subscribe({
      next: (perms) => { this.allPermissions = perms }
    })
  }

  loadModules() {
    this.service.getModules().subscribe({ next: (m) => { this.modules = m } })
  }

  get filteredProfiles(): ProfileDTO[] {
    if (!this.searchProfile) return this.profiles
    const s = this.searchProfile.toLowerCase()
    return this.profiles.filter(p =>
      p.libelle?.toLowerCase().includes(s) || p.code?.toLowerCase().includes(s)
    )
  }

  selectProfile(profile: ProfileDTO) {
    this.loading = true
    this.service.getById(profile.id!).subscribe({
      next: (p) => {
        this.selectedProfile = p
        this.buildGroups(p.permissions as SecurityPermission[] ?? [])
        this.loading = false
      },
      error: () => { this.loading = false }
    })
  }

  buildGroups(assigned: SecurityPermission[]) {
    const assignedNames = new Set(assigned.map(p => p.name))
    let perms = [...this.allPermissions]

    // Filtre module
    if (this.selectedModule) {
      perms = perms.filter(p => p.feature?.module?.name === this.selectedModule)
    }
    // Filtre feature
    if (this.selectedFeature) {
      perms = perms.filter(p => p.feature?.name === this.selectedFeature)
    }
    // Filtre texte
    if (this.searchPermission) {
      const s = this.searchPermission.toLowerCase()
      perms = perms.filter(p =>
        p.description?.toLowerCase().includes(s) || p.name?.toLowerCase().includes(s)
      )
    }

    // Grouper par feature
    const featureMap = new Map<string, PermissionGroup>()
    perms.forEach(p => {
      const key = p.feature?.name ?? 'GENERAL'
      if (!featureMap.has(key)) {
        featureMap.set(key, {
          featureKey: key,
          featureLabel: p.feature?.description ?? key,
          moduleLabel: p.feature?.module?.description ?? '',
          permissions: [],
          allSelected: false,
        })
      }
      featureMap.get(key)!.permissions.push({
        ...p,
        selected: assignedNames.has(p.name),
      })
    })

    this.permissionGroups = Array.from(featureMap.values()).map(g => ({
      ...g,
      allSelected: g.permissions.every(p => p.selected),
    }))
  }

  onModuleChange() {
    if (this.selectedModule) {
      this.service.getFeaturesByModule(this.selectedModule).subscribe({
        next: (f) => { this.features = f; this.selectedFeature = '' }
      })
    } else {
      this.features = []
      this.selectedFeature = ''
    }
    if (this.selectedProfile) this.rebuildGroups()
  }

  onFilterChange() {
    if (this.selectedProfile) this.rebuildGroups()
  }

  private rebuildGroups() {
    const assigned = this.permissionGroups
      .flatMap(g => g.permissions)
      .filter(p => p.selected)
    this.buildGroups(assigned)
  }

  toggleAll(group: PermissionGroup, checked: boolean) {
    group.permissions.forEach(p => p.selected = checked)
    group.allSelected = checked
  }

  updateGroupAll(group: PermissionGroup) {
    group.allSelected = group.permissions.every(p => p.selected)
  }

  savePermissions() {
    if (!this.selectedProfile) return
    this.savingPermissions = true

    // Récupérer toutes les permissions sélectionnées
    const selectedPerms = this.permissionGroups
      .flatMap(g => g.permissions.filter(p => p.selected))
      .map(p => p.name!) // envoyer les noms enum

    const updated = { ...this.selectedProfile, permissions: selectedPerms }
    this.service.update(this.selectedProfile.id!, updated as any).subscribe({
      next: (p) => {
        this.selectedProfile = p
        this.buildGroups(p.permissions as SecurityPermission[] ?? [])
        this.savingPermissions = false
      },
      error: () => { this.savingPermissions = false }
    })
  }

  openNewProfileModal(content: any) {
    this.newProfile = {}
    this.modalService.open(content, { centered: true })
  }

  saveNewProfile(modal: any) {
    this.service.create(this.newProfile).subscribe({
      next: () => { modal.close(); this.loadProfiles() }
    })
  }

  confirmDelete(content: any, profile: ProfileDTO) {
    this.modalService.open(content, { centered: true, size: 'sm' }).result.then(
      () => this.service.remove(profile.id!).subscribe(() => {
        this.loadProfiles()
        if (this.selectedProfile?.id === profile.id) this.selectedProfile = null
      }),
      () => {}
    )
  }
}
