# TSCousin

TypeScript paths and extensions rewriter

```bash
npm install -D @hazae41/tscousin
```

[**📦 NPM**](https://www.npmjs.com/package/@hazae41/tscousin)

## Features

### Current features
- Uses your tsconfig.json
- No external dependency
- Clean and minimalist
- Works on Deno too

### Non features
- CommonJS support

## Usage

TSC will transpile `./src` into `./out` and then TSCousin will rewrite `@/*` paths and rewrite `.(m)ts(x)` imports into `.(m)js(x)` or `.d.(m)ts(x)` imports

```bash
tsc && tscousin
```

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "paths": {
      "@/*": ["./src/*"]
    } ,
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "outDir": "./out",
    "declaration": true,
    "noCheck": true,
    "strict": true
  },
  "include": [
    "./src/**/*"
  ],
  "exclude": []
}
```