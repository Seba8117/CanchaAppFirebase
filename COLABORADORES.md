# 🚀 Guía Rápida para Colaboradores

## ⚡ Configuración Inicial (Solo la primera vez)

```bash
# 1. Clonar el proyecto
git clone [URL_DEL_REPOSITORIO]
cd "CanchApp Mobile"

# 2. Instalar dependencias
npm install

# 3. Verificar que todo funciona
npm run dev
```

## 💻 Desarrollo Diario

### Para trabajar solo en la interfaz web:
```bash
npm run dev
# Abrir http://localhost:5173 en el navegador
```

### Para probar en Android:
```bash
# Opción 1: Comando todo-en-uno
npm run android:dev

# Opción 2: Paso a paso
npm run build
npm run cap:sync
npm run cap:open
```

## 📱 Configurar Android Studio (Solo la primera vez)

1. **Descargar Android Studio**: https://developer.android.com/studio
2. **Instalar completamente** (incluir Android SDK)
3. **Abrir el proyecto**:
   - File > Open
   - Seleccionar la carpeta `android/` del proyecto
   - Esperar que Gradle sincronice
4. **Configurar emulador**:
   - Tools > AVD Manager
   - Create Virtual Device
   - Elegir Pixel 4 o similar
   - Descargar API 30+ si es necesario

## 🔧 Comandos Útiles

```bash
# Desarrollo web
npm run dev              # Servidor de desarrollo
npm run build           # Compilar para producción

# Android
npm run cap:sync        # Sincronizar cambios con Android
npm run cap:open        # Abrir Android Studio
npm run cap:run         # Ejecutar en dispositivo/emulador
npm run android:build   # Build + sync en un comando
npm run android:dev     # Build + sync + abrir Android Studio
```

## 🐛 Problemas Comunes

### "Capacitor not found"
```bash
npm install @capacitor/cli @capacitor/core @capacitor/android
```

### "Android SDK not found"
- Reinstalar Android Studio completamente
- Asegurarse de instalar Android SDK durante la instalación

### Los cambios no aparecen en Android
```bash
npm run build
npm run cap:sync
# Luego ejecutar desde Android Studio
```

### Error de Gradle
- Verificar conexión a internet
- En Android Studio: File > Sync Project with Gradle Files

## 📞 Contacto

Si tienes problemas, contacta a [NOMBRE_DEL_LEAD_DEVELOPER] o crea un issue en el repositorio.

## 🎯 Flujo de Trabajo Recomendado

1. **Hacer cambios** en `src/`
2. **Probar en navegador**: `npm run dev`
3. **Probar en Android**: `npm run android:dev`
4. **Commit y push** cuando esté listo
5. **Crear Pull Request**

¡Listo para desarrollar! 🎉