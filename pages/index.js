import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Sistema de Verificación de Empleados - Valle de Chalco</title>
        <meta name="description" content="Sistema de QR dinámico para verificación de empleados municipales" />
      </Head>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #f8f9fa, #ffffff)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ maxWidth: '800px', textAlign: 'center' }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '40px',
            borderRadius: '12px',
            marginBottom: '40px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            <h1 style={{ margin: '0 0 10px 0', fontSize: '36px', fontWeight: '700' }}>
              🏛️ Sistema de Verificación de Empleados
            </h1>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '18px' }}>
              Municipio de Valle de Chalco Solidaridad
            </p>
          </div>

          {/* Cards de navegación */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginBottom: '40px'
          }}>
            <Link href="/verificar" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'transform 0.3s',
                ':hover': { transform: 'translateY(-5px)' }
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔍</div>
                <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', color: '#333' }}>
                  Verificar Empleado
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  Escanea el QR o ingresa el folio para verificar la autenticidad de un empleado
                </p>
              </div>
            </Link>

            <Link href="/admin" style={{ textDecoration: 'none' }}>
              <div style={{
                background: 'white',
                padding: '30px',
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'transform 0.3s'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '15px' }}>🛡️</div>
                <h2 style={{ margin: '0 0 10px 0', fontSize: '20px', color: '#333' }}>
                  Panel de Administración
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  Gestiona los estados de los empleados en tiempo real
                </p>
              </div>
            </Link>
          </div>

          {/* Información */}
          <div style={{
            background: '#e7f3ff',
            padding: '20px',
            borderRadius: '8px',
            border: '2px solid #007bff',
            textAlign: 'left'
          }}>
            <h3 style={{ marginTop: 0, color: '#007bff' }}>
              ℹ️ Sobre el Sistema
            </h3>
            <p style={{ margin: '10px 0', fontSize: '14px', color: '#004085', lineHeight: '1.6' }}>
              Este sistema permite verificar la autenticidad de empleados municipales mediante códigos QR dinámicos.
              Los QR se actualizan automáticamente cuando cambia el estado de un empleado, sin necesidad de reimprimir credenciales.
            </p>
            <ul style={{ margin: '10px 0', paddingLeft: '20px', fontSize: '14px', color: '#004085', lineHeight: '1.8' }}>
              <li>Verificación en tiempo real</li>
              <li>QR dinámicos que no requieren reimpresión</li>
              <li>Panel de administración para gestionar estados</li>
              <li>100% seguro y encriptado</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
