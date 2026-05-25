# kalkul.al — Estructura Completa del Sitio

> Herramienta financiera para albaneses. Enfocada en salario neto, hipoteca, comparador de bancos y comparación de sueldos internacionales.
> Stack: Astro + Tailwind + Supabase + Cloudflare Pages

---

## 1. Estructura de Páginas

```
kalkul.al/
│
├── /                          → Página de inicio
├── /paga                      → Calculadora salario neto
├── /hipoteka                  → Calculadora hipoteca
├── /bankat                    → Comparador de bancos
├── /krahasim                  → Comparador de sueldos internacionales
├── /blog                      → Listado de artículos
├── /blog/[slug]               → Artículo individual
└── /about                     → Sobre el sitio
```

---

## 2. Página de Inicio — /

### Propósito
Primera impresión. El comparador de bancos y las dos calculadoras visibles sin hacer scroll.

### Estructura visual
```
HEADER
  Logo: kalkul.al
  Nav: Paga | Hipoteka | Bankat | Krahasim | Blog
  Selector idioma: 🇦🇱 SQ | 🇬🇧 EN

HERO
  H1: "Llogarit pagën dhe hipotekën tënde"
      (Calcula tu salario e hipoteca)
  Subtítulo: "Mjetet financiare më të thjeshta për shqiptarët"
  CTA: [Llogarit Pagën] [Llogarit Hipotekën]

COMPARADOR DE BANCOS (visible sin scroll)
  Tabla con tasas en tiempo real desde Supabase
  Columnas: Banka | Norma | Afati | Monedha | Paradhënie

DOS TARJETAS
  [💵 Paga Neto]     [🏠 Hipoteka]

COMPARADOR INTERNACIONAL (preview)
  "Si krahasohet paga shqiptare me botën?"
  Preview de 3 países con CTA hacia /krahasim

PROFESIONISTËT (Sidebar o sección)
  Tarjeta abogada
  Tarjeta contador

BLOG — Últimos 3 artículos

FOOTER
  Links | Disclaimer | © kalkul.al
```

### SEO — Página de inicio
```html
<title>kalkul.al — Llogaritësi i Pagës dhe Hipotekës në Shqipëri</title>
<meta name="description" content="Llogarit pagën tënde neto dhe këstin e hipotekës. Krahaso bankat shqiptare. Mjete financiare falas për shqiptarët." />
<link rel="canonical" href="https://kalkul.al/" />
<html lang="sq">
```

---

## 3. Calculadora de Salario — /paga

### Propósito
El usuario ingresa su salario bruto y ve exactamente cuánto recibe neto, con desglose de impuestos.

### Inputs
- Salario bruto mensual (en ALL)
- Tipo de empleado: Privado / Público / Autónomo
- Bonificaciones (opcional)

### Outputs
- ISSH (9.5%)
- Sigurime shëndetësore (1.7%)
- Tatim mbi të ardhurat (escala progresiva)
- **Salario neto final en ALL y EUR**
- Barra visual: dónde está tu salario vs promedio nacional

### Fórmula
```javascript
function calcularNeto(bruto, tipo) {
  const issh = bruto * 0.095
  const sigurime = bruto * 0.017
  const base = bruto - issh - sigurime

  let tatim = 0
  if (base <= 50000) tatim = 0
  else if (base <= 60000) tatim = (base - 50000) * 0.13
  else tatim = (10000 * 0.13) + ((base - 60000) * 0.23)

  return {
    bruto,
    issh,
    sigurime,
    tatim,
    neto: bruto - issh - sigurime - tatim
  }
}
```

### Contexto visual debajo del resultado
- Salario mínimo Albania: 40,000 ALL
- Salario promedio Albania: 86,984 ALL (Q4 2025)
- Tu salario vs promedio: barra visual

### SEO — /paga
```html
<title>Llogaritësi i Pagës Neto — Shqipëri 2025 | kalkul.al</title>
<meta name="description" content="Llogarit pagën tënde neto në Shqipëri. Zbrit ISSH, sigurimet dhe tatimin. Rezultat i menjëhershëm falas." />
```

