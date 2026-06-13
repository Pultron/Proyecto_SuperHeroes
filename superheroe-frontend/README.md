# 🦸 Catálogo de Superhéroes - Frontend Angular

Frontend moderno construido con Angular 21+ para gestionar un catálogo interactivo de superhéroes con grid responsivo de 4 columnas.

## 🚀 Inicio Rápido

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
ng serve

# O alternativamente:
npm start
```

El frontend estará disponible en: **http://localhost:4200**

## 📱 Características

- ✅ **Grid Responsivo**: 4 columnas en desktop, adaptable en mobile
- ✅ **Catálogo de Héroes**: Visualiza todos los superhéroes disponibles
- ✅ **Favoritos**: Marca y gestiona tus superhéroes favoritos
- ✅ **Agregar Superhéroes**: Crea nuevos superhéroes en la base de datos
- ✅ **Notificaciones**: Sistema de toast notifications con @ngneat/hot-toast
- ✅ **Proxy Automático**: Las solicitudes a `/api` se redirigen automáticamente al backend

## 🏗️ Estructura

```
src/
├── app/
│   ├── services/
│   │   ├── heroes.service.ts     # API de superhéroes
│   │   └── notify.service.ts     # Sistema de notificaciones
│   ├── models/
│   │   └── index.ts              # Interfaces TypeScript
│   ├── pages/
│   │   ├── favorites/            # Componente de favoritos
│   │   └── add-hero/             # Componente para agregar héroe
│   ├── app.ts                    # Componente raíz
│   ├── app.html                  # Template principal
│   ├── app.scss                  # Estilos globales
│   ├── app.routes.ts             # Rutas de la aplicación
│   └── app.config.ts             # Configuración de Angular
├── main.ts
├── index.html
└── styles.scss
```

## 🔌 Integración con Backend

El proxy está configurado en `proxy.conf.json` para redirigir automáticamente:
- Solicitudes GET/POST/PUT/DELETE a `/api/*` → `http://localhost:3000/api/*`

**No necesita configuración adicional**

## 🛠️ Comandos Disponibles

```bash
# Desarrollo
ng serve                  # Inicia servidor con hot reload

# Producción
ng build                  # Compila para producción

# Testing
ng test                   # Ejecuta tests unitarios

# Generación de código
ng generate component pages/new-component
ng generate service services/new-service
```

## 📦 Dependencias Principales

```json
{
  "@angular/core": "^21.x",
  "@angular/common": "^21.x",
  "@angular/router": "^21.x",
  "@ngneat/hot-toast": "latest",
  "@ngneat/overview": "latest",
  "@angular/animations": "latest"
}
```

## 🎨 Estilos

- **Paleta de colores**: Azul (#3f51b5) y Naranja (#ff9800)
- **Font**: Arial, sans-serif
- **Respuesta**: Mobile-first, adaptable a desktop

## 🔐 Autenticación

El servicio mantiene automáticamente el token JWT del usuario. Las solicitudes protegidas incluyen automáticamente el header `Authorization`.

## ⚠️ Notas Importantes

1. **Backend debe estar ejecutándose** en http://localhost:3000
2. **PostgreSQL debe estar disponible** (configurado en el backend)
3. **Puerto 4200 debe estar libre** para el servidor de desarrollo
4. **Ejecutar el backend primero** antes de iniciar el frontend

## 🐛 Troubleshooting

### Error "Cannot connect to backend"
```
✓ Verifica que el backend esté ejecutándose (npm run dev en carpeta PrimerAPISuperheroes)
✓ Verifica que Puerto 3000 esté disponible
✓ Verifica la consola del navegador (F12) para más detalles
```

### Grid no se muestra correctamente
```
✓ Abre la consola (F12) y verifica errores de red
✓ Asegúrate de que `/api/heroes/catalog` está disponible
✓ Los datos pueden tardar en cargar desde la BD
```

## 📚 Recursos Adicionales

- [Documentación de Angular](https://angular.dev)
- [HTTP Client Guide](https://angular.dev/guide/http)
- [Signals en Angular](https://angular.dev/guide/signals)

## 📝 Versiones

- Angular: 21.2.10+
- Node.js: 18.x+
- npm: 9.x+

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
