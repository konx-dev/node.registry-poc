FROM gcr.io/distroless/nodejs24-debian13

WORKDIR /app

COPY server.js ./
COPY data/ ./data/

# Variables
ENV SERVER_PORT=3010

EXPOSE 3010

CMD ["server.js"]