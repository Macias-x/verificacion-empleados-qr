import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';

const SUPABASE_URL = 'https://chwpxvwudjdhwqmyluer.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNod3B4dnd1ZGpkaHdxbXlsdWVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0ODMyMzUsImV4cCI6MjA5NTA1OTIzNX0.rSkhu3Ev6Q5GyrjpeRi9EBgl6Nioy23cn7t7MduGKtI';

export default function VerificacionEmpleado() {
  const router = useRouter();
  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [folio, setFolio] = useState('');
  const [busquedaManual, setBusquedaManual] = useState(false);

  useEffect(() => {
    if (router.isReady) {
      const folioUrl = router.query.folio;
      
      if (folioUrl) {
        setFolio(folioUrl);
        verificarEmpleado(folioUrl);
      } else {
        setBusquedaManual(true);
        setLoading(false);
      }
    }
  }, [router.isReady, router.query]);

  const verificarEmpleado = async (folioParam) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${SUPABASE_URL}/rest/v1/empleados?folio=eq.${folioParam}&select=*`,
        {
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
          }
        }
      );
      
      const data = await response.json();
      
      if (data.length > 0) {
        setEmpleado(data[0]);
      } else {
        setError('No se encontró ningún empleado con este folio');
      }
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setError('Error al verificar el empleado');
      setLoading(false);
    }
  };

  const handleBuscar = (e) => {
    e.preventDefault();
    if (folio.trim()) {
      router.push(`/verificar?folio=${folio.trim().toUpperCase()}`);
    }
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Verificando empleado...</title>
        </Head>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'linear-gradient(to bottom, #f8f9fa, #ffffff)',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔍</div>
            <div style={{ fontSize: '20px', fontWeight: '600', color: '#333' }}>
              Verificando empleado...
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Verificación de Empleado - Valle de Chalco</title>
        <meta name="description" content="Verificar autenticidad de empleados municipales" />
      </Head>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #f8f9fa, #ffffff)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '20px'
      }}>
        <div style={{ maxWidth: '600px', margin: '50px auto' }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '20px',
            borderRadius: '12px',
            marginBottom: '30px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '4px' }}>
              MUNICIPIO DE VALLE DE CHALCO SOLIDARIDAD
            </div>
            <div style={{ fontSize: '20px', fontWeight: '700' }}>
              VERIFICACIÓN DE PERSONAL
            </div>
          </div>

          {busquedaManual && !empleado && !error ? (
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              <p style={{ marginTop: 0, fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                Ingrese el folio del empleado para verificar su estado:
              </p>
              
              <form onSubmit={handleBuscar}>
                <input
                  type="text"
                  value={folio}
                  onChange={(e) => setFolio(e.target.value.toUpperCase())}
                  placeholder="Ej: ENL-2025-001"
                  style={{
                    width: '100%',
                    padding: '14px',
                    fontSize: '16px',
                    border: '2px solid #dee2e6',
                    borderRadius: '8px',
                    marginBottom: '16px',
                    fontFamily: 'monospace',
                    textAlign: 'center',
                    fontWeight: '600',
                    boxSizing: 'border-box'
                  }}
                />
                
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                >
                  Verificar Empleado
                </button>
              </form>

              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: '#e7f3ff',
                borderRadius: '8px',
                border: '2px solid #007bff',
                fontSize: '13px',
                color: '#004085'
              }}>
                <strong>💡 Consejo:</strong> También puede escanear el código QR de la credencial del empleado
                para verificar automáticamente.
              </div>
            </div>
          ) : error ? (
            <div style={{
              background: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '64px', marginBottom: '20px' }}>❌</div>
              <h2 style={{ 
                margin: '0 0 10px 0', 
                color: '#dc3545',
                fontSize: '24px',
                fontWeight: '700'
              }}>
                EMPLEADO NO ENCONTRADO
              </h2>
              <p style={{ color: '#666', fontSize: '14px', margin: '0 0 20px 0' }}>
                {error}
              </p>
              <div style={{
                padding: '16px',
                background: '#fff3cd',
                borderLeft: '4px solid #ffc107',
                borderRadius: '4px',
                textAlign: 'left',
                marginBottom: '20px'
              }}>
                <strong style={{ color: '#856404' }}>⚠️ ATENCIÓN:</strong>
                <p style={{ margin: '8px 0 0 0', color: '#856404', fontSize: '14px' }}>
                  Este folio no está registrado. Si alguien intenta presentarse como empleado 
                  con esta credencial, <strong>NO ES PERSONAL AUTORIZADO</strong>. 
                  Repórtelo inmediatamente al municipio.
                </p>
              </div>
              <button
                onClick={() => {
                  setError(null);
                  setEmpleado(null);
                  setBusquedaManual(true);
                  setFolio('');
                  router.push('/verificar');
                }}
                style={{
                  padding: '12px 24px',
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Verificar Otro Empleado
              </button>
            </div>
          ) : empleado ? (
            <div style={{
              background: 'white',
              padding: '30px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
              {/* Badge de estado */}
              <div style={{
                textAlign: 'center',
                marginBottom: '30px'
              }}>
                {empleado.estado === 'activo' ? (
                  <div>
                    <div style={{ fontSize: '72px', marginBottom: '10px' }}>✅</div>
                    <div style={{
                      display: 'inline-block',
                      padding: '12px 32px',
                      background: '#28a745',
                      color: 'white',
                      borderRadius: '30px',
                      fontSize: '20px',
                      fontWeight: '700',
                      boxShadow: '0 4px 12px rgba(40,167,69,0.3)'
                    }}>
                      EMPLEADO ACTIVO
                    </div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: '72px', marginBottom: '10px' }}>⛔</div>
                    <div style={{
                      display: 'inline-block',
                      padding: '12px 32px',
                      background: '#dc3545',
                      color: 'white',
                      borderRadius: '30px',
                      fontSize: '20px',
                      fontWeight: '700',
                      boxShadow: '0 4px 12px rgba(220,53,69,0.3)'
                    }}>
                      EMPLEADO INACTIVO
                    </div>
                  </div>
                )}
              </div>

              {/* Información del empleado */}
              <div style={{
                background: '#f8f9fa',
                padding: '20px',
                borderRadius: '8px',
                marginBottom: '20px'
              }}>
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px', fontWeight: '600' }}>
                    FOLIO
                  </div>
                  <div style={{ 
                    fontSize: '18px', 
                    fontWeight: '700', 
                    fontFamily: 'monospace',
                    color: '#333'
                  }}>
                    {empleado.folio}
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px', fontWeight: '600' }}>
                    NOMBRE COMPLETO
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: '700', color: '#333' }}>
                    {empleado.nombre}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px', fontWeight: '600' }}>
                    PUESTO
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: '600', color: '#666' }}>
                    {empleado.puesto}
                  </div>
                </div>
              </div>

              {/* Mensaje según estado */}
              {empleado.estado === 'activo' ? (
                <div style={{
                  padding: '16px',
                  background: '#d4edda',
                  borderLeft: '4px solid #28a745',
                  borderRadius: '4px',
                  marginBottom: '20px'
                }}>
                  <strong style={{ color: '#155724' }}>✓ Personal Autorizado</strong>
                  <p style={{ margin: '8px 0 0 0', color: '#155724', fontSize: '14px' }}>
                    Esta persona es un empleado activo del Municipio de Valle de Chalco Solidaridad.
                    Puede realizar las funciones correspondientes a su puesto.
                  </p>
                </div>
              ) : (
                <div style={{
                  padding: '16px',
                  background: '#f8d7da',
                  borderLeft: '4px solid #dc3545',
                  borderRadius: '4px',
                  marginBottom: '20px'
                }}>
                  <strong style={{ color: '#721c24' }}>⚠️ Empleado Inactivo</strong>
                  <p style={{ margin: '8px 0 0 0', color: '#721c24', fontSize: '14px' }}>
                    Esta persona <strong>YA NO</strong> es un empleado activo del municipio.
                    <strong>NO debe realizar funciones oficiales</strong>. Si intenta hacerse pasar 
                    por empleado activo, repórtelo inmediatamente.
                  </p>
                </div>
              )}

              {/* Botón para verificar otro */}
              <button
                onClick={() => {
                  setEmpleado(null);
                  setBusquedaManual(true);
                  setFolio('');
                  router.push('/verificar');
                }}
                style={{
                  width: '100%',
                  padding: '12px',
                  background: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Verificar Otro Empleado
              </button>
            </div>
          ) : null}

          {/* Footer informativo */}
          <div style={{
            marginTop: '30px',
            padding: '16px',
            background: '#e7f3ff',
            borderRadius: '8px',
            border: '2px solid #007bff',
            fontSize: '13px',
            color: '#004085'
          }}>
            <strong>ℹ️ Información Importante:</strong>
            <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px', lineHeight: '1.8' }}>
              <li>Esta verificación se actualiza en tiempo real</li>
              <li>El estado mostrado es el actual al momento de la consulta</li>
              <li>Si tiene dudas, contacte al municipio directamente</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
