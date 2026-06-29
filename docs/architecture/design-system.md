# TMS Enterprise - Design System

## Versión 1.0.0 | Inspirado en SAP Fiori + Odoo + Monday.com

---

## 1. Principios de Diseño

| Principio | Descripción |
|-----------|-------------|
| **Clarity** | Interfaces limpias, sin ruido visual. Cada elemento tiene un propósito |
| **Efficiency** | Acciones comunes a 1 clic. Flujos optimizados para productividad |
| **Consistency** | Mismos patrones en todo el sistema. Componentes reutilizables |
| **Hierarchy** | Información organizada por importancia. Dashboard con KPIs críticos |
| **Accessibility** | WCAG 2.1 AA. Contraste suficiente, navegación por teclado, lectores de pantalla |
| **Responsive** | Desktop-first con adaptación a tablet y móvil |

---

## 2. Paleta de Colores

### Colores Primarios (Azul Corporativo)
```
primary-50  #eff6ff
primary-100 #dbeafe
primary-200 #bfdbfe
primary-300 #93c5fd
primary-400 #60a5fa
primary-500 #3b82f6
primary-600 #2563eb
primary-700 #1d4ed8
primary-800 #1e3a5f  ← Principal
primary-900 #1e293b
primary-950 #172554
```

### Colores Semánticos
```
success:  Verde (#16a34a)  → Entregado, Completado, Pagado
warning:  Ámbar (#d97706) → En tránsito, Pendiente, Programado
danger:   Rojo (#dc2626)   → Anulado, Vencido, Rechazado
info:     Azul (#2563eb)   → Información, Asignado
neutral:  Gris (#64748b)   → Borrador, Inactivo
```

### Modo Oscuro
```
surface-950 → Fondo principal (#020617)
surface-900 → Cards y contenedores (#0f172a)
surface-800 → Sidebar, headers (#1e293b)
surface-700 → Bordes (#334155)
surface-400 → Texto secundario (#94a3b8)
surface-100 → Texto principal (#f1f5f9)
```

---

## 3. Tipografía

| Elemento | Font | Tamaño | Peso |
|----------|------|--------|------|
| Body | Inter | 14px (text-sm) | 400 |
| H1 | Inter | 24px (text-2xl) | 700 |
| H2 | Inter | 20px (text-xl) | 600 |
| H3 | Inter | 18px (text-lg) | 600 |
| Labels | Inter | 14px (text-sm) | 500 |
| Table Header | Inter | 12px (text-xs) | 600 Uppercase |
| Table Data | Inter | 14px (text-sm) | 400 |
| KPIs | Inter | 30px (text-3xl) | 700 |
| Badges | Inter | 12px (text-xs) | 500 |
| Mono | JetBrains Mono | 13px | 400 |

---

## 4. Componentes UI

### 4.1 Botones

| Variante | Uso |
|----------|-----|
| `btn-primary` | Acción principal de la vista |
| `btn-secondary` | Acción secundaria |
| `btn-success` | Confirmar, aprobar |
| `btn-danger` | Eliminar, anular |
| `btn-warning` | Advertencia |
| `btn-ghost` | Acción sutil, toolbar |
| `btn-sm` / `btn-lg` | Variantes de tamaño |

### 4.2 Formularios

```
Patrón:
┌─────────────────────────────────────┐
│  Label                              │
│  ┌────────────────────────────┐     │
│  │ Input / Select / Textarea  │     │
│  └────────────────────────────┘     │
│  Mensaje de error (si aplica)       │
└─────────────────────────────────────┘

Distribución:
- 2 columnas en desktop
- 1 columna en mobile
- Grupos lógicos con separadores
- Inputs agrupados (origen/destino lado a lado)
```

### 4.3 Tablas

```
┌─────────────────────────────────────────────────────────┐
│ [Search...]        [Filter ▼]  [Export ▼]  [+ Nuevo]   │ ← Toolbar
├──────┬──────┬──────┬──────┬──────┬──────┬──────┬───────┤
│  □   │  ID  │ Fecha │Cliente│Origen│Destino│Estado│Acciones│ ← Header
├──────┼──────┼──────┼──────┼──────┼──────┼──────┼───────┤
│  ☑   │REM001│01/01 │ ABC   │ BOG  │ MED  │ ✅   │ 👁 🖨 │ ← Row
├──────┼──────┼──────┼──────┼──────┼──────┼──────┼───────┤
│      │      │       │       │      │      │      │       │
└──────┴──────┴──────┴──────┴──────┴──────┴──────┴───────┘
[← Prev] [1] [2] [3] [Next →]                       ← Pagination
```

### 4.4 Cards / KPIs

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ 🚚  ▲ +12%   │  │ 💰  ▲ +8.2%  │  │ 📦  ▼ -3%    │
│ 24           │  │ $458M        │  │ 8            │
│ Viajes       │  │ Facturación  │  │ Pendientes   │
│ Activos      │  │ del Mes      │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

