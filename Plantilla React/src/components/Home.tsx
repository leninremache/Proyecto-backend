// importo los componentes de Ant Design para el diseño
import { Button, Typography, Card, Space, Row, Col } from 'antd'

// useNavigate me permite ir a otra pagina al hacer click en un boton
import { useNavigate } from 'react-router-dom'

// importo los iconos que voy a usar
import {
  UnorderedListOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  ThunderboltOutlined,
  TeamOutlined,
} from '@ant-design/icons'

// saco Title y Paragraph de Typography para los textos
const { Title, Paragraph } = Typography

// este es un componente pequeño que uso 3 veces para las tarjetas de abajo
// recibe un icono, un titulo y una descripcion como props
interface FeatureCardProps {
  icon: React.ReactNode  // el icono puede ser cualquier elemento de React
  titulo: string
  descripcion: string
}

// componente de tarjeta reutilizable, lo hice aparte para no repetir codigo
function FeatureCard({ icon, titulo, descripcion }: FeatureCardProps) {
  return (
    <Card
      style={{
        borderRadius: '12px',
        border: '1px solid #f0f0f0',
        height: '100%', // que todas las tarjetas tengan la misma altura
      }}
      styles={{ body: { padding: '24px' } }}
    >
      {/* el icono grande arriba */}
      <div style={{ fontSize: '28px', marginBottom: '12px' }}>{icon}</div>
      <Title level={5} style={{ margin: '0 0 8px' }}>{titulo}</Title>
      <Paragraph style={{ color: '#8c8c8c', margin: 0, fontSize: '13px' }}>
        {descripcion}
      </Paragraph>
    </Card>
  )
}

function Home() {
  // necesito navigate para ir a /tasks o /stats cuando hago click
  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>

      {/* seccion principal con el titulo y los botones */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <Title
          style={{
            fontSize: '48px',
            fontWeight: 800,
            margin: '0 0 16px',
            lineHeight: 1.2,
          }}
        >
          {/* el span le da color azul a "Tareas" */}
          Sistema de <span style={{ color: '#1677ff' }}>Tareas</span>
        </Title>

        {/* mensaje de bienvenida */}
        <Paragraph
          style={{
            fontSize: '17px',
            color: '#595959',
            maxWidth: '500px',
            margin: '0 auto 32px', // centrado con margen abajo
          }}
        >
          Bienvenido a tu sistema personal de gestión de tareas. Aquí puedes agregar todas las actividades que necesitas realizar, asignarles una prioridad según su importancia y marcarlas como completadas a medida que avanzas. Mantén tu día organizado y lleva un seguimiento claro de tu progreso.
        </Paragraph>

        {/* los dos botones principales */}
        <Space size="middle">
          <Button
            type="primary"
            size="large"
            icon={<UnorderedListOutlined />}
            onClick={() => navigate('/tasks')} // al hacer click voy a /tasks
            style={{ borderRadius: '8px', height: '44px', paddingInline: '28px' }}
          >
            Ver mis tareas
          </Button>
          <Button
            size="large"
            icon={<BarChartOutlined />}
            onClick={() => navigate('/stats')} // al hacer click voy a /stats
            style={{ borderRadius: '8px', height: '44px', paddingInline: '28px' }}
          >
            Estadísticas
          </Button>
        </Space>
      </div>

      {/* seccion de las 3 tarjetas de caracteristicas */}
      {/* Row y Col son como una grilla, xs=24 es ancho completo en movil, sm=8 es un tercio en pantalla grande */}
      <Row gutter={[20, 20]}>
        <Col xs={24} sm={8}>
          <FeatureCard
            icon={<ThunderboltOutlined style={{ color: '#faad14' }} />}
            titulo="Rápido y simple"
            descripcion="Agrega tareas en segundos con nombre y prioridad. Sin complicaciones."
          />
        </Col>
        <Col xs={24} sm={8}>
          <FeatureCard
            icon={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
            titulo="Seguimiento visual"
            descripcion="Marca tareas como completadas y ve el progreso de forma clara."
          />
        </Col>
        <Col xs={24} sm={8}>
          <FeatureCard
            icon={<TeamOutlined style={{ color: '#1677ff' }} />}
            titulo="Estadísticas"
            descripcion="Consulta cuántas tareas tienes pendientes y cuántas ya completaste."
          />
        </Col>
      </Row>
    </div>
  )
}

export default Home
