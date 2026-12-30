import { defineStore } from 'pinia';
import { type Notification } from '../composables/notification';
import { WebSocketClient } from '../api/webSocketClient';
import type { Account } from '../composables/account';
import type { Product } from '../composables/product';
import type { ProductVisibility } from '../composables/productVisibility';

export const useSocketStore = defineStore('notificationStore', {
  state: () => ({
    wsClient: new WebSocketClient(`ws://${location.host.split(':')[0]}:8081/ws`),
    notifications: [] as Notification[],
  }),
  actions: {
    addNotification(msg: any) {
      //ToDo: Limit this buffer to a certain amount of messages
      this.notifications.push(msg);
    },
    sendMessage(msg: string) {
      this.wsClient.send({ type: 'hello', content: msg });
    },
    addAccount(newAccount: Account) {
      const payload = {
        operation: 'insert',
        table: 'account',
        values: newAccount,
      };
      const msg = { type: 'mutation', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    updateAccount(refAccount: Account) {
      const table = 'account';
      const operation = 'update';
      const values = refAccount;
      const where = { account_id: refAccount.id?.toString() };
      const payload = {
        operation: operation,
        table: table,
        where: where,
        values: values,
      };
      const msg = { type: 'mutation', payload: payload };
      this.wsClient.send(msg);
    },
    addVisibility(newVisibility: ProductVisibility) {
      const payload = {
        operation: 'insert',
        table: 'product_visibility',
        values: newVisibility,
      };
      const msg = { type: 'mutation', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    removeVisibility(visId: number) {
      const payload = {
        operation: 'delete',
        table: 'product_visibility',
        where: { product_visibility_id: visId.toString() },
      };
      const msg = { type: 'mutation', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    addProduct(newProduct: Product) {
      const payload = {
        operation: 'insert',
        table: 'product',
        values: newProduct,
      };
      const msg = { type: 'mutation', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    updateProduct(product: Product) {
      const payload = {
        operation: 'update',
        table: 'product',
        where: { product_id: product.id?.toString() },
        values: product,
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    deleteProductGroup(id: number) {
      const payload = {
        operation: 'delete',
        table: 'product_group',
        where: { product_group_id: id.toString() },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    addProductGroup(name: string, parentId: number | null) {
      const payload = {
        operation: 'insert',
        table: 'product_group',
        values: { name: name, parent_id: parentId },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    updateProductGroup(id: number, name: string, parentId: number | null) {
      const payload = {
        operation: 'update',
        table: 'product_group',
        where: { product_group_id: id.toString() },
        values: { name: name, parent_id: parentId },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    addUnit(name: string) {
      const payload = {
        operation: 'insert',
        table: 'unit',
        values: { name: name },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    updateUnit(id: number, name: string) {
      const payload = {
        operation: 'update',
        table: 'unit',
        where: { unit_id: id.toString() },
        values: { name: name },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    addVat(rate: number, buKey: string) {
      const payload = {
        operation: 'insert',
        table: 'vat',
        //ToDo: column name 'bu_key' to be agreed with Matthi, backend/DB column does not exist yet
        values: { rate: rate, bu_key: buKey },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    updateVat(id: number, rate: number, buKey: string) {
      const payload = {
        operation: 'update',
        table: 'vat',
        where: { vat_id: id.toString() },
        //ToDo: column name 'bu_key' to be agreed with Matthi, backend/DB column does not exist yet
        values: { rate: rate, bu_key: buKey },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    addCategory(newCategory: { name: string; icon: [string, string]; type: string }) {
      const payload = {
        operation: 'insert',
        table: 'category',
        values: {
          name: newCategory.name,
          enabled: true,
          icon: newCategory.icon,
          type: newCategory.type,
        },
      };
      const msg = { type: 'mutation', payload: payload };
      this.wsClient.send(msg);
    },
    toggleAccountEnabled(id: number, enabled: boolean) {
      const payload = {
        operation: 'update',
        table: 'account',
        where: { account_id: id.toString() },
        values: { enabled: enabled },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    toggleCategoryEnabled(id: number, enabled: boolean) {
      const payload = {
        operation: 'update',
        table: 'category',
        where: { category_id: id.toString() },
        values: { enabled: enabled },
      };
      this.wsClient.send({ type: 'mutation', payload: payload });
    },
    updateCategory(cat: { id: number; name: string; icon: [string, string]; type: string }) {
      const payload = {
        operation: 'update',
        table: 'category',
        where: { category_id: cat.id.toString() },
        values: {
          name: cat.name,
          icon: cat.icon[1],
          type: cat.type,
        },
      };
      const msg = { type: 'mutation', payload: payload };
      this.wsClient.send(msg);
    },
    queryCategories() {
      const payload = {
        table: 'category',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryAccounts() {
      const payload = {
        table: 'account',
        sort: { column: 'nickname', order: 'asc' },
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryProductGroups() {
      const payload = {
        table: 'product_group',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryUnits() {
      const payload = {
        table: 'unit',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryVats() {
      const payload = {
        table: 'vat',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryProducts() {
      const payload = {
        table: 'product',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryLocations() {
      const payload = {
        table: 'location',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryProductVisibilities() {
      const payload = {
        table: 'product_visibility',
      };
      const msg = { type: 'query', payload: payload };
      //console.debug(msg)
      this.wsClient.send(msg);
    },
    queryRights() {
      const payload = {
        table: 'rights',
      };
      const msg = { type: 'query', payload: payload };
      this.wsClient.send(msg);
    },
    getAllFromDb() {
      this.queryCategories();
      this.queryAccounts();
      this.queryProductGroups();
      this.queryUnits();
      this.queryVats();
      this.queryProducts();
      this.queryLocations();
      this.queryProductVisibilities();
      this.queryRights();
    },
  },
});
