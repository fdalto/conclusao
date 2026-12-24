FROM node:24-alpine
WORKDIR /app
RUN mkdir logs && chown node:node logs
COPY server.mjs .
ENV IN_CONTAINER=1
USER node
CMD ["node","server.mjs"]
