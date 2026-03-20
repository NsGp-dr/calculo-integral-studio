# ∫ Cálculo Integral Studio

Tutor interactivo de cálculo integral potenciado por IA (Claude). Cubre integrales indefinidas, definidas, métodos de integración, problemas de valor inicial, optimización y aplicaciones de costos. Abre https://calculo-integral-studio.netlify.app/ para visualizar el aplicativo conectado a un entorno de netlify.

---

## Estructura del proyecto

```
calculo-integral-studio/
├── src/
│   ├── main.jsx              # Entrada React
│   ├── App.jsx               # Componente raíz
│   ├── index.css             # Estilos globales
│   ├── constants.js          # Temas y system prompt
│   ├── api.js                # Llamada a Anthropic (con proxy o directo)
│   └── components/
│       ├── TopicCard.jsx
│       ├── ChatView.jsx
│       ├── MessageBubble.jsx
│       └── TypingIndicator.jsx
├── netlify/
│   └── functions/
│       └── chat.js           # Proxy serverless (API key segura)
├── netlify.toml              # Config de build y redirects
├── vite.config.js
├── .env.local.example        # Template de variables locales
├── .env.production           # Variables de producción (sin secrets)
└── .gitignore
```

---

## Setup local

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.local.example .env.local
```

Edita `.env.local` y agrega tu API key de [Anthropic Console](https://console.anthropic.com/):

```
VITE_ANTHROPIC_API_KEY=sk-ant-XXXXXXXXXXXXXXXX
VITE_USE_PROXY=false
```

### 3. Correr en desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

---

## Deploy en Netlify (recomendado — API key segura)

### Opción A: Deploy desde GitHub (recomendado)

1. Sube el proyecto a GitHub:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/TU_USUARIO/calculo-integral-studio.git
   git push -u origin main
   ```

2. Ve a [netlify.com](https://netlify.com) → **Add new site → Import from Git**

3. Selecciona tu repo. Netlify detecta automáticamente `netlify.toml`.

4. En **Site settings → Environment variables**, agrega:
   ```
   ANTHROPIC_API_KEY = sk-ant-XXXXXXXXXXXXXXXX
   ```

5. **Deploy** — en 2 minutos estará en `https://tu-site.netlify.app`

### Opción B: Deploy manual con CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:set ANTHROPIC_API_KEY sk-ant-XXXXXXXXXXXXXXXX
npm run build
netlify deploy --prod --dir=dist
```

---

## Deploy en GitHub Pages (solo frontend estático)

> ⚠️ GitHub Pages no soporta funciones serverless. La API key quedaría expuesta en el bundle.
> Solo úsalo para demos sin preocuparte por la key, o si implementas tu propio backend.

1. En `vite.config.js`, confirma que `base` coincide con tu repo:
   ```js
   base: '/calculo-integral-studio/'
   ```

2. En `.env.production` cambia a `VITE_USE_PROXY=false` y agrega `VITE_ANTHROPIC_API_KEY` directamente (sabiendo que es público).

3. Instala el paquete de deploy:
   ```bash
   npm install --save-dev gh-pages
   ```

4. Agrega en `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

5. Deploy:
   ```bash
   npm run deploy
   ```

6. En GitHub → Settings → Pages → Source: rama `gh-pages`.

---

## Tecnologías

- **React 18** + **Vite 5**
- **Anthropic Claude** (claude-sonnet-4)
- **Netlify Functions** (proxy serverless)
- Fuentes: IBM Plex Mono + Playfair Display
