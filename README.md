# 🏛️ Sistema de Verificación de Empleados - Valle de Chalco Solidaridad

Sistema de QR dinámico para verificar la autenticidad de empleados municipales en tiempo real.

## ✨ Características

- ✅ **QR Dinámicos** - Los códigos QR se actualizan automáticamente sin reimprimir
- ✅ **Panel de Administración** - Gestiona estados de empleados en tiempo real
- ✅ **Verificación Pública** - Los ciudadanos pueden escanear y verificar empleados
- ✅ **Base de Datos en la Nube** - Supabase (gratis)
- ✅ **100% Gratuito** - Sin costos de hosting ni base de datos

## 🚀 Despliegue Rápido en Vercel

### Opción 1: Despliegue Directo (Recomendado)

1. **Sube este proyecto a tu GitHub:**
   - Crea un nuevo repositorio en https://github.com/new
   - Nombre: `verificacion-empleados-qr`
   - Arrastra todos los archivos de esta carpeta al repositorio

2. **Conecta con Vercel:**
   - Ve a https://vercel.com
   - Click en "Import Project"
   - Selecciona tu repositorio de GitHub
   - Click en "Deploy"
   - ¡Listo! En 2 minutos tendrás las URLs públicas

### Opción 2: Despliegue con CLI (Avanzado)

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel
```

## 📱 URLs del Sistema

Una vez desplegado, tendrás 3 URLs:

- **Inicio:** `https://tu-proyecto.vercel.app/`
- **Verificación Pública:** `https://tu-proyecto.vercel.app/verificar`
- **Panel Admin:** `https://tu-proyecto.vercel.app/admin`

## 🔐 Base de Datos

El sistema está conectado a Supabase:

- **URL:** `https://chwpxvwudjdhwqmyluer.supabase.co`
- **7 Empleados** ya registrados con estado ACTIVO
- **Políticas de seguridad** configuradas
- **Lectura pública** para verificación
- **Escritura protegida** solo para actualizaciones

## 👥 Empleados Registrados

| Folio | Nombre | Puesto | Estado |
|-------|--------|--------|--------|
| ENL-2025-001 | ALBERTO HERNÁNDEZ MONTER | Enlace Administrativo | ACTIVO |
| ENL-2025-002 | GABRIEL HERNANDEZ MONTER | Enlace Administrativo | ACTIVO |
| ENL-2025-003 | ISABEL BAUTISTA GARCÍA | Enlace Administrativo | ACTIVO |
| ENL-2025-004 | PAUL DANIEL HERNÁNDEZ MONTER | Enlace Administrativo | ACTIVO |
| ENL-2025-005 | ARACELI MARTÍNEZ VILLEDA | Enlace Administrativo | ACTIVO |
| ENL-2025-006 | CASANDRA MONSERRAT HERNANDEZ TRUJILLO | Enlace Administrativo | ACTIVO |
| ENL-2025-007 | STHEFANY VARGAS AVILES | Enlace Administrativo | ACTIVO |

## 📋 Cómo Generar los QR

1. **Descarga el generador de QR original:**
   - Archivo: `qr-dinamicos.jsx` (proporcionado por separado)
   - Ábrelo en Claude.ai

2. **Configura la URL:**
   - En el campo "Configurar URL de Verificación"
   - Ingresa: `https://tu-proyecto.vercel.app/verificar`
   - Los QR se regenerarán automáticamente

3. **Descarga e imprime:**
   - Click en "Descargar Todos los QR"
   - Imprime las 7 credenciales
   - ¡Listo! Ya nunca más necesitas reimprimir

## 🛡️ Gestionar Estados

### Activar/Desactivar Empleados:

1. Abre: `https://tu-proyecto.vercel.app/admin`
2. Localiza al empleado
3. Click en "Activar" o "Desactivar"
4. **El cambio es instantáneo**
5. El mismo QR impreso mostrará el nuevo estado

### Ejemplo Real:

```
1. Despides a Alberto Hernández
2. Abres el panel admin
3. Click en "Desactivar" junto a Alberto
4. El QR que tiene Alberto ahora muestra "INACTIVO"
5. No reimprimes nada ✅
```

## 📱 Para los Ciudadanos

### Verificar con QR:
1. Abrir cámara del celular
2. Apuntar al código QR de la credencial
3. Se abre la página automáticamente
4. Ver estado: ✅ ACTIVO o ⛔ INACTIVO

### Verificar manualmente:
1. Ir a: `https://tu-proyecto.vercel.app/verificar`
2. Ingresar folio (ej: ENL-2025-001)
3. Click en "Verificar"
4. Ver estado actual

## 🔧 Estructura del Proyecto

```
verificacion-empleados-qr/
├── pages/
│   ├── index.js          # Página de inicio
│   ├── verificar.js      # Verificación pública (donde el QR redirige)
│   └── admin.js          # Panel de administración
├── package.json          # Dependencias
├── next.config.js        # Configuración Next.js
└── README.md             # Este archivo
```

## 💡 Desarrollo Local (Opcional)

Si quieres probar en tu computadora antes de desplegar:

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en navegador
# http://localhost:3000
```

## 📞 Soporte

Si necesitas ayuda:
- Revisa este README completo
- Consulta la documentación de Vercel: https://vercel.com/docs
- Consulta la documentación de Next.js: https://nextjs.org/docs

## 💰 Costos

- **Vercel:** $0 USD (gratis para siempre)
- **Supabase:** $0 USD (plan gratuito hasta 500MB)
- **Next.js:** Open source (gratis)
- **COSTO TOTAL:** $0 USD

## 🎯 Próximos Pasos

1. ✅ Sube este proyecto a GitHub
2. ✅ Despliega en Vercel
3. ✅ Obtén tus URLs públicas
4. ✅ Genera los QR con las URLs correctas
5. ✅ Imprime las credenciales
6. ✅ Gestiona estados desde el panel admin

---

**Sistema creado para el Municipio de Valle de Chalco Solidaridad**

*Última actualización: Mayo 2026*
