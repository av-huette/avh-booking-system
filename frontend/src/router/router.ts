import { createWebHistory, createRouter } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import BookingView from '../views/BookingView.vue';
import TopUpView from '../views/TopUpView.vue';
import ProductAdmin from '../views/Admin/ProductAdmin.vue';
import ProductAdminSingle from '../views/Admin/ProductAdminSingle.vue';
import ProductGroupAdmin from '../views/Admin/ProductGroupAdmin.vue';
import ProductGroupAdminSingle from '../views/Admin/ProductGroupAdminSingle.vue';
import AccountAdmin from '../views/Admin/AccountAdmin.vue';
import AccountAdminSingle from '../views/Admin/AccountAdminSingle.vue';
import CategoryAdminSingle from '../views/Admin/CategoryAdminSingle.vue';
import CategoryAdmin from '../views/Admin/CategoryAdmin.vue';
import PaymentSettings from '../views/Admin/PaymentSettings.vue';
import CardReaderAdmin from '../views/Admin/CardReaderAdmin.vue';
import TillAdmin from '../views/Admin/TillAdmin.vue';
import OrderView from '../views/OrderView.vue';
import ApplicationSettings from '../views/Admin/ApplicationSettings.vue';
import UnitAdmin from '../views/Admin/UnitAdmin.vue';
import UnitAdminSingle from '../views/Admin/UnitAdminSingle.vue';
import VatAdmin from '../views/Admin/VatAdmin.vue';
import VatAdminSingle from '../views/Admin/VatAdminSingle.vue';
import MenuDisplay from '../views/MenuDisplay.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/booking', component: BookingView },
  { path: '/top-up', component: TopUpView },
  { name: 'ProductAdmin', path: '/admin/products', component: ProductAdmin },
  { name: 'ProductAdminSingle', path: '/admin/products/:productId', component: ProductAdminSingle },
  { name: 'ProductAdminAdd', path: '/admin/products/add', component: ProductAdminSingle },
  { name: 'ProductGroupAdmin', path: '/admin/product-groups', component: ProductGroupAdmin },
  {
    name: 'ProductGroupAdminAdd',
    path: '/admin/product-groups/add',
    component: ProductGroupAdminSingle,
  },
  {
    name: 'ProductGroupAdminEdit',
    path: '/admin/product-groups/:groupId',
    component: ProductGroupAdminSingle,
  },
  { name: 'CategoryAdmin', path: '/admin/categories/:type', component: CategoryAdmin },
  { name: 'CategoryAdminAdd', path: '/admin/categories/:type/add', component: CategoryAdminSingle },
  {
    name: 'CategoryAdminSingleEdit',
    path: '/admin/categories/:type/:categoryId',
    component: CategoryAdminSingle,
  },
  { name: 'AccountAdmin', path: '/admin/accounts', component: AccountAdmin },
  { name: 'AccountAdminSingle', path: '/admin/accounts/:accountId', component: AccountAdminSingle },
  { name: 'AccountAdminAdd', path: '/admin/accounts/add', component: AccountAdminSingle },
  { name: 'UnitAdmin', path: '/admin/units', component: UnitAdmin },
  { name: 'UnitAdminAdd', path: '/admin/units/add', component: UnitAdminSingle },
  { name: 'UnitAdminEdit', path: '/admin/units/:unitId', component: UnitAdminSingle },
  { name: 'PaymentSettings', path: '/admin/payments', component: PaymentSettings },
  { name: 'CardReaderAdmin', path: '/admin/card-readers', component: CardReaderAdmin },
  { name: 'VatAdmin', path: '/admin/vats', component: VatAdmin },
  { name: 'VatAdminAdd', path: '/admin/vats/add', component: VatAdminSingle },
  { name: 'VatAdminEdit', path: '/admin/vats/:vatId', component: VatAdminSingle },
  { name: 'TillAdmin', path: '/admin/till', component: TillAdmin },
  { name: 'Orders', path: '/orders/', component: OrderView },
  { name: 'MenuDisplay', path: '/display', component: MenuDisplay, meta: { fullscreen: true } },
  {
    path: '/admin/application',
    redirect: { name: 'ApplicationSettings', params: { section: 'organization' } },
  },
  {
    name: 'ApplicationSettings',
    path: '/admin/application/:section',
    component: ApplicationSettings,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
