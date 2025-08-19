# Test-for-Advanced-G8

## Logistics System för Klimatkontrollerad Leverans

En avancerad Node.js/TypeScript backend för logistiksystem med realtidsövervakning av temperatur, luftfuktighet och GPS-tracking.

## ✅ Fixade Problem

Följande fel har åtgärdats:

1. **Saknade beroenden** - Alla npm-paket är nu installerade
2. **TypeScript-konfiguration** - Lagt till `dom` i lib-arrayen och `@types/node`
3. **Saknade route-filer** - Skapat alla nödvändiga route-filer:
   - `src/routes/auth.ts`
   - `src/routes/packages.ts`
   - `src/routes/sensors.ts`
   - `src/routes/tracking.ts`
4. **SensorService** - Omstrukturerat till en riktig service-klass
5. **Type-definitioner** - Lagt till korrekta TypeScript-typer för alla handlers

## 🚀 Snabbstart

### Installation
```bash
npm install
```

### Utveckling
```bash
npm run dev
```

### Bygga projektet
```bash
npm run build
```

### Starta i produktion
```bash
npm start
```

## 📁 Projektstruktur

```
src/
├── models/          # Mongoose-modeller
├── routes/          # Express-routes
├── services/        # Affärslogik
├── types/           # TypeScript-definitioner
└── server.ts        # Huvudserver
```

## 🌟 Funktioner

- **Realtidsdata** - Socket.IO för live sensordata
- **REST API** - Fullständig CRUD för paket och sensorer
- **MongoDB** - Databas för persistent lagring
- **TypeScript** - Fullständig typning
- **Säkerhet** - Helmet och CORS-skydd

## 🔧 Konfiguration

Kopiera `.env.example` till `.env` och konfigurera enligt behov.