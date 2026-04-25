import { environment } from '../enviroments/enviroment';

export function initApp(): () => Promise<void> {
  return () =>
    fetch(`${environment.apiUrl}/usuarios`, { method: 'GET', cache: 'no-store' })
      .then((res) => {
        if (res.status < 200 || res.status >= 300) {
          throw new Error('Servicio no disponible');
        }
      })
      .catch(() => {
        throw new Error('Servicio no disponible. Compruebe que nginx y el backend están activos.');
      });
}
