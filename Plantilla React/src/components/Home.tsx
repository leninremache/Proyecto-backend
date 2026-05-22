import { Button, Typography, Card, Space, Row, Col, Tag } from 'antd'
import { useNavigate } from 'react-router-dom'
import {
  UnorderedListOutlined,
  BarChartOutlined,
  CheckCircleOutlined,
  ThunderboltOutlined,
  TeamOutlined,
} from '@ant-design/icons'

const { Title, Paragraph, Text } = Typography

// tarjeta de caracteristica para la seccion de features
interface FeatureCardProps {
  icon: React.ReactNode
  titulo: string
  descripcion: string
}

function FeatureCard({ icon, titulo, descripcion }: FeatureCardProps) {
  return (
    <Card
      style={{
        borderRadius: '12px',
        border: '1px solid #f0f0f0',
        height: '100%',
      }}
      styles={{ body: { padding: '24px' } }}
    >
      <div style={{ fontSize: '28px', marginBottom: '12px' }}>{icon}</div>
      <Title level={5} style={{ margin: '0 0 8px' }}>{titulo}</Title>
      <Paragraph style={{ color: '#8c8c8c', margin: 0, fontSize: '13px' }}>
        {descripcion}
      </Paragraph>
    </Card>
  )
}

function Home() {
  const navigate = useNavigate()

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>

      {/* hero section */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <Title
          style={{
            fontSize: '48px',
            fontWeight: 800,
            margin: '0 0 16px',
            lineHeight: 1.2,
          }}
        >
          Sistema de <span style={{ color: '#1677ff' }}>Tareas</span>
        </Title>
        <Paragraph
          style={{
            fontSize: '17px',
            color: '#595959',
            maxWidth: '500px',
            margin: '0 auto 32px',
          }}
        >
          Bienvenido a tu sistema personal de gestión de tareas. Aquí puedes agregar todas las actividades que necesitas realizar, asignarles una prioridad según su importancia y marcarlas como completadas a medida que avanzas. Mantén tu día organizado y lleva un seguimiento claro de tu progreso.
        </Paragraph>

        <Space size="middle">
          <Button
            type="primary"
            size="large"
            icon={<UnorderedListOutlined />}
            onClick={() => navigate('/tasks')}
            style={{ borderRadius: '8px', height: '44px', paddingInline: '28px' }}
          >
            Ver mis tareas
          </Button>
          <Button
            size="large"
            icon={<BarChartOutlined />}
            onClick={() => navigate('/stats')}
            style={{ borderRadius: '8px', height: '44px', paddingInline: '28px' }}
          >
            Estadísticas
          </Button>
        </Space>
      </div>

      {/* features */}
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
