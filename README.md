````md
# init-napi

Create a minimal Node-API native addon in C.

## Usage

```bash
npx init-napi myaddon
````

Then:

```bash
cd myaddon
npm install
npm run dev
```

## What it creates

```txt
myaddon/
  binding.gyp
  index.js
  lib.c
  package.json
```

## Generated scripts

```bash
npm run build  # rebuild native addon
npm run dev    # build and run index.js
```

## Default name

```bash
npx init-napi
```

Creates:

```txt
mynapi/
```

## Requirements

* Node.js
* npm
* Python
* C compiler / build tools

```
```
