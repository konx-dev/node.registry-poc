# Registry (Proof of Concept)

Node.js application to provide a endpoint for the module registry.

## Node

`npm run start`

## Docker

Build image:
`docker build -t registry-poc .`

Container (default, with detached flag):
`docker run -d --name registry-poc -p 3010:3010 registry-poc`

## Endpoints

`/api/v1/registry/rspack`

`/api/v1/registry/vite`