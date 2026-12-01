# Landing page: SOC gestionado, versión Wind Telecom (borrador interno)

Borrador de una landing page para promocionar a clientes el servicio de SOC
gestionado (SOCaaS) de Wind Telecom. El contenido sale del borrador v0.1 de las
políticas del SOC (POL-SOC-01, 09, 11, 12 y 13 y el Anexo A).

> **Borrador interno.** Lleva el nombre y la paleta de Wind Telecom, así que no
> debe publicarse ni compartirse con clientes sin aprobación de Mercadeo, Legal
> y Comercial. El formulario no envía ni guarda datos. La página tiene
> `noindex` para que los buscadores no la indexen mientras sea borrador.

## Archivos

```
index.html        Contenido y estructura
css/landing.css   Estilos; la paleta y las fuentes están en :root
js/landing.js     Menú móvil, sección activa, animaciones y formulario de borrador
bundle.py         Genera wind-soc-landing.html (un solo archivo)
```

## Uso

- Abrir `index.html` con doble clic, o
- ejecutar `python3 bundle.py` y abrir `wind-soc-landing.html`.

## Marca

- **Logo:** se enlaza desde `wind.com.do` (versión blanca, para fondo oscuro). Si
  no carga, la página muestra "WIND TELECOM" en texto. Para producción, bajar el
  archivo oficial a una carpeta `assets/` y cambiar el `src` en el encabezado y
  en el pie de `index.html`.
- **Colores:** azules y marino tomados de wind.com.do, como variables en `:root`
  de `css/landing.css` (`--accent`, `--ink`, etc.). Mercadeo debe confirmarlos
  contra la guía de marca vigente.
- **Tipografía:** Sora (títulos) e Inter (texto) desde Google Fonts, como
  sustitutas. Si la guía de marca define otra, se cambia en `:root`.
- **Eslogan:** no se usa ninguno; lo define Mercadeo.

## Antes de publicar (pendiente de validar)

| Qué | Dónde está en la página | Quién valida |
|---|---|---|
| Guía de marca final (logo, colores, tipografía, tono) | `:root` en `css/landing.css`; encabezado y pie de `index.html` | Mercadeo |
| Nombre comercial del servicio, alcance, horario y exclusiones de cada paquete | Sección "Servicios" | Comercial |
| Precios y paquetes | Pregunta "¿Cuánto cuesta?" (hoy dice que no hay precios) | Comercial |
| Tiempos de la tabla de severidad | Sección "Niveles de servicio" (son objetivos del borrador, Anexo A) | Líder SOC, Legal |
| Cobertura 24x7x365 (hoy descrita como plan por fases) | Panel "Qué recibes en cada caso" | Líder SOC |
| Menciones a estándares y reglamentos (alineación, no certificación) | "Diseñado en alineación con" | Cumplimiento |
| Cláusulas para entidades supervisadas | Tarjeta "Entidades reguladas" y FAQ | Legal, Comercial |
| Conexión real del formulario (CRM o correo) y aviso de privacidad | `js/landing.js`, bloque "Formulario de borrador" | TI, Mercadeo, Legal |
| Quitar la barra amarilla de borrador, el `noindex` y los avisos de borrador | Barra superior, `<meta name="robots">` y pie | Mercadeo |

No incluye testimonios, logos de clientes, cifras de desempeño ni
certificaciones, porque no hay evidencia verificable para sostenerlos.
