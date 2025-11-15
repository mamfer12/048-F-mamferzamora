# Pruebas Automatizadas con Playwright - Buggy Cars (Actualización de Perfil)

Este repositorio contiene pruebas automatizadas desarrolladas con Playwright para la historia de usuario **Actualizar perfil de usuario** del sitio de práctica:

https://buggy.justtestit.org/

## Contenido del proyecto

- `tests/` → Archivos `.spec.ts` con los 5 casos de prueba automatizados.
- `docs/casos_prueba_buggy_profile.xlsx` Tabla de casos de prueba (Plantilla Excel).
- `docs/reporte_errores_buggy_profile.docx` Reporte de errores (Plantilla Word).
- `README.md` Este archivo de documentación.

## Requerimientos

- Node.js instalado
- Playwright instalado globalmente o en el proyecto

Para instalar Playwright en un proyecto nuevo:

```bash
npm init playwright@latest
```

## Ejecución de pruebas

Ubicarse en la carpeta del proyecto y ejecutar:

```bash
npx playwright test
```

## Notas

- Antes de ejecutar las pruebas, actualice el usuario y contraseña de prueba en los archivos `.spec.ts` para que coincidan con un usuario existente en el sitio Buggy Cars.
- Las pruebas cubren validaciones de campos obligatorios, reglas de contraseña y actualización parcial de los datos del perfil.
