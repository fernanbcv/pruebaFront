import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const ERROR_HTML = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Servicio no disponible</title></head>
<body style="font-family:sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;background:#1a1a2e;color:#eee;">
  <div style="text-align:center;padding:2rem;">
    <h1 style="color:#e94560;">Servicio no disponible</h1>
    <p>Compruebe que nginx y el backend están activos e intente de nuevo.</p>
  </div>
</body>
</html>`;

bootstrapApplication(App, appConfig).catch(() => {
  document.open();
  document.write(ERROR_HTML);
  document.close();
});
