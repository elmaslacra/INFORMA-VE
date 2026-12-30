# Manual de administración

## Activar y acceder

La activación de Arrakis y la inscripción de doble factor están aplazadas. La revisión histórica 0719ac8d conserva el código, las migraciones, los procedimientos de recuperación y la guía de acceso. Para leerla sin cambiar de rama usa `git show 0719ac8d:docs/arrakis.md`. Trata las instrucciones como material histórico. Antes de activar el panel hay que adaptar las restricciones de entorno, revisar permisos, registrar un operador autorizado y verificar su segundo factor en el proyecto principal. No reutilices credenciales ni enlaces antiguos. Las acciones siguientes describen la moderación anterior.

## Revisar y moderar

Usa los filtros Todas, Abiertas, Resueltas, Ocultas o Posibles duplicados. Las cifras se refieren a los últimos 250 registros consultados. La detección agrupa casos abiertos y visibles por municipio, sector normalizado y servicio. Puede sugerir coincidencias de incidentes distintos y puede pasar por alto variaciones de nombre. Compara los reportes antes de decidir.

Para corregir un sector o descripción, cambia el campo y escribe un motivo concreto antes de pulsar Guardar corrección. Para retirar una publicación de la vista pública, pulsa Ocultar. El historial y los votos se conservan. Puedes pulsar Restaurar para devolverla a la vista pública. Una incidencia oculta deja de aceptar nuevas confirmaciones. Escribe una justificación operativa breve y evita copiar datos personales a la auditoría.

## Auditoría y acceso

Últimas acciones muestra hasta 50 entradas con hora, reporte, motivo y tipo de operación. PostgreSQL registra el cambio y su auditoría dentro de la misma transacción. La beta usa una credencial administrativa compartida y la auditoría no diferencia operadores. El navegador puede recordar la autenticación básica durante la sesión. En un equipo compartido, usa una ventana privada y ciérrala al terminar. Para revocar el acceso al panel, rota la contraseña y despliega otra vez. Revisa también los despliegues anteriores y el acceso de Vercel.

## Resolución de incidencias operativas

Si alguien informa que se cerró por error, conserva el reporte y documenta el caso. El panel actual permite corregir y ocultar, pero todavía no tiene una acción para reabrir ni fusionar votos. Para evaluar moderación, usa una incidencia identificada como prueba en Informa VE Pruebas. El comportamiento de ocultar y restaurar se verificó por SQL con el rol anónimo. La autenticación y las acciones desde el navegador siguen pendientes de verificación.
