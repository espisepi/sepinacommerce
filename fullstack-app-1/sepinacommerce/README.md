# SepinaCommerce - Multi-tenant E-commerce Platform

Una plataforma e-commerce completa tipo Shopify/BigCartel con módulo de blog, diseñada para España/UE con cumplimiento RGPD y arquitectura multi-tenant escalable.

## 🏗️ Arquitectura

### Stack Tecnológico
- **Frontend**: Angular 17+ (Standalone Components)
- **Backend**: NestJS 10+ con TypeScript
- **Base de Datos**: PostgreSQL + Prisma ORM
- **Cache/Colas**: Redis + BullMQ
- **Búsqueda**: MeiliSearch
- **Pagos**: Stripe + PayPal con split payouts
- **Almacenamiento**: AWS S3 compatible
- **Monorepo**: Nx Workspace
- **Contenedores**: Docker + Docker Compose

### Aplicaciones
- **Storefront** (Puerto 4200): Tienda pública para clientes
- **Admin** (Puerto 4201): Panel de administración global
- **Vendor** (Puerto 4202): Panel para vendedores
- **API** (Puerto 3000): Backend REST API con Swagger

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+
- Docker y Docker Compose
- npm o yarn

### Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd sepinacommerce
```

2. **Configurar entorno**
```bash
# Copiar archivo de configuración
cp env.example .env

# Editar variables de entorno
nano .env
```

3. **Configuración automática**
```bash
# Ejecutar script de configuración
./setup.sh
```

4. **Desarrollo manual**
```bash
# Instalar dependencias
npm install

# Iniciar servicios de base de datos
docker-compose up -d postgres redis meilisearch

# Generar cliente Prisma
npm run db:generate

# Ejecutar migraciones
npm run db:migrate

# Iniciar todas las aplicaciones
npm run dev
```

## 📋 Scripts Disponibles

### Desarrollo
```bash
npm run dev              # Iniciar todas las aplicaciones
npm run dev:api          # Solo backend API
npm run dev:storefront   # Solo storefront
npm run dev:admin        # Solo admin panel
npm run dev:vendor       # Solo vendor panel
```

### Base de Datos
```bash
npm run db:generate      # Generar cliente Prisma
npm run db:migrate       # Ejecutar migraciones
npm run db:deploy        # Desplegar migraciones (producción)
npm run db:seed          # Poblar base de datos
npm run db:studio        # Abrir Prisma Studio
npm run db:reset         # Resetear base de datos
```

### Docker
```bash
npm run docker:up        # Iniciar servicios
npm run docker:down      # Detener servicios
npm run docker:logs      # Ver logs
npm run docker:build     # Construir imágenes
```

### Build y Testing
```bash
npm run build            # Construir todas las aplicaciones
npm run test            # Ejecutar todos los tests
npm run lint            # Linter
npm run lint:fix         # Linter con auto-fix
```

## 🏪 Características Principales

### Multi-tenant
- Múltiples tiendas independientes
- Dominios/subdominios personalizados
- Configuración por tienda
- Feature toggles por tienda

### E-commerce Core
- Catálogo de productos con variantes
- Carrito persistente
- Checkout en 3 pasos
- Múltiples métodos de pago
- Gestión de inventario
- Sistema de cupones
- Cálculo de impuestos (IVA español/UE)

### Pagos
- Stripe con Payment Intents
- PayPal con Orders API
- Split payouts automáticos
- SCA/3DS compliance
- Webhooks para sincronización

### Blog y Contenidos
- Blog por tienda
- Editor enriquecido
- SEO optimizado
- Páginas estáticas
- Publicaciones programadas

### Valoraciones y Reseñas
- Sistema de estrellas + texto
- Moderación de contenido
- Reportes y denuncias
- Módulo desactivable

### Soporte al Cliente
- Sistema de mensajería tipo Wallapop
- Hilos por pedido/producto
- Adjuntos (imágenes, PDFs)
- Escalado automático
- SLAs configurables

### Internacionalización
- Múltiples idiomas
- Múltiples monedas
- Formatos locales
- URLs canónicas
- Hreflang automático

### SEO Sin SSR (Fase 1)
- Sitemaps automáticos
- JSON-LD estructurado
- Meta tags dinámicos
- Core Web Vitals optimizado
- Preparado para SSR (Fase 2)

### Cumplimiento Legal (España/UE)
- RGPD/LOPDGDD completo
- Consentimiento granular
- Derechos ARCO/ARSP
- Políticas legales
- Retención de datos
- Facturación con IVA

### Observabilidad
- Logs estructurados (Pino)
- Métricas de rendimiento
- Trazas distribuidas
- Alertas automáticas
- Auditoría completa

## 🔧 Configuración

### Variables de Entorno Principales

```env
# Base de Datos
DATABASE_URL="postgresql://user:pass@localhost:5432/sepinacommerce"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# Pagos
STRIPE_SECRET_KEY="sk_test_..."
PAYPAL_CLIENT_ID="your-paypal-id"

# Email
SMTP_HOST="smtp.gmail.com"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Almacenamiento
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_S3_BUCKET="your-bucket"
```

## 📊 API Documentation

La documentación completa de la API está disponible en:
- **Swagger UI**: http://localhost:3000/api/docs
- **OpenAPI Spec**: http://localhost:3000/api/docs-json

## 🐳 Docker

### Desarrollo
```bash
# Iniciar solo servicios de base de datos
docker-compose up -d postgres redis meilisearch

# Iniciar todo el stack
docker-compose up -d
```

### Producción
```bash
# Construir imágenes
docker-compose -f docker-compose.prod.yml build

# Desplegar
docker-compose -f docker-compose.prod.yml up -d
```

## 🧪 Testing

```bash
# Tests unitarios
npm run test

# Tests específicos
npm run test:api
npm run test:storefront

# Tests con coverage
npm run test -- --coverage
```

## 🔒 Seguridad

### Implementado
- Helmet para headers de seguridad
- CORS configurado
- Rate limiting
- Validación de entrada
- Sanitización de datos
- JWT con refresh tokens

### Pendiente
- 2FA (TOTP)
- WAF básico
- Detección de fraude
- Rotación de secretos

## 🚀 Despliegue

### Desarrollo Local
```bash
npm run dev
```

### Staging
```bash
npm run build
docker-compose -f docker-compose.staging.yml up -d
```

### Producción
```bash
npm run build
docker-compose -f docker-compose.prod.yml up -d
```

## 📝 Roadmap

### Fase 1 (Actual)
- ✅ Arquitectura base
- ✅ Autenticación y usuarios
- ✅ Multi-tenancy básico
- ✅ API REST con Swagger
- ✅ Docker y CI/CD básico

### Fase 2 (Próxima)
- 🔄 Integración completa de pagos
- 🔄 Sistema de inventario
- 🔄 Blog y CMS
- 🔄 Internacionalización
- 🔄 SEO con SSR

### Fase 3 (Futuro)
- 📋 Microservicios
- 📋 Event sourcing
- 📋 GraphQL
- 📋 Mobile apps
- 📋 Analytics avanzado

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 🆘 Soporte

- **Documentación**: [Wiki del proyecto]
- **Issues**: [GitHub Issues]
- **Discusiones**: [GitHub Discussions]
- **Email**: support@sepinacommerce.com

## 🙏 Agradecimientos

- NestJS team por el framework
- Angular team por el frontend
- Prisma team por el ORM
- Stripe y PayPal por las APIs de pago
- Comunidad open source

---

**SepinaCommerce** - Construido con ❤️ para el e-commerce español
