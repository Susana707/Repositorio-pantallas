import { Routes } from '@angular/router';
import { Login } from './componentes/login/login';
import { Administrador } from './componentes/administrador/administrador';
import { Consulta } from './componentes/consulta/consulta';
import { Reserva } from './componentes/reserva/reserva';
import { Espacio } from './componentes/espacio/espacio';
import { Usuario } from './componentes/usuario/usuario';
import { Modificar } from './componentes/modificar/modificar';
import { Historial } from './componentes/historial/historial';
import { Grupo } from './componentes/grupo/grupo';


export const routes: Routes = [
    {path:'',component:Login},
    {path:'login',component:Login},
    {path:'administrador',component:Administrador},
    {path:'consulta',component:Consulta},
    {path:'espacio',component:Espacio},
    {path:'modificar',component:Modificar},
    {path:'historial',component:Historial},
    {path:'reserva',component:Reserva},
    {path:'usuario',component:Usuario},
    {path:'grupo',component:Grupo},
];
