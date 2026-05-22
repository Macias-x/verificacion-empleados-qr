import React, { useState, useEffect } from 'react';
import Head from 'next/head';

const SUPABASE_URL = 'https://chwpxvwudjdhwqmyluer.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNod3B4dnd1ZGpkaHdxbXlsdWVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0ODMyMzUsImV4cCI6MjA5NTA1OTIzNX0.rSkhu3Ev6Q5GyrjpeRi9EBgl6Nioy23cn7t7MduGKtI';

export default function AdminPanel() {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const cargarEmpleados = async () => {
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/empleados?select=*&order=id`, {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        }
      });
      const data = await response.json();
      setEmpleados(data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const cambiarEstado = async (folio, nuevoEstado) => {
    setUpdating(folio);
    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/empleados?folio=eq.${folio}`, {
        method: 'PATCH',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({ 
          estado: nuevoEstado,
          fecha_actualizacion: new Date().toISOString()
        })
      });

      if (response.ok) {
        setMessage({
          tipo: 'success',
          texto: `Estado actualizado a ${nuevoEstado.toUpperCase()} ✓`
        });
        await cargarEmpleados();
        setTimeout(() => setMessage(null), 3000);
      }
    } catch (error) {
      setMessage({
        tipo: 'error',
        texto: 'Error al actualizar el estado'
      });
      console.error('Error:', error);
    }
    setUpdating(null);
  };

  if (loading) {
    return (
      <>
        <Head>
          <title>Panel de Administración - Valle de Chalco</title>
        </Head>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '20px' }}>⏳</div>
            <div style={{ fontSize: '18px', color: '#666' }}>Cargando empleados...</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Panel de Administración - Valle de Chalco</title>
        <meta name="description" content="Panel de administración para gestionar empleados" />
      </Head>
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        background: 'linear-gradient(to bottom, #f8f9fa, #ffffff)',
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '30px',
            borderRadius: '12px',
            marginBottom: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            <h1 style={{ margin: 0, fontSize: '28px', fontWeight: '700' }}>
              🛡️ Panel de Administración
            </h1>
            <p style={{ margin: '8px 0 0 0', opacity: 0.9 }}>
              Municipio de Valle de Chalco Solidaridad - Control de Personal
            </p>
          </div>

          {/* Mensaje de confirmación */}
          {message && (
            <div style={{
              padding: '16px',
              marginBottom: '20px',
              background: message.tipo === 'success' ? '#d4edda' : '#f8d7da',
              border: `2px solid ${message.tipo === 'success' ? '#28a745' : '#dc3545'}`,
              borderRadius: '8px',
              color: message.tipo === 'success' ? '#155724' : '#721c24',
              fontWeight: '600',
              textAlign: 'center'
            }}>
              {message.texto}
            </div>
          )}

          {/* Información importante */}
          <div style={{
            background: '#fff3cd',
            border: '2px solid #ffc107',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '20px'
          }}>
            <div style={{ fontWeight: '700', marginBottom: '8px', color: '#856404' }}>
              ℹ️ Sistema Dinámico Activo
            </div>
            <p style={{ margin: 0, fontSize: '14px', color: '#856404', lineHeight: '1.6' }}>
              Cuando cambias el estado aquí, <strong>todos los QR impresos se actualizan automáticamente</strong>.
              No necesitas reimprimir nada. Los ciudadanos verán el estado actual al escanear.
            </p>
          </div>

          {/* Tabla de empleados */}
          <div style={{
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '700', color: '#495057' }}>
                    FOLIO
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '700', color: '#495057' }}>
                    NOMBRE
                  </th>
                  <th style={{ padding: '16px', textAlign: 'left', fontSize: '13px', fontWeight: '700', color: '#495057' }}>
                    PUESTO
                  </th>
                  <th style={{ padding: '16px', textAlign: 'center', fontSize: '13px', fontWeight: '700', color: '#495057' }}>
                    ESTADO ACTUAL
                  </th>
                  <th style={{ padding: '16px', textAlign: 'center', fontSize: '13px', fontWeight: '700', color: '#495057' }}>
                    ACCIONES
                  </th>
                </tr>
              </thead>
              <tbody>
                {empleados.map((emp, index) => (
                  <tr 
                    key={emp.id}
                    style={{
                      borderBottom: index < empleados.length - 1 ? '1px solid #dee2e6' : 'none',
                      background: updating === emp.folio ? '#f8f9fa' : 'white'
                    }}
                  >
                    <td style={{ padding: '16px', fontFamily: 'monospace', fontSize: '14px', fontWeight: '600' }}>
                      {emp.folio}
                    </td>
                    <td style={{ padding: '16px', fontSize: '14px', fontWeight: '600' }}>
                      {emp.nombre}
                    </td>
                    <td style={{ padding: '16px', fontSize: '13px', color: '#666' }}>
                      {emp.puesto}
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <span style={{
                        padding: '6px 16px',
                        background: emp.estado === 'activo' ? '#28a745' : '#dc3545',
                        color: 'white',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '700',
                        display: 'inline-block'
                      }}>
                        {emp.estado.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <button
                        onClick={() => cambiarEstado(emp.folio, emp.estado === 'activo' ? 'inactivo' : 'activo')}
                        disabled={updating === emp.folio}
                        style={{
                          padding: '8px 16px',
                          background: emp.estado === 'activo' ? '#dc3545' : '#28a745',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: updating === emp.folio ? 'wait' : 'pointer',
                          fontSize: '13px',
                          fontWeight: '600',
                          opacity: updating === emp.folio ? 0.6 : 1,
                          transition: 'all 0.3s'
                        }}
                      >
                        {updating === emp.folio ? '⏳ Actualizando...' : (
                          emp.estado === 'activo' ? '❌ Desactivar' : '✅ Activar'
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Estadísticas */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            marginTop: '30px'
          }}>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#28a745' }}>
                {empleados.filter(e => e.estado === 'activo').length}
              </div>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                Empleados Activos
              </div>
            </div>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#dc3545' }}>
                {empleados.filter(e => e.estado === 'inactivo').length}
              </div>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                Empleados Inactivos
              </div>
            </div>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '32px', fontWeight: '700', color: '#007bff' }}>
                {empleados.length}
              </div>
              <div style={{ fontSize: '14px', color: '#666', marginTop: '8px' }}>
                Total de Empleados
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
