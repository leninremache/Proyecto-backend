import { Layout, Menu, Switch } from 'antd'
import {
  HomeOutlined,
  UnorderedListOutlined,
  BarChartOutlined,
  CheckSquareOutlined,
  MoonOutlined,
  SunOutlined,
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

const { Header } = Layout

interface Props {
  modoOscuro: boolean
  setModoOscuro: (val: boolean) => void
}

function Navbar({ modoOscuro, setModoOscuro }: Props) {
  const navigate = useNavigate()
  const location = useLocation()

  const items = [
    { key: '/', icon: <HomeOutlined />, label: 'Inicio' },
    { key: '/tasks', icon: <UnorderedListOutlined />, label: 'Tareas' },
    { key: '/stats', icon: <BarChartOutlined />, label: 'Estadísticas' },
  ]

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '0 32px',
        background: '#141414',
        borderBottom: '1px solid #303030',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      {/* logo */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '40px', cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        <CheckSquareOutlined style={{ color: '#1677ff', fontSize: '22px' }} />
        <span style={{ color: '#fff', fontWeight: 700, fontSize: '16px', letterSpacing: '0.5px' }}>
          Sistema de Tareas
        </span>
      </div>

      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={items}
        onClick={(e) => navigate(e.key)}
        theme="dark"
        style={{ background: 'transparent', borderBottom: 'none', flex: 1 }}
      />

      {/* switch modo oscuro */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <SunOutlined style={{ color: '#faad14', fontSize: '16px' }} />
        <Switch
          checked={modoOscuro}
          onChange={setModoOscuro}
          size="small"
        />
        <MoonOutlined style={{ color: '#aaa', fontSize: '16px' }} />
      </div>
    </Header>
  )
}

export default Navbar
