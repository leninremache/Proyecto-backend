// importo los componentes de Ant Design que necesito para el navbar
import { Layout, Menu, Switch } from 'antd'

// importo los iconos que voy a usar en el menu
import {
  HomeOutlined,
  UnorderedListOutlined,
  BarChartOutlined,
  CheckSquareOutlined,
  MoonOutlined,
  SunOutlined,
} from '@ant-design/icons'

// useNavigate me permite cambiar de pagina, useLocation me dice en que pagina estoy
import { useNavigate, useLocation } from 'react-router-dom'

// saco el Header del Layout
const { Header } = Layout

// defino que props recibe este componente
// modoOscuro es un booleano y setModoOscuro es la funcion para cambiarlo
interface Props {
  modoOscuro: boolean
  setModoOscuro: (val: boolean) => void
}

function Navbar({ modoOscuro, setModoOscuro }: Props) {
  // navigate me permite ir a otra ruta cuando hago click
  const navigate = useNavigate()

  // location me dice en que ruta estoy para marcar el item activo del menu
  const location = useLocation()

  // defino los items del menu con su ruta, icono y texto
  const items = [
    { key: '/', icon: <HomeOutlined />, label: 'Inicio' },
    { key: '/tasks', icon: <UnorderedListOutlined />, label: 'Tareas' },
    { key: '/stats', icon: <BarChartOutlined />, label: 'Estadísticas' },
  ]

  return (
    // el Header es la barra de navegacion de arriba
    <Header
      style={{
        display: 'flex',        // pongo los elementos en fila
        alignItems: 'center',   // los centro verticalmente
        padding: '0 32px',      // espacio a los lados
        background: '#141414',  // fondo oscuro siempre
        borderBottom: '1px solid #303030', // linea separadora
        position: 'sticky',     // se queda fijo arriba al hacer scroll
        top: 0,
        zIndex: 100,            // que quede por encima de todo
      }}
    >
      {/* logo y nombre de la app, al hacer click va al inicio */}
      <div
        style={{ display: 'flex', alignItems: 'center', gap: '8px', marginRight: '40px', cursor: 'pointer' }}
        onClick={() => navigate('/')}
      >
        <CheckSquareOutlined style={{ color: '#1677ff', fontSize: '22px' }} />
        <span style={{ color: '#fff', fontWeight: 700, fontSize: '16px', letterSpacing: '0.5px' }}>
          Sistema de Tareas
        </span>
      </div>

      {/* el menu de navegacion, selectedKeys marca cual esta activo */}
      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]} // marco la pagina actual
        items={items}
        onClick={(e) => navigate(e.key)} // cuando hago click navego a esa ruta
        theme="dark"
        style={{ background: 'transparent', borderBottom: 'none', flex: 1 }}
      />

      {/* switch para cambiar entre modo claro y oscuro */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <SunOutlined style={{ color: '#faad14', fontSize: '16px' }} />
        <Switch
          checked={modoOscuro}          // si esta activado o no
          onChange={setModoOscuro}       // cuando cambia llamo a la funcion del padre
          size="small"
        />
        <MoonOutlined style={{ color: '#aaa', fontSize: '16px' }} />
      </div>
    </Header>
  )
}

export default Navbar
