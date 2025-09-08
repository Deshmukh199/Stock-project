import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddStockComponent } from './add-stock/add-stock.component';
import { AllStockComponent } from './all-stock/all-stock.component';
import { SellStockComponent } from './sell-stock/sell-stock.component';
import { TotalCustomerComponent } from './total-customer/total-customer.component';
import { HoldStockComponent } from './hold-stock/hold-stock.component';
import { AddCustomerComponent } from './add-customer/add-customer.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        // component:LoginComponent,
        component: LoginComponent,

        //
    },
    {
        path: 'dashboard',
        component: DashboardComponent
    },
    {
        path: 'add-new-stock',
        component: AddStockComponent,
    }, 
    {
        path: 'all-stock',
        component: AllStockComponent,
    }, 
    {
        path: 'sell-stock',
        component: SellStockComponent,
    },
    {

        path:'total-Customer',
        component:TotalCustomerComponent,
    },
    {
        path:'hold-stock',
        component:HoldStockComponent,
    },{
        path:'add-Customer',
        component:AddCustomerComponent,
    }


];
