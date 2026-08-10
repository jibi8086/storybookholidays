# Build local frontend image for Render (no GitHub required)
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

COPY public ./public
COPY scripts ./scripts
COPY src ./src

ENV NODE_ENV=production
ENV REACT_APP_API_BASE_URL=https://api.storybookholidays.com
ENV SKIP_REACT_SNAP=true
ENV CI=true
ENV GENERATE_SOURCEMAP=false

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 10000
ENV PORT=10000

CMD ["nginx", "-g", "daemon off;"]
