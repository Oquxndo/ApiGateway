# Imagen base ligera
FROM node:18-alpine

# Crear directorio de trabajo
WORKDIR /usr/src/app

# Copiar solo los archivos de dependencias primero
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el resto del código
COPY . .

# Exponer el puerto del servicio
EXPOSE 3002

# Comando de inicio
CMD ["node", "index.js"]