### Keywords target
- llogaritësi i pagës shqipëri
- paga neto shqipëri 2025
- sa paguaj tatim shqipëri
- kalkulator page albania

---

## 4. Calculadora de Hipoteca — /hipoteka

### Propósito
El usuario ingresa el valor de la propiedad, la entrada y el banco, y ve la cuota mensual con comparación entre bancos.

### Inputs
- Valor de la propiedad (EUR o ALL)
- Entrada / Paradhënie (% o monto)
- Banco (cargado desde Supabase)
- Plazo en años (5-30)

### Outputs
- Cuota mensual
- Total a pagar
- Total en intereses
- Tabla de amortización (opcional, expandible)
- Comparación automática entre los 4 bancos principales

### Fórmula
```javascript
function calcularHipoteca(monto, tasaAnual, anios) {
  const r = tasaAnual / 100 / 12
  const n = anios * 12
  const cuota = monto * (r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1)
  return {
    cuota,
    total: cuota * n,
    intereses: (cuota * n) - monto
  }
}
```

### Bancos reales con tasas actuales
| Banka | Norma | Afati max | Monedha |
|---|---|---|---|
| OTP Bank | 2.90% | 30 vjet | ALL / EUR |
| Intesa Sanpaolo | 3.00% | 30 vjet | ALL / EUR |
| Raiffeisen | 3.50% | 20 vjet | ALL / EUR |
| Credins | 4.00% | 25 vjet | ALL / EUR |

> Fuente: sitios oficiales de cada banco. Actualizar en Supabase cuando cambien.

### SEO — /hipoteka
```html
<title>Llogaritësi i Hipotekës — Bankat Shqiptare 2025 | kalkul.al</title>
<meta name="description" content="Llogarit këstin mujor të hipotekës tënde. Krahaso OTP, Raiffeisen, Intesa dhe Credins. Falas dhe i menjëhershëm." />
```

### Keywords target
- llogaritësi hipotekës shqipëri
- këst mujor hipoteka albania
- kalkulator hipoteke shqiperi
- blerje shtepie shqiperi kredi

---

## 5. Comparador de Bancos — /bankat

### Propósito
Tabla completa y actualizada de todos los bancos albaneses con sus condiciones hipotecarias. El usuario puede filtrar por moneda, plazo o tasa.

### Datos desde Supabase (tabla: bankat)
```
id | emri | norma_ALL | norma_EUR | afati_max | paradhenie_min | logo_url | url_zyrtare | updated_at
```

### Estructura visual
```
FILTROS
  Monedha: ALL | EUR
  Afati: 10v | 20v | 30v
  Rendito sipas: Normës më të ulët

TABLA COMPARATIVA
  Banka | Norma | Afati | Paradhënie | Monedha | [Shiko →]

DISCLAIMER
  "Të dhënat janë indikative. Kontakto bankën për kushte zyrtare."
```

### SEO — /bankat
```html
<title>Krahasim Bankash për Hipotekë në Shqipëri 2025 | kalkul.al</title>
<meta name="description" content="Krahaso normat e hipotekës të bankave shqiptare. OTP, Raiffeisen, Intesa, Credins dhe më shumë. I përditësuar." />
```

---

## 6. Comparador Internacional de Sueldos — /krahasim

### Propósito
El usuario ve cómo se compara el salario albanés con otros países. Responde la pregunta: "¿Vale la pena quedarme en Albania o emigrar?"

### Países incluidos
- 🇦🇱 Albania (base)
- 🇺🇸 Estados Unidos
- 🇮🇹 Italia
- 🇩🇪 Alemania
- 🇬🇷 Grecia
- 🇬🇧 Reino Unido
- 🇨🇭 Suiza

### Datos desde Supabase (tabla: krahasim_pagave)
```
id | vendi | kodi_flamur | paga_mesatare_eur | paga_min_eur | fusha | burimi | updated_at
```

