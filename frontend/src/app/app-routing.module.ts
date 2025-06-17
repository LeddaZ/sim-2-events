import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'
import { authGuard } from './guards/auth.guard'
import { LoginComponent } from './pages/login/login.component'
import { EventListComponent } from './pages/organizer/event-list/event-list.component'
import { RegisterComponent } from './pages/register/register.component'
import { adminGuard } from './guards/admin.guard'

const routes: Routes = [
  {
    path: '',
    redirectTo: '/organizer-dashboard',
    pathMatch: 'full'
  },
  {
    path: 'organizer-dashboard',
    canActivate: [authGuard, adminGuard],
    component: EventListComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path: '**',
    redirectTo: '/organizer-dashboard'
  }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
