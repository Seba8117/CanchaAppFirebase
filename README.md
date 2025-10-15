
# CanchApp Mobile

Una aplicación móvil para la gestión de canchas deportivas, desarrollada con React y empaquetada con Capacitor para Android.

Diseño original disponible en: https://www.figma.com/design/dlIlfJdzdFSY4S409siP73/CanchApp-Mobile

## 📋 Requisitos Previos

### Para Desarrollo Web
- **Node.js** (versión 16 o superior)
- **npm** o **yarn**

### Para Desarrollo Android
- **Android Studio** (versión más reciente)
- **Java Development Kit (JDK)** 11 o superior
- **Android SDK** (se instala con Android Studio)

## 🚀 Configuración Inicial

### 1. Clonar e Instalar Dependencias
```bash
# Clonar el repositorio
git clone [URL_DEL_REPOSITORIO]
cd "CanchApp Mobile"

# Instalar dependencias
npm install
```

### 2. Desarrollo Web (Navegador)
```bash
# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:5173
```

### 3. Desarrollo Android

#### Primera vez - Configuración
```bash
# 1. Construir la aplicación web
npm run build

# 2. Sincronizar con el proyecto Android
npx cap sync android

# 3. Abrir en Android Studio
npx cap open android
```

#### Flujo de trabajo diario
```bash
# 1. Hacer cambios en el código React (src/)
# 2. Reconstruir la aplicación
npm run build

# 3. Sincronizar cambios con Android
npx cap sync android

# 4. Ejecutar en Android Studio o usar:
npx cap run android
```

## 📁 Estructura del Proyecto

```
CanchApp Mobile/
├── src/                    # Código fuente React
│   ├── components/         # Componentes de la aplicación
│   ├── assets/            # Imágenes y recursos
│   └── styles/            # Estilos CSS
├── build/                 # Aplicación web compilada
├── android/               # Proyecto nativo Android
├── capacitor.config.json  # Configuración de Capacitor
└── package.json          # Dependencias y scripts
```

## 🛠️ Scripts Disponibles

```bash
# Desarrollo web
npm run dev          # Servidor de desarrollo con hot reload
npm run build        # Compilar para producción

# Capacitor/Android
npm run cap:sync     # Sincronizar web assets con Android
npm run cap:open     # Abrir proyecto Android en Android Studio
npm run cap:run      # Ejecutar en dispositivo/emulador Android
```

## 🔧 Configuración de Android Studio

### Primera apertura:
1. Abrir Android Studio
2. Seleccionar "Open an existing project"
3. Navegar a la carpeta `android/` dentro del proyecto
4. Esperar a que Gradle sincronice
5. Conectar un dispositivo Android o crear un emulador
6. Hacer clic en "Run" (▶️)

### Configuración del emulador:
1. En Android Studio: Tools > AVD Manager
2. Create Virtual Device
3. Seleccionar un dispositivo (ej: Pixel 4)
4. Descargar una imagen del sistema (API 30+)
5. Finalizar configuración

## 📱 Instalación en Dispositivo Físico

### Habilitar modo desarrollador:
1. Ir a Configuración > Acerca del teléfono
2. Tocar "Número de compilación" 7 veces
3. Volver a Configuración > Opciones de desarrollador
4. Activar "Depuración USB"
5. Conectar el dispositivo por USB

## 🔄 Flujo de Trabajo para Colaboradores

### Configuración inicial (solo una vez):
```bash
git clone [URL_DEL_REPOSITORIO]
cd "CanchApp Mobile"
npm install
```

### Desarrollo diario:
```bash
# 1. Actualizar código
git pull

# 2. Instalar nuevas dependencias (si las hay)
npm install

# 3. Para desarrollo web:
npm run dev

# 4. Para probar en Android:
npm run build
npx cap sync android
npx cap open android
```

## 🐛 Solución de Problemas Comunes

### Error: "Capacitor not found"
```bash
npm install @capacitor/cli @capacitor/core @capacitor/android
```

### Error: "Android SDK not found"
- Instalar Android Studio completamente
- Configurar variables de entorno ANDROID_HOME

### Error: "Gradle sync failed"
- Verificar conexión a internet
- En Android Studio: File > Sync Project with Gradle Files

### La app no refleja cambios
```bash
npm run build
npx cap sync android
# Luego ejecutar desde Android Studio
```

## 📚 Recursos Adicionales

- [Documentación de Capacitor](https://capacitorjs.com/docs)
- [Guía de Android Studio](https://developer.android.com/studio/intro)
- [React + Vite](https://vitejs.dev/guide/)

## 🤝 Contribución

1. Crear una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Hacer cambios y commits: `git commit -m "Agregar nueva funcionalidad"`
3. Push a la rama: `git push origin feature/nueva-funcionalidad`
4. Crear Pull Request

## 📄 Licencia

[Especificar licencia del proyecto]
  # CanchaAppMovile
