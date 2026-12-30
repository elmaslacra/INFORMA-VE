# Manual de mantenimiento y despliegue

## Preparar el equipo

Instala Git, Node.js y VS Code. El entorno de Vercel tiene Node 26.x configurado. Abre Windows CMD y descarga la rama interna. Si el repositorio ya existe, haz git status antes de actualizar la rama para conservar tus cambios.

```cmd
git clone --branch main https://github.com/elmaslacra/informa-ve.git
cd informa-ve
npm install
npm run dev
npm run build
git status
```

La dependencia de MapLibre se fijó en package.json y falta sincronizar el lockfile desde un entorno con acceso al registro. Una vez actualizado y revisado, usa npm ci en instalaciones reproducibles. Para abrir el proyecto con el comando de VS Code, usa code . desde el directorio si el comando está instalado.

## Variables y aislamiento

El destino es Production en Vercel y la base de datos es Informa VE. Conserva los secretos exclusivamente en el servidor. Para revisar el diseño localmente, evita apuntar operaciones de escritura a datos reales.

## Probar, diagnosticar y revertir

Abre Deployments en Vercel, selecciona el commit y revisa Build Logs. Una compilación correcta confirma que el proyecto se construyó. Prueba después GET /api/incidencias, el mapa, el formulario, el cierre y /admin. Si la API devuelve 503, revisa variables y ámbito. Un 502 apunta a fallo de conexión, permisos, función inexistente o error de Supabase. Revisa la migración y el proyecto vinculado. Evita imprimir cuerpos, cabeceras o valores secretos en los logs.

Para revertir una publicación, selecciona el despliegue oficial anterior en Vercel y revierte también el cambio en main. El rollback del código no restaura la base de datos. Comprueba por separado la compatibilidad del esquema y las copias disponibles.

## Costes

Comprueba el consumo del proyecto principal en cada proveedor antes de ampliar recursos.
