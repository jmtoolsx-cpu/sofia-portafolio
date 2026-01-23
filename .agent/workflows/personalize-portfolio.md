---
description: Personalizar portafolio para un nuevo propietario (cambiar textos, colores, imágenes y metadatos)
---

# Workflow: Personalizar Portafolio

Este workflow replica el proceso completo para adaptar este portafolio a una nueva persona.

## Datos Requeridos del Usuario

Antes de comenzar, solicita al usuario los siguientes datos:
- **Nombre completo**
- **Rol profesional** (ej: "Asesor Comercial", "Desarrollador Web")
- **Teléfono WhatsApp** (con código de país, ej: +57 300 123 4567)
- **Email**
- **Ciudad y País**
- **Foto de perfil** (el usuario debe subir una imagen)
- **Experiencia laboral** (lista de trabajos con empresa, cargo, fechas y descripción)
- **Educación** (institución, carrera, semestre o título)
- **Habilidades técnicas** (lista de herramientas/software que domina)
- **Lema o frase personal** (opcional)
- **Paleta de colores preferida** (ej: "Azul corporativo", "Verde natural", "Morado moderno")

---

## Fase 1: Actualización de Contenido Personal

### 1.1 Editar `lib/translations.ts`

Actualizar TODAS las siguientes secciones en español (`es`) e inglés (`en`):

```typescript
// hero.role
role: {
    commercial: '[ROL DEL USUARIO]',
    and: '',  // Dejar vacío si es un solo rol
    developer: '',  // Dejar vacío si es un solo rol
},
motto: '"[LEMA DEL USUARIO]"',

// experience.items - Reemplazar con la experiencia del usuario
items: [
    {
        role: '[CARGO]',
        company: '[EMPRESA]',
        highlight: '[FECHAS]',
        description: '[DESCRIPCIÓN]',
    },
    // ... más experiencias
],

// projects.items - Actualizar educación y habilidades
items: [
    {
        name: '[TÍTULO ACADÉMICO O CARRERA]',
        description: '[INSTITUCIÓN - DETALLES]',
        status: 'Educación',
        tech: ['[COMPETENCIA 1]', '[COMPETENCIA 2]'],
        highlights: ['[DESTACADO 1]', '[DESTACADO 2]'],
    },
    {
        name: 'Habilidades Técnicas',
        description: '[DESCRIPCIÓN DE HABILIDADES]',
        status: 'Skills',
        tech: ['[HERRAMIENTA 1]', '[HERRAMIENTA 2]'],
        highlights: ['[DESTACADO 1]', '[DESTACADO 2]'],
    },
],

// contact - Actualizar footer
by: 'por [NOMBRE DEL USUARIO]',
```

### 1.2 Editar `app/layout.tsx`

Actualizar metadatos:
- `title`: '[NOMBRE] | [ROL]'
- `description`: Descripción profesional del usuario
- `keywords`: Palabras clave relevantes al perfil
- `authors`: Nombre del usuario
- `creator`: Nombre del usuario
- `openGraph.title` y `openGraph.description`: Mismos valores

### 1.3 Editar `components/navbar.tsx`

Buscar y reemplazar el nombre en el logo:
```tsx
<span className="font-bold text-xl sm:text-2xl gradient-text">[NOMBRE DEL USUARIO]</span>
```

### 1.4 Editar `components/contact.tsx`

Actualizar enlaces de contacto:
- WhatsApp: `href="https://wa.me/[NUMERO_SIN_ESPACIOS]"`
- Email: `href="mailto:[EMAIL]"`

### 1.5 Actualizar Imagen de Perfil

// turbo
```bash
cp "[RUTA_IMAGEN_SUBIDA]" public/profile.png
```

---

## Fase 2: Cambio de Paleta de Colores

### 2.1 Editar `app/globals.css`

Modificar las variables CSS en `:root` (modo claro) y `.dark` (modo oscuro).

**Paletas Sugeridas:**

#### Opción A: Azul Corporativo (Actual)
```css
:root {
  --primary: #1e3a8a;
  --secondary: #475569;
  --tertiary: #b45309;
}
.dark {
  --primary: #3b82f6;
  --secondary: #94a3b8;
  --tertiary: #fbbf24;
}
```

#### Opción B: Verde Natural
```css
:root {
  --primary: #166534;
  --secondary: #4b5563;
  --tertiary: #ca8a04;
}
.dark {
  --primary: #22c55e;
  --secondary: #9ca3af;
  --tertiary: #facc15;
}
```

#### Opción C: Púrpura Moderno
```css
:root {
  --primary: #7c3aed;
  --secondary: #6b7280;
  --tertiary: #ea580c;
}
.dark {
  --primary: #a78bfa;
  --secondary: #d1d5db;
  --tertiary: #fb923c;
}
```

### 2.2 Verificar Contraste

Asegurarse de que `--muted-foreground` sea lo suficientemente oscuro en modo claro:
```css
:root {
  --muted-foreground: #334155; /* Slate 700 - Alta legibilidad */
}
```

---

## Fase 3: Limpieza Final

### 3.1 Actualizar `package.json`

Cambiar el nombre del proyecto:
```json
"name": "portfolio-[nombre-usuario]",
```

### 3.2 Actualizar `README.md`

Reescribir con información del nuevo propietario.

### 3.3 Actualizar SEO (`app/sitemap.ts` y `app/robots.ts`)

Cambiar la URL base si aplica.

---

## Fase 4: Verificación

// turbo
```bash
npm run dev
```

Verificar en http://localhost:3000:
1. [ ] Nombre correcto en Navbar y Footer
2. [ ] Rol profesional visible en Hero
3. [ ] Experiencia laboral completa
4. [ ] Educación y Habilidades actualizadas
5. [ ] Foto de perfil cargada
6. [ ] Links de WhatsApp y Email funcionan
7. [ ] Switch de tema funciona (Sol/Luna)
8. [ ] Modo Claro legible (contraste correcto)
9. [ ] Modo Oscuro elegante
10. [ ] Colores reflejan la paleta elegida
