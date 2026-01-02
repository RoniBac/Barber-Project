import Image from "next/image";
import Eventos from "./eventos"; 

export default function Home() {
  return (
    <main>
      <header style={{
                position: 'sticky',
                top: 0,
                width: '100%',
                backgroundColor: '#000000ff',
                padding: '20px 0',
                textAlign: 'center',
                zIndex: 1000
            }}>
        <Image src="/images/Logo.jpg" alt="Logo" width={150} height={150} />
      </header>

      <section>
        <Image src="/images/demo-local.jpg" alt="Local"
          width={1200} // más ancho para que se vea grande
          height={500} // alto grande
          style={{ width: '100%', height: 'auto' }} />
      </section>

      <section>
  <h2 style={{ textAlign: 'center' }}>Nuestro Equipo</h2>
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap',
    padding: '20px'
  }}>
    {/* Ficha 1 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '15px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
      width: '200px'
    }}>
      <Image src="/images/barbero-1.jpg" width={150} height={150} alt="Barbero 1" style={{ borderRadius: '50%' }} />
      <h3>Juan</h3>
      <p>Especialista en cortes clásicos</p>
    </div>

    {/* Ficha 2 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '15px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
      width: '200px'
    }}>
      <Image src="/images/barbero-1.jpg" width={150} height={150} alt="Barbero 2" style={{ borderRadius: '50%' }} />
      <h3>Carlos</h3>
      <p>Experto en barba y diseño</p>
    </div>

    {/* Ficha 3 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '15px',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      textAlign: 'center',
      width: '200px'
    }}>
      <Image src="/images/barbero-1.jpg" width={150} height={150} alt="Barbero 3" style={{ borderRadius: '50%' }} />
      <h3>Luis</h3>
      <p>Cortes modernos y tendencia</p>
    </div>
  </div>
</section>

      <section>
  <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Servicios y Precios</h2>
  
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap'
  }}>
    {/* Tarjeta 1 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      width: '200px',
      textAlign: 'center'
    }}>
      <h3 style={{ marginBottom: '10px' }}>Corte de Cabello</h3>
      <p style={{ fontSize: '14px', color: '#555' }}>Corte clásico o moderno según preferencia</p>
      <p style={{ fontWeight: 'bold', fontSize: '18px', marginTop: '10px' }}>$150</p>
    </div>

    {/* Tarjeta 2 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      width: '200px',
      textAlign: 'center'
    }}>
      <h3 style={{ marginBottom: '10px' }}>Barba</h3>
      <p style={{ fontSize: '14px', color: '#555' }}>Afeitado, diseño y arreglo de barba</p>
      <p style={{ fontWeight: 'bold', fontSize: '18px', marginTop: '10px' }}>$100</p>
    </div>

    {/* Tarjeta 3 */}
    <div style={{
      backgroundColor: '#fff',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      width: '200px',
      textAlign: 'center'
    }}>
      <h3 style={{ marginBottom: '10px' }}>Corte + Barba</h3>
      <p style={{ fontSize: '14px', color: '#555' }}>Combo completo, cabello y barba</p>
      <p style={{ fontWeight: 'bold', fontSize: '18px', marginTop: '10px' }}>$220</p>
    </div>
  </div>
</section>


      <section>
          <Eventos /> 
      </section>

      <section style={{ textAlign: 'center', margin: '30px 0' }}>
        <a
          href="#"
          style={{
            backgroundColor: '#25D366',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
          }}
        >
          Contactar por WhatsApp
        </a>
      </section>

    </main>
  );
}
