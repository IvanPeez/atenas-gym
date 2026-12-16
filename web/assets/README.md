# Assets de Atenas Gym

Originales entregados por el gimnasio. La web no los sirve directamente: usa las versiones optimizadas de `public/media/`.

## fotos/
| Archivo | Qué muestra | Dónde se usa |
| --- | --- | --- |
| tabata-andrea-1.webp | Profesora Andrea en sentadilla, clase de tabata | Comunidad (grilla) |
| tabata-andrea-2.webp | Clase de tabata con step | Fondo de Horarios y grilla de Comunidad |
| tabata-andrea-3.webp | Socio haciendo zancada | Comunidad (grilla) |
| tabata-andrea-4.webp | Andrea corrigiendo a una alumna | Comunidad (grilla) |
| sala-maquinas.webp | Sala de máquinas con socios entrenando | Fondo de Ventajas |
| fachada-letrero.webp | Letrero ATENAS GYM en la fachada | Fondo del footer |
| mancuerna.jpg | Mano tomando una mancuerna | Comunidad (grilla) |

## video/
| Archivo | Qué muestra | Dónde se usa |
| --- | --- | --- |
| recorrido-sede.mp4 | Recorrido en dron y por dentro de la sede (60 s) | Sección Sede (completo, con audio) y fondo del hero (fragmento de 32 s, sin audio) |

## Versiones web (public/media/)
- `video/sede-loop.mp4`: 0:19–0:51 del recorrido, 960 px, sin audio, para el fondo del hero.
- `video/recorrido-sede.mp4`: recorrido completo, 960 px, con audio.
- `video/*-poster.jpg`: cuadros fijos que se muestran mientras carga el video.
- `fotos/*.webp`: fotos a máximo 1440 px.

Para regenerarlas después de cambiar un original, usa ffmpeg con los mismos ajustes (ver historial del proyecto) o pídeselo a Claude.
