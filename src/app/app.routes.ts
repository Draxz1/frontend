import { Routes } from '@angular/router';

<<<<<<< HEAD
// --- Tarea de Janeli (Completada) ---
import { AppLayoutComponent } from './components/app-layout/app-layout'; // <-- Corregido

// --- Tarea de Jared (En progreso) ---
import { LoginComponent } from './pages/login/login'; // <-- Corregido
import { RegisterComponent } from './pages/register/register'; // <-- Corregido

// --- Tarea de Diego (En progreso) ---
import { authGuard } from './guards/auth-guard'; // (Este ya estaba bien)

// --- Tarea de Rene (Corregida) ---
import { DashboardComponent } from './pages/dashboard/dashboard'; // <-- Corregido
import { CajaPanelComponent } from './pages/caja-panel/caja-panel'; // <-- Corregido
import { MeseroPanelComponent } from './pages/mesero-panel/mesero-panel'; // <-- Corregido
import { CocinaPanelComponent } from './pages/cocina-panel/cocina-panel'; // <-- Corregido
import { InventarioPanelComponent } from './pages/inventario-panel/inventario-panel'; // <-- Corregido
import { AdminUsersComponent } from './pages/admin-users/admin-users'; // <-- Corregido
import { ContabilidadComponent } from './pages/contabilidad/contabilidad'; // <-- Corregido


export const routes: Routes = [

    // --- Rutas Públicas ---
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },

    // --- Rutas Privadas ---
    {
        path: '', 
        component: AppLayoutComponent,
        canActivate: [authGuard], 
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, 
            { path: 'dashboard', component: DashboardComponent },
            { path: 'caja', component: CajaPanelComponent },
            { path: 'mesero', component: MeseroPanelComponent },
            { path: 'cocina', component: CocinaPanelComponent },
            { path: 'inventario', component: InventarioPanelComponent },
            { path: 'admin', component: AdminUsersComponent },
            { path: 'contabilidad', component: ContabilidadComponent },
        ]
    },

    // --- Redirección ---
    { path: '**', redirectTo: 'login' }
];
=======
export const routes: Routes = [];
>>>>>>> 5c80fd5065c07127e460441d0cb4ffb190dbbbd9
