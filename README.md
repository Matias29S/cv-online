# CV online

CV de Matias Diego Siñani Condori adaptado para GitHub Pages.

El contenido original del ZIP se mantuvo igual. Los únicos cambios son:

- `index.html`: ids en las secciones, un menú pequeño con enlaces y botón de impresión, y la carga de `script.js`.
- `style.css`: scroll suave, estilo del menú, una sombra sutil al hacer scroll y ajustes para imprimir.
- `script.js`: activa la sombra del encabezado al desplazarse y abre la impresión al presionar el botón.

## Verlo en local

Abrí `index.html` con doble clic.

## Publicarlo en GitHub

1. Entrá a https://github.com/new y creá un repositorio llamado `cv-online`
   (dejá sin marcar "Add a README file").
2. Copiá la URL que te muestra GitHub, por ejemplo
   `https://github.com/TU-USUARIO/cv-online.git`.
3. El repo local ya está inicializado en la rama `main`. En PowerShell, ejecutá estas líneas una por una:

```powershell
cd "C:\Users\matia\OneDrive\Documentos\Proyecto predeterminado\cv-online"
git config user.name "TU-USUARIO-DE-GITHUB"
git config user.email "tu-correo@ejemplo.com"
git add index.html style.css script.js README.md
git commit -m "CV online interactivo"
git remote add origin https://github.com/TU-USUARIO/cv-online.git
git push -u origin main
```

4. En el repo, entrá a **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
   - Guardar con **Save**.

En unos minutos el CV va a estar en:

`https://TU-USUARIO.github.io/cv-online/`

## Actualizar el CV más adelante

```powershell
cd "C:\Users\matia\OneDrive\Documentos\Proyecto predeterminado\cv-online"
git add .
git commit -m "Actualizo CV"
git push
```

Si GitHub te pide iniciar sesión al hacer `git push`, usá un **Personal Access Token**
como contraseña (GitHub ya no acepta la contraseña de la cuenta para esto).