### Estructura visual
```
SELECTOR DE PROFESIÓN
  [Mjek | Inxhinier | Mësues | IT | Jurist | Kontabilist]

TABLA DE COMPARACIÓN
  Vendi | Paga Mesatare | Paga Minimale | Diferenca vs Albania

BARRA VISUAL
  Albania  ████░░░░░░░░  €560/muaj
  Italia   ████████░░░░  €1,800/muaj
  Gjermani █████████░░░  €2,200/muaj
  SHBA     ████████████  €3,500/muaj

CONTEXTO
  "Çfarë mund të blesh me €560 në Tiranë vs €1,800 në Milano?"
  → Alimentos, alquiler, transporte comparados
```

### SEO — /krahasim
```html
<title>Krahasim Pagash: Shqipëri vs Evropë vs SHBA 2025 | kalkul.al</title>
<meta name="description" content="Krahaso pagat në Shqipëri me Italinë, Gjermaninë dhe SHBA-në. Shiko diferencën sipas profesionit." />
```

### Keywords target
- paga shqipëri vs itali
- krahasim pagash shqipëri evropë
- sa fiton mjeku në gjermani vs shqipëri
- emigrim shqipëri itali paga

---

## 7. Blog — /blog y /blog/[slug]

### Propósito
Contenido que genera tráfico orgánico. Artículos cortos, útiles, en albanés auténtico.

### Datos desde Supabase (tabla: blog_posts)
```
id | titulli | slug | permbajtja | kategoria | data_publikimit | autor | meta_description | foto_url
```

### Categorías
- Paga & Tatim (Salario e impuestos)
- Hipoteka & Prona (Hipoteca y propiedad)
- Tregu i Punës (Mercado laboral)
- Krahasime (Comparaciones)

### Primeros 6 artículos recomendados
1. "Profesionet më të paguara në Shqipëri 2025"
2. "Si të llogarisësh pagën neto hap pas hapi"
3. "Çfarë bankë të zgjedhësh për hipotekë në 2025"
4. "Sa duhet të fitosh për të blerë shtëpi në Tiranë"
5. "IT apo Mjekësi — çfarë paguan më shumë në Shqipëri"
6. "Puna remote në Shqipëri — tendencat e 2025"

### SEO por artículo
```html
<title>{titulli} | kalkul.al</title>
<meta name="description" content="{meta_description}" />
<meta property="og:title" content="{titulli}" />
<meta property="og:image" content="{foto_url}" />
```

---

## 8. Estructura de Supabase

### Tablas necesarias

