# Relatos de Papel: Actividad 1

Librería online en React + TypeScript, solo front-end. Los 500 libros de prueba ya están en `src/data/books.ts`.
**Entrega: viernes 18, 17:59.**

Todo sale del **enunciado de la actividad** y de lo que dijo el profesor en clase. Lo marcado con *(extra)* no es obligatorio: es una mejora recomendada.

---

## 🛒 Erick: carrito y pago

**Qué tiene que funcionar:**
- [ ] Se puede **añadir** un libro al carrito (el botón lo pone Jesús en la vista de libro).
- [ ] Se puede **quitar** un libro del carrito.
- [ ] El carrito muestra los libros, la cantidad y el **total en €** *(extra)*.
- [ ] El carrito **solo aparece** en la página principal (`/libros`) y en la vista de libro (`/libros/:id`).
- [ ] Un invitado **puede llenar el carrito** sin iniciar sesión.
- [ ] Desde el carrito se va a **Pago** (`/checkout`), que pide iniciar sesión.
- [ ] En Pago se ve el resumen del pedido y un botón **«Pagar»**.
- [ ] Al pagar, **en este orden**: alerta «Pedido realizado» → el carrito se vacía → vuelve a `/libros`.
- [ ] **Hooks:** `useState` y `useContext` en el carrito, y un `useEffect` que guarde el carrito en `localStorage` para que no se pierda al recargar.

**Archivos:** `context/CartContext.tsx`, `components/CartPanel.tsx`, `components/CartItem.tsx`, `pages/CheckoutPage.tsx`, `types/Cart.ts`

---

## 👤 Edwin: login y perfil

**Qué tiene que funcionar:**
- [ ] Hay 2 o 3 **usuarios de prueba** con email y contraseña (**no hay registro**).
- [ ] La página de **Login** tiene un formulario de email y contraseña.
- [ ] Si los datos son correctos → va al **Perfil**. Si no → mensaje de error *(extra)*.
- [ ] Se puede **cerrar sesión** (el botón lo pone Yesid en la cabecera).
- [ ] **Pago** y **Perfil** están protegidos: sin sesión, te mandan al Login.
- [ ] El **Perfil** muestra los datos del usuario (nombre y email).
- [ ] El Perfil muestra sus **últimos 5 pedidos** (fecha, libros y total). Pueden ser inventados.
- [ ] **Hooks:** `useState` (usuario y formulario) y `useContext` (sesión).

**Archivos:** `context/AuthContext.tsx`, `components/ProtectedRoute.tsx`, `components/OrderList.tsx`, `pages/LoginPage.tsx`, `pages/ProfilePage.tsx`, `data/users.ts`, `data/orders.ts`, `types/User.ts`

---

## 📚 Jesús: catálogo

**Qué tiene que funcionar:**
- [ ] La página principal (`/libros`) muestra **todos los libros** en tarjetas.
- [ ] Cada tarjeta muestra la **portada, el título, el autor y el precio** *(extra: qué datos mostrar es libre)*.
- [ ] Hay un **buscador arriba** que filtra **solo por título** mientras escribes.
- [ ] El filtrado se hace con un **custom hook propio** (obligatorio y que sea original).
- [ ] Al hacer clic en un libro se abre su **vista de detalle** (`/libros/:id`).
- [ ] El detalle muestra toda la información: sinopsis, autor, categoría, precio, páginas y reseñas.
- [ ] El detalle tiene el botón **«Añadir al carrito»**. **Es el único sitio** donde se añade.
- [ ] Si el libro no tiene stock, muestra **«Agotado»** y no deja añadirlo *(extra)*.
- [ ] **Hooks:** el custom hook usa `useState` y `useEffect` (por ejemplo, filtra con un pequeño retardo mientras escribes), y el detalle usa `useParams`.

**Archivos:** `hooks/useBookSearch.ts`, `components/SearchBar.tsx`, `components/BookList.tsx`, `components/BookCard.tsx`, `pages/HomePage.tsx`, `pages/BookDetailPage.tsx`

---

## 🎨 Yesid: aspecto y publicación

**Qué tiene que funcionar:**
- [ ] Todas las páginas tienen la misma **cabecera** arriba y el mismo **pie** abajo *(extra)*.
- [ ] La cabecera tiene el **logo**, los enlaces (Libros, Perfil) y el botón **Iniciar sesión** o **Cerrar sesión**, según haya sesión o no *(extra, pero hace falta un sitio para cerrar sesión)*.
- [ ] La **portada de bienvenida** (`/`) es tipo publicidad («la librería online más bonita…») con un botón **«Ver libros»**.
- [ ] Hay unos **colores, fuentes y estilos comunes** (botones, tarjetas) que usamos todos. Se hacen con IA.
- [ ] Se ve bien en **móvil y en ordenador**.
- [ ] La web está **publicada en Vercel**, con su enlace funcionando.

**Archivos:** `components/Layout.tsx`, `components/Header.tsx`, `components/Footer.tsx`, `pages/LandingPage.tsx`, `index.css`

---

## 🔗 Nombres comunes (usadlos tal cual)

```ts
const { items, addToCart, removeFromCart, clearCart, total } = useCart() // lo hace Erick
const { user, login, logout } = useAuth()                                // lo hace Edwin
```

- Jesús usa `addToCart(book)` en el detalle del libro.
- Erick y Yesid usan `user`. Si es `null`, no hay sesión.
- Yesid usa `logout()` en la cabecera.

**Rutas:** `/` · `/login` · `/libros` · `/libros/:id` · `/checkout` 🔒 · `/perfil` 🔒

## 📋 Reglas
- **Una rama por persona** (`feature/carrito`…). Al terminar, Pull Request y **aviso en el grupo**.
- **Cuando alguien junte algo en `main`, avisa**, y los demás hacen `git pull` y luego `git merge main` en su rama.
- **IA solo para los estilos.** Cada uso se apunta en `docs/tu-nombre/IA.md` (prompt, qué falló, líneas, tiempo y captura), junto con las pruebas que hagas.
- Componentes con función flecha y `export default`. Las páginas acaban en `Page`.

## 📦 Entrega (lo pide el enunciado)
- [ ] **Registrar el grupo** en la sección «Equipos» de la actividad en el aula. **Si no, no se evalúa.**
- [ ] Rellenar la **tabla de integrantes** del enunciado. **2 portavoces entregan** (los demás, opcional).
- [ ] Un solo archivo **.7z** (no ZIP ni RAR) con:
  - el **código sin `node_modules`** (menos de 50 MB),
  - un **TXT con el enlace de Vercel**,
  - el **vídeo MP4** (máx. 20 min). Si no cabe, enlace **público** de OneDrive en el TXT.

## 📅 Plazos
- **Miércoles:** cada parte funcionando.
- **Jueves:** estilos, Vercel y cada uno graba 4-5 min de su parte. El enunciado pide que en el vídeo se **listen y expliquen todos los componentes**, **todos los hooks usados y en qué componente** (y por qué el custom hook aporta valor), las **vistas destacando los estilos CSS**, el **despliegue** y el **uso de la IA** con sus cifras.
- **Viernes:** juntar el vídeo y entregar.
