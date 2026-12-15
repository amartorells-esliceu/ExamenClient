# Races de gossos

SPA en JavaScript i Vite per consultar races i imatges de [The Dog API](https://docs.thedogapi.com/docs/intro).

L'aplicació permet cercar races, ordenar-les de la A a la Z o a l'inrevés, triar quantes es mostren per pàgina i navegar entre pàgines.

## Configuració

Instal·la les dependències:

```bash
npm install
```

Crea un fitxer `.env` a l'arrel del projecte amb la teva clau:

```env
VITE_API_KEY=la_teva_clau
```

## Desenvolupament

```bash
npm run dev
```

Obre l'adreça que indiqui Vite, normalment http://localhost:5173.

Per generar una versió de producció:

```bash
npm run build
```

## API i clau

La llista es consulta a `/v1/breeds`; la cerca utilitza `/v1/breeds/search`. La clau s'envia amb la capçalera `x-api-key`.

Les variables amb prefix `VITE_` s'inclouen al JavaScript que rep el navegador. La clau, per tant, no és secreta: no reutilitzis una clau sensible ni publiquis el fitxer `.env`. Per a producció, fes les peticions a l'API des d'un servidor intermediari.

## Docker

Amb Docker Compose:

```bash
docker compose up
```

Per activar la sincronització de canvis:

```bash
docker compose watch
```
