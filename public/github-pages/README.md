# Automatización n8n Personal

Sitio web estático minimalista (HTML y CSS puro, sin dependencias externas ni frameworks) utilizado como página principal, política de privacidad y condiciones del servicio para la pantalla de consentimiento de **Google OAuth** en Google Cloud Console.

La aplicación conectada es de uso personal con **n8n** para automatizar flujos de trabajo entre **Google Drive** y **Google Sheets**.

## Archivos incluidos

- `index.html`: Página principal con la descripción de la aplicación y enlaces legales.
- `privacy.html`: Política de privacidad adaptada a los requisitos básicos de Google OAuth.
- `terms.html`: Condiciones del servicio de uso privado ("tal cual").
- `README.md`: Documentación e instrucciones de publicación.

## Cómo activar GitHub Pages

1. Asegúrate de que este repositorio sea **público** y contenga los archivos en la raíz de la rama `main`.
2. Ve a **Settings** (Configuración) del repositorio.
3. En el menú lateral izquierdo, haz clic en **Pages**.
4. En **Build and deployment**, selecciona:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` y carpeta `/ (root)`
5. Haz clic en **Save** (Guardar).
6. Espera uno o dos minutos y recarga la página: GitHub mostrará la URL pública con el formato:
   `https://<tu-usuario>.github.io/<nombre-del-repositorio>/`

## URLs para Google Cloud Console (OAuth)

Una vez activo GitHub Pages, configura estas direcciones en **APIs y servicios > Pantalla de consentimiento de OAuth**:

- **Página principal de la aplicación:** `https://<tu-usuario>.github.io/<nombre-del-repositorio>/`
- **Política de privacidad:** `https://<tu-usuario>.github.io/<nombre-del-repositorio>/privacy.html`
- **Condiciones del servicio:** `https://<tu-usuario>.github.io/<nombre-del-repositorio>/terms.html`
- **Dominio autorizado:** `<tu-usuario>.github.io`

## Contacto

seri.automations@gmail.com
