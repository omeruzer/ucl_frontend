# Şampiyonlar Ligi Simülasyonu - Frontend

Vue.js 3 tabanlı Şampiyonlar Ligi turnuva simülasyon uygulaması.

## 🔧 Gereksinimler

- Node.js >= 18.x
- npm >= 9.x veya yarn >= 1.22.x

## 📦 Kurulum

### 1. Bağımlılıkları Yükleyin
```bash
npm install
```

### 2. API URL Ayarları

`src/constant/constant.js` dosyasını açın ve backend API URL'inizi ayarlayın:
```javascript
export const BASE_URL = 'http://localhost:8000/api';
```

### 3. Geliştirme Sunucusunu Başlatın
```bash
npm run dev
```

Uygulama: `http://localhost:5173`

### 4. Production Build (Opsiyonel)
```bash
npm run build
```

Build dosyaları `dist/` klasöründe oluşturulur.

## 🚀 Kullanıma Hazır!

Backend API'nin çalıştığından emin olun ve tarayıcınızda `http://localhost:5173` adresine gidin.

---

**Not:** Backend API varsayılan olarak `http://localhost:8000/api` adresinde çalışmalıdır. Farklı bir port kullanıyorsanız `src/constant/constant.js` dosyasından değiştirin.