#### bankat
```sql
CREATE TABLE bankat (
  id SERIAL PRIMARY KEY,
  emri VARCHAR(100) NOT NULL,
  norma_ALL DECIMAL(5,2),
  norma_EUR DECIMAL(5,2),
  afati_max INTEGER,
  paradhenie_min INTEGER,
  logo_url TEXT,
  url_zyrtare TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### krahasim_pagave
```sql
CREATE TABLE krahasim_pagave (
  id SERIAL PRIMARY KEY,
  vendi VARCHAR(100) NOT NULL,
  kodi_flamur VARCHAR(5),
  profesioni VARCHAR(100),
  paga_mesatare_eur DECIMAL(10,2),
  paga_min_eur DECIMAL(10,2),
  burimi TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### blog_posts
```sql
CREATE TABLE blog_posts (
  id SERIAL PRIMARY KEY,
  titulli TEXT NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  permbajtja TEXT,
  kategoria VARCHAR(100),
  meta_description TEXT,
  foto_url TEXT,
  autor VARCHAR(100),
  publikuar BOOLEAN DEFAULT false,
  data_publikimit TIMESTAMP DEFAULT NOW()
);
```

#### profesionistet (anunciantes)
```sql
CREATE TABLE profesionistet (
  id SERIAL PRIMARY KEY,
  emri VARCHAR(100) NOT NULL,
  profesioni VARCHAR(100),
  foto_url TEXT,
  telefon VARCHAR(50),
  email VARCHAR(100),
  faqja_web TEXT,
  pozicioni VARCHAR(50), -- 'paga' | 'hipoteka' | 'te_dyja'
  aktiv BOOLEAN DEFAULT true
);
```

---

## 9. SEO Global del Sitio

### Hreflang
```html
<link rel="alternate" hreflang="sq" href="https://kalkul.al/sq/" />
<link rel="alternate" hreflang="en" href="https://kalkul.al/en/" />
<link rel="alternate" hreflang="x-default" href="https://kalkul.al/" />
```

### Sitemap
Generar automáticamente con Astro:
```javascript
// astro.config.mjs
import sitemap from '@astrojs/sitemap'
export default defineConfig({
  site: 'https://kalkul.al',
  integrations: [sitemap()]
})
```

### Google Search Console
Registrar kalkul.al desde el día 1 y enviar el sitemap manualmente.

### Robots.txt
```
User-agent: *
Allow: /
Sitemap: https://kalkul.al/sitemap.xml
```

---

## 10. Stack Tecnológico

```
Frontend:   Astro 4 + Tailwind CSS
Backend:    Supabase (PostgreSQL)
Hosting:    Cloudflare Pages
Dominio:    kalkul.al (Cloudys)
Analytics:  Google Analytics 4 + Search Console
Imágenes:   undraw.co (ilustraciones gratis)
Iconos:     heroicons.com
```

---

## 11. Diseño Recomendado

### Estilo general
**Minimalista financiero** — limpio, confiable, profesional.
Referencia visual: similar a Wise.com o N26.com pero más simple.

### Paleta de colores
```
Principal:   #1B4FD8  (azul confianza — finanzas)
Secundario:  #0EA371  (verde positivo — resultado neto)
Negativo:    #E53E3E  (rojo — deducciones, impuestos)
Fondo:       #F8FAFC  (gris muy claro)
Texto:       #1A202C  (casi negro)
Bordes:      #E2E8F0  (gris suave)
```

### Tipografía
```
Títulos:  Inter Bold o Plus Jakarta Sans
Cuerpo:   Inter Regular
Números:  Inter Mono — importante para cifras financieras
```

### Componentes clave
- Inputs grandes y claros — el usuario escribe números, no puede haber confusión
- Resultado en tarjeta destacada con fondo verde suave
- Tablas con zebra striping (filas alternadas) para comparadores
- Barras de progreso para comparaciones visuales
- Mobile-first — la mayoría de albaneses accede desde móvil

### Lo que NO hacer
- No usar colores llamativos o gradientes agresivos
- No poner publicidad invasiva en la primera pantalla
- No usar fuentes decorativas — esto es una herramienta financiera, debe inspirar confianza
- No poner demasiado texto antes de la calculadora

---

## 12. Roadmap de Lanzamiento

### Semana 1
- [ ] Comprar kalkul.al en Cloudys
- [ ] Crear proyecto Astro base
- [ ] Configurar Supabase y crear tablas
- [ ] Insertar datos de bancos en Supabase
- [ ] Página /paga funcionando

### Semana 2
- [ ] Página /hipoteka funcionando
- [ ] Página /bankat con datos reales
- [ ] Página de inicio con comparador visible
- [ ] Deploy en Cloudflare Pages
- [ ] Conectar kalkul.al al dominio

### Semana 3
- [ ] Página /krahasim con 5 países
- [ ] Blog con 2 primeros artículos
- [ ] Tarjetas de profesionistët (abogada y contador)
- [ ] Google Search Console y Analytics
- [ ] Enviar sitemap a Google

### Mes 2-3
- [ ] 6 artículos publicados
- [ ] Versión en inglés /en/
- [ ] Vocabulario albanés por sección
- [ ] Botón de pronunciación de palabras clave

---

*kalkul.al — Mjetet financiare për shqiptarët*

---

## 13. Gráfico de Desigualdad Salarial — /paga (sección adicional)

### Propósito
Mostrar al albanés la realidad de su salario — por qué la media de €850 no refleja lo que gana la mayoría. Esta sección va debajo de la calculadora en /paga, no en una página separada.

### Por qué va en kalkul.al y no en balkantools.com
- Los albaneses quieren entender su propia realidad salarial
- Los extranjeros en balkantools.com buscan saber si Albania les conviene, no la distribución interna
- El contexto de desigualdad es útil para un albanés que usa la calculadora y ve que su salario está bajo la media

### Datos del gráfico
```
Fuente: Banco Mundial + INSTAT Albania

Gini Albania:     29.4 (2020) — Banco Mundial
Media salarial:   €850/mes (Q4 2024)
Mediana estimada: ~€420/mes
Bajo pobreza:     22% de la población

Distribución por deciles (estimación):
D1  €100-200   → 8% de trabajadores
D2  €200-280   → 13%
D3  €280-340   → 14%
D4  €340-400   → 13%
D5  €400-480   → 12%
D6  €480-580   → 11%
D7  €580-700   → 10%
D8  €700-900   → 8%
D9  €900-1400  → 6%
D10 €1400+     → 5%

Gini comparativo:
Albania:    29.4
BE media:   29.3
Italia:     32.5
Greqia:     34.4
SHBA:       39.8
Brazili:    53.4
```

### Tabla Supabase para datos de desigualdad
```sql
CREATE TABLE pabarazia_pagave (
  id SERIAL PRIMARY KEY,
  vendi VARCHAR(100) NOT NULL,
  kodi_flamur VARCHAR(5),
  gini DECIMAL(5,2),
  paga_mesatare_eur DECIMAL(10,2),
  paga_mediane_eur DECIMAL(10,2),
  burimi TEXT,
  viti INTEGER,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Titular de la sección (en 3 idiomas)
```
Albanés:  "Pse mesatarja gënjen — shpërndarja reale e pagave"
Español:  "Por qué la media miente — distribución real de salarios"
Inglés:   "Why the average lies — real salary distribution"
```

### Mensaje clave debajo del gráfico (en 3 idiomas)
```
Albanés:
"Nëse 9 persona fitojnë €300 dhe 1 person fiton €6,300,
mesatarja është €900 — por askush nuk fiton €900.
Paga mediane (~€420) tregon realitetin e shumicës."

Español:
"Si 9 personas ganan €300 y 1 persona gana €6,300,
la media es €900 — pero nadie gana €900.
La mediana (~€420) muestra la realidad de la mayoría."

Inglés:
"If 9 people earn €300 and 1 person earns €6,300,
the average is €900 — but nobody earns €900.
The median (~€420) shows the reality for most people."
```

### SEO adicional para esta sección
```
Keywords albanés:  pabarazia e pagave shqipëri, shpërndarja e të ardhurave
Keywords inglés:   albania salary inequality, albania gini coefficient
Keywords español:  desigualdad salarial albania
```

---

## 14. Estructura Multiidioma — 3 Idiomas

### Albanés como idioma principal
El albanés es el idioma raíz. Las URLs en albanés no tienen prefijo.
El inglés y español tienen prefijo de carpeta.

```
kalkul.al/              → Albanés (principal)
kalkul.al/en/           → Inglés
kalkul.al/es/           → Español

kalkul.al/paga          → Albanés
kalkul.al/en/salary     → Inglés
kalkul.al/es/salario    → Español

kalkul.al/hipoteka      → Albanés
kalkul.al/en/mortgage   → Inglés
kalkul.al/es/hipoteca   → Español

kalkul.al/bankat        → Albanés
kalkul.al/en/banks      → Inglés
kalkul.al/es/bancos     → Español

kalkul.al/krahasim      → Albanés
kalkul.al/en/compare    → Inglés
kalkul.al/es/comparar   → Español

kalkul.al/blog          → Albanés
kalkul.al/en/blog       → Inglés
kalkul.al/es/blog       → Español
```

### Configuración i18n en Astro
```javascript
// astro.config.mjs
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://kalkul.al',
  i18n: {
    defaultLocale: 'sq',
    locales: ['sq', 'en', 'es'],
    routing: {
      prefixDefaultLocale: false  // albanés sin prefijo
    }
  }
})
```

### Archivos de traducción
```
src/i18n/
├── sq.json   → Albanés (principal)
├── en.json   → Inglés
└── es.json   → Español
```

### Estructura de sq.json (albanés)
```json
{
  "nav": {
    "paga": "Paga",
    "hipoteka": "Hipoteka",
    "bankat": "Bankat",
    "krahasim": "Krahasim",
    "blog": "Blog"
  },
  "home": {
    "hero_title": "Llogarit pagën dhe hipotekën tënde",
    "hero_subtitle": "Mjetet financiare më të thjeshta për shqiptarët",
    "cta_paga": "Llogarit Pagën",
    "cta_hipoteka": "Llogarit Hipotekën"
  },
  "paga": {
    "title": "Llogaritësi i Pagës Neto",
    "input_bruto": "Paga bruto mujore (ALL)",
    "tipo_privat": "I punësuar privat",
    "tipo_publik": "I punësuar publik",
    "tipo_vete": "I vetëpunësuar",
    "btn_calcular": "Llogarit",
    "result_neto": "Paga neto",
    "inequality_title": "Pse mesatarja gënjen"
  },
  "hipoteka": {
    "title": "Llogaritësi i Hipotekës",
    "input_vlera": "Vlera e pronës (EUR)",
    "input_paradhenie": "Paradhënie (%)",
    "input_afati": "Afati (vite)",
    "btn_calcular": "Llogarit",
    "result_kest": "Kësti mujor"
  },
  "disclaimer": "Të dhënat janë indikative. Konsultohuni me bankën tuaj."
}
```

### Estructura de es.json (español — para el desarrollador)
```json
{
  "nav": {
    "paga": "Salario",
    "hipoteka": "Hipoteca",
    "bankat": "Bancos",
    "krahasim": "Comparar",
    "blog": "Blog"
  },
  "home": {
    "hero_title": "Calcula tu salario e hipoteca en Albania",
    "hero_subtitle": "Las herramientas financieras más simples para albaneses",
    "cta_paga": "Calcular Salario",
    "cta_hipoteka": "Calcular Hipoteca"
  },
  "paga": {
    "title": "Calculadora de Salario Neto",
    "input_bruto": "Salario bruto mensual (ALL)",
    "tipo_privat": "Empleado privado",
    "tipo_publik": "Empleado público",
    "tipo_vete": "Autónomo",
    "btn_calcular": "Calcular",
    "result_neto": "Salario neto",
    "inequality_title": "Por qué la media miente"
  },
  "hipoteca": {
    "title": "Calculadora de Hipoteca",
    "input_vlera": "Valor de la propiedad (EUR)",
    "input_paradhenie": "Entrada (%)",
    "input_afati": "Plazo (años)",
    "btn_calcular": "Calcular",
    "result_kest": "Cuota mensual"
  },
  "disclaimer": "Los datos son indicativos. Consulta con tu banco."
}
```

### Selector de idioma en el header
```
🇦🇱 Shqip  |  🇬🇧 English  |  🇪🇸 Español
```

El español sirve principalmente para que tú como desarrollador puedas:
- Entender el contenido mientras construyes
- Revisar traducciones antes de publicar
- Atraer hispanohablantes interesados en Albania (mercado secundario)

### Hreflang completo con español
```html
<link rel="alternate" hreflang="sq"       href="https://kalkul.al/paga" />
<link rel="alternate" hreflang="en"       href="https://kalkul.al/en/salary" />
<link rel="alternate" hreflang="es"       href="https://kalkul.al/es/salario" />
<link rel="alternate" hreflang="x-default" href="https://kalkul.al/paga" />
```

---

## 15. Tabla resumen — qué idioma ve quién

| Usuario | Idioma | URL | Por qué llega |
|---|---|---|---|
| Albanés local | Albanés (sq) | kalkul.al/paga | Busca en Google.al |
| Albanés en Italia | Inglés o albanés | kalkul.al/en/salary | Busca en Google.it |
| Extranjero interesado | Inglés | kalkul.al/en/ | Busca "albania salary calculator" |
| Hispanohablante | Español | kalkul.al/es/ | Busca "calculadora salario albania" |
| Tú (desarrollador) | Español | kalkul.al/es/ | Para revisar y entender el contenido |

---

*kalkul.al — Mjetet financiare për shqiptarët · Financial tools for Albanians · Herramientas financieras para albaneses*
