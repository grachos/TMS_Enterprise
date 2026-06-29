import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import tarifaReducer from './slices/tarifaSlice';
import remesaReducer from './slices/remesaSlice';
import manifiestoReducer from './slices/manifiestoSlice';
import clienteReducer from './slices/clienteSlice';
import pedidoReducer from './slices/pedidoSlice';
import anticipoReducer from './slices/anticipoSlice';
import liquidacionReducer from './slices/liquidacionSlice';
import facturacionReducer from './slices/facturacionSlice';
import conductoresReducer from './slices/conductoresSlice';
import vehiculosReducer from './slices/vehiculosSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ui: uiReducer,
    tarifas: tarifaReducer,
    remesas: remesaReducer,
    manifiestos: manifiestoReducer,
    clientes: clienteReducer,
    conductores: conductoresReducer,
    vehiculos: vehiculosReducer,
    pedidos: pedidoReducer,
    anticipos: anticipoReducer,
    liquidaciones: liquidacionReducer,
    facturacion: facturacionReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      thunk: true,
    }),
  devTools: import.meta.env.DEV,
});
