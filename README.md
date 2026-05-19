# 🚀 Next.js SSG, ISR & CSR - Pokémon & Rick and Morty

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)

Este proyecto es una aplicación moderna desarrollada con el **Next.js App Router**, diseñada para demostrar el uso de diferentes estrategias de renderizado (**SSG, ISR, CSR**) y el manejo de **rutas dinámicas**. Desarrollado como parte del laboratorio de **Desarrollo de Aplicaciones Web Avanzado**.

---

## 🌟 Características Principales

### 🔴 Módulo Pokédex
- **Rutas Dinámicas**: `/pokemon/[name]` generadas estáticamente.
- **ISR (Incremental Static Regeneration)**: Revalidación de datos cada 24 horas.
- **Manejo de Errores**: Páginas personalizadas de `error.tsx` y `not-found.tsx`.
- **Metadata Dinámica**: SEO optimizado para cada Pokémon.

### 🟢 Módulo Rick and Morty
- **Búsqueda CSR (Client-Side Rendering)**: Filtrado en tiempo real por nombre, estado, género y tipo.
- **SSG (Static Site Generation)**: Generación de perfiles de personajes durante el build.
- **ISR**: Revalidación de datos cada 10 días.
- **Optimización de Imágenes**: Uso de `next/image` con patrones remotos configurados.

---

## 🛠️ Tecnologías Utilizadas

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Iconos**: [React Icons](https://react-icons.github.io/react-icons/)
- **APIs**:
  - [PokeAPI](https://pokeapi.co/)
  - [Rick and Morty API](https://rickandmortyapi.com/)

---

## 🚀 Comenzando

### Requisitos Previos

- **Node.js**: v18.18 o superior
- **npm**: v9 o superior

### Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/RonaldoMeza/next-ssg-isr-app.git
   cd next-ssg-isr-app
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   Visita [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Estructura del Proyecto

```text
src/
├── app/
│   ├── pokemon/           # Módulo Pokédex
│   │   ├── [name]/        # Detalle dinámico (SSG/ISR)
│   │   ├── error.tsx      # Manejo de errores
│   │   └── page.tsx       # Lista de Pokémon
│   ├── rick-and-morty/    # Módulo Rick and Morty
│   │   ├── [id]/          # Detalle dinámico (SSG/ISR)
│   │   ├── components/    # Componentes cliente (CSR)
│   │   └── page.tsx       # Lista y búsqueda
│   ├── layout.tsx         # Layout global
│   └── page.tsx           # Landing page
├── types/                 # Definiciones de TypeScript
└── next.config.ts         # Configuración de imágenes
```

---

## 🎯 Estrategias de Renderizado

| Estrategia | Implementación | Revalidación |
| :--- | :--- | :--- |
| **SSG** | `generateStaticParams` en detalles | Tiempo de Build |
| **ISR** | `fetch(url, { next: { revalidate: X } })` | 24h (Poke) / 10d (R&M) |
| **CSR** | Búsqueda y filtros en Rick and Morty | Tiempo Real (Cliente) |

---

## 📦 Producción y Despliegue

### Build Local
```bash
npm run build
npm start
```

### Despliegue en Vercel
Este proyecto está optimizado para ser desplegado en **Vercel**:
1. Conecta tu repositorio de GitHub a Vercel.
2. Vercel detectará automáticamente la configuración de Next.js.
3. Haz clic en **Deploy**.

---

## 👤 Autor

Desarrollado con ❤️ por:
- **Ronaldo Meza Pastrana**

---

## 📄 Licencia
Este proyecto es de uso académico para el laboratorio de Desarrollo de Aplicaciones Web Avanzado.