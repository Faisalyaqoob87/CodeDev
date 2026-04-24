import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';
import { About } from './pages/about/about';
import { Home } from './pages/home/home';


export const routes: Routes = [
    { path: '', component: Home },
  { path: 'about', component: About},
  { path: 'services', component: Services },
  { path: 'contact', component: Contact },
];
