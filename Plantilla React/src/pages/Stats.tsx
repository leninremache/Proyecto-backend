import { Card, Statistic, Row, Col, Typography, Progress, Empty, Tag } from 'antd'
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  UnorderedListOutlined,
  TrophyOutlined,
} from '@ant-design/icons'
import type { Task } from '../types'

const { Title, Text } = Typography

interface Props {
  tareas: Task[]
  modoOscuro: boolean
}

function Stats({ tareas, modoOscuro }: Props) {
  const total = tareas.length
  const completadas = tareas.filter((t) => t.completed).length
  const pendientes = total - completadas
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100)

  const altas = tareas.filter((t) => t.priority === 'Alta').length
  const medias = tareas.filter((t) => t.priority === 'Media').length
  const bajas = tareas.filter((t) => t.priority === 'Baja').length

  // fondos de color solo en modo claro
  const bgCompletadas = modoOscuro ? undefined : '#f6ffed'
  const borderCompletadas = modoOscuro ? undefined : '#f6ffed'
  const bgPendientes = modoOscuro ? undefined : '#fff7e6'
  const borderPendientes = modoOscuro ? undefined : '#fff7e6'
  const bgAlta = modoOscuro ? undefined : '#fff1f0'
  const bgMedia = modoOscuro ? undefined : '#fffbe6'
  const bgBaja = modoOscuro ? undefined : '#f6ffed'

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 24px' }}>

      <div style={{ marginBottom: '28px' }}>
        <Title level={2} style={{ margin: '0 0 4px' }}>Estadísticas</Title>
        <Text style={{ color: '#8c8c8c' }}>Resumen de tu actividad</Text>
      </div>

      {total === 0 ? (
        <Card style={{ borderRadius: '12px' }}>
          <Empty description="Todavía no tienes tareas. Ve a la página de tareas para agregar algunas." />
        </Card>
      ) : (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: '20px' }}>
            <Col xs={24} sm={8}>
              <Card style={{ borderRadius: '12px' }}>
                <Statistic
                  title="Total de tareas"
                  value={total}
                  prefix={<UnorderedListOutlined style={{ color: '#1677ff' }} />}
                  valueStyle={{ color: '#1677ff' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card style={{ borderRadius: '12px', border: `1px solid ${borderCompletadas}`, background: bgCompletadas }}>
                <Statistic
                  title="Completadas"
                  value={completadas}
                  prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={8}>
              <Card style={{ borderRadius: '12px', border: `1px solid ${borderPendientes}`, background: bgPendientes }}>
                <Statistic
                  title="Pendientes"
                  value={pendientes}
                  prefix={<ClockCircleOutlined style={{ color: '#fa8c16' }} />}
                  valueStyle={{ color: '#fa8c16' }}
                />
              </Card>
            </Col>
          </Row>

          <Card style={{ borderRadius: '12px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrophyOutlined style={{ color: '#faad14', fontSize: '18px' }} />
                <Text style={{ fontWeight: 600, fontSize: '15px' }}>Progreso general</Text>
              </div>
              <Text style={{ color: '#1677ff', fontWeight: 700, fontSize: '20px' }}>{porcentaje}%</Text>
            </div>
            <Progress
              percent={porcentaje}
              showInfo={false}
              strokeColor={porcentaje === 100 ? '#52c41a' : '#1677ff'}
              strokeLinecap="round"
              size={['100%', 10]}
            />
            {porcentaje === 100 && (
              <Text style={{ color: '#52c41a', fontSize: '13px', marginTop: '8px', display: 'block' }}>
                🎉 ¡Completaste todas tus tareas!
              </Text>
            )}
          </Card>

          <Card
            title={<Text style={{ fontWeight: 600 }}>Distribución por prioridad</Text>}
            style={{ borderRadius: '12px' }}
          >
            <Row gutter={[12, 12]}>
              <Col span={8}>
                <div style={{ textAlign: 'center', padding: '16px', background: bgAlta, borderRadius: '8px' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#ff4d4f' }}>{altas}</div>
                  <Tag color="error" style={{ marginTop: '4px' }}>Alta</Tag>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ textAlign: 'center', padding: '16px', background: bgMedia, borderRadius: '8px' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#faad14' }}>{medias}</div>
                  <Tag color="warning" style={{ marginTop: '4px' }}>Media</Tag>
                </div>
              </Col>
              <Col span={8}>
                <div style={{ textAlign: 'center', padding: '16px', background: bgBaja, borderRadius: '8px' }}>
                  <div style={{ fontSize: '28px', fontWeight: 700, color: '#52c41a' }}>{bajas}</div>
                  <Tag color="success" style={{ marginTop: '4px' }}>Baja</Tag>
                </div>
              </Col>
            </Row>
          </Card>
        </>
      )}
    </div>
  )
}

export default Stats