### 4.5 Modal / Drawer

```
┌──────────────────────────────────────┐
│  Título del Modal     [✕]           │
├──────────────────────────────────────┤
│                                      │
│  Contenido del formulario o detalle  │
│                                      │
├──────────────────────────────────────┤
│  [Cancelar]              [Guardar]   │
└──────────────────────────────────────┘
```

### 4.6 Badges de Estado

```
✅ Entregado    → badge-success (verde)
🔄 En Tránsito  → badge-warning (ámbar)
❌ Anulado      → badge-danger (rojo)
📋 Programado   → badge-neutral (gris)
ℹ️  Activo      → badge-info (azul)
```

---

## 5. Layout General

```
┌─────────────┬──────────────────────────────────────┐
│             │  HEADER                               │
│             │  [☰]  [🔍 Buscar...]    [🔔] [🌙] [👤]│
│   SIDEBAR   ├──────────────────────────────────────┤
│             │                                      │
│   📊 Dash   │  MAIN CONTENT AREA                   │
│   💰 Comer  │                                      │
│   👥 Recur  │  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│   🚚 Opera  │  │KPI│ │KPI│ │KPI│ │KPI│          │
│   💵 Finan  │  └───┘ └───┘ └───┘ └───┘          │
│   📈 Repor  │                                      │
│   🔧 Conf   │  ┌─────────────────────────┐        │
│             │  │     TABLE / FORM / MAP    │        │
│             │  └─────────────────────────┘        │
│             │                                      │
│             ├──────────────────────────────────────┤
│             │  FOOTER                              │
└─────────────┴──────────────────────────────────────┘
```

---

## 6. Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| xs | < 640px | Sidebar oculta, contenido full width |
| sm | 640px | Sidebar oculta, header compacto |
| md | 768px | Sidebar oculta, header normal |
| lg | 1024px | Sidebar visible, 2 columnas |
| xl | 1280px | Sidebar visible, 3 columnas |
| 2xl | 1536px | Sidebar visible, layout completo |

---

## 7. Loading & Empty States

### Loading State
```
┌─────────────────────────────────────┐
│                                     │
│           ⟳ (spinner)               │
│         Cargando...                 │
│                                     │
└─────────────────────────────────────┘
```

### Empty State
```
┌─────────────────────────────────────┐
│                                     │
│         📋 (icono grande)           │
│     No hay remesas creadas          │
│  Crea tu primera remesa para        │
│  comenzar a operar                  │
│                                     │
│       [+ Crear Remesa]              │
│                                     │
└─────────────────────────────────────┘
```

### Error State
```
┌─────────────────────────────────────┐
│                                     │
│      ⚠️ (icono warning)            │
│   Error al cargar los datos         │
│   Verifica tu conexión e            │
│   intenta nuevamente                │
│                                     │
│       [↻ Reintentar]                │
│                                     │
└─────────────────────────────────────┘
```

---

## 8. Flujo de Pantallas por Módulo

### Módulo de Remesas (Flujo completo)
```
Lista (/) → Toolbar (search/filter/export)
         → Botón [+ Nueva Remesa]
         → Click fila → Detalle (Drawer o página)
         → Botón [Editar] → Formulario
         → Botón [Imprimir] → PDF
         → Botón [Anular] → Confirmación
         → Botón [Crear Cumplido] → Formulario cumplido
```

### Módulo de Manifiestos
```
Lista → Toolbar → [+ Nuevo Manifiesto]
     → Selección de ciudades origen/destino
     → Selección de tipo despacho
     → Búsqueda y selección de remesas disponibles
     → Asignación de vehículo y conductor
     → Consolidación (peso/volumen)
     → Datos financieros
     → Guardar y generar XML
```

### Módulo de Control de Tráfico
```
Mapa (Leaflet) con marcadores de vehículos activos
Panel lateral con lista de viajes activos
Click en marcador → Popup con detalles del viaje
Click en viaje → Timeline de eventos
Botón [Actualizar Estado] → Selector de estado + ubicación
Alertas de desviación en panel superior
```

---

## 9. Animaciones

| Elemento | Animación | Duración |
|----------|-----------|----------|
| Página nueva | fadeIn | 200ms |
| Sidebar | slideIn | 300ms |
| Modal | scaleIn + fadeIn backdrop | 200ms |
| Dropdown | fadeIn + slideUp | 150ms |
| Loading | pulse-slow | 3s |
| Notificación | slideIn right | 300ms |

---

## 10. Accesibilidad

- Contraste de color mínimo 4.5:1 para texto normal
- Focus visible en todos los elementos interactivos
- Labels asociados a inputs (htmlFor)
- Roles ARIA para componentes complejos
- Navegación por teclado (Tab, Enter, Escape)
- Textos alternativos en imágenes e iconos
- Mensajes de error claros y descriptivos
- Soporte para zoom hasta 200%